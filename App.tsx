
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { InputArea } from './components/InputArea';
import { ResultTabs } from './components/ResultTabs';
import { LoadingSpinner, StatusMessage } from './components/common';
import { solveMathProblem, explainConcept, generatePracticeQuestions } from './services/geminiService';
import type { HistoryItem, MathInput, LoadingState, ActiveTab, TabData, Status } from './types';
import { CalculatorKeypad } from './components/CalculatorKeypad';

const App: React.FC = () => {
    const [mathInput, setMathInput] = useState<MathInput>({ expression: '', action: '', question: '', image: null });
    const [loadingState, setLoadingState] = useState<LoadingState>({ solve: false, explain: false, practice: false });
    const [status, setStatus] = useState<Status | null>(null);
    const [activeTab, setActiveTab] = useState<ActiveTab>('solution');
    const [tabData, setTabData] = useState<TabData>({ solution: '', explanation: '', practice: '', lastProblem: '' });
    const [history, setHistory] = useState<HistoryItem[]>([]);
    
    useEffect(() => {
        try {
            const storedHistory = localStorage.getItem('mathHistory');
            if (storedHistory) {
                setHistory(JSON.parse(storedHistory));
            }
        } catch (error) {
            console.error("Failed to load history from localStorage", error);
        }
    }, []);

    const updateHistory = (newHistory: HistoryItem[]) => {
        setHistory(newHistory);
        try {
            localStorage.setItem('mathHistory', JSON.stringify(newHistory));
        } catch (error) {
            console.error("Failed to save history to localStorage", error);
        }
    };

    const handleSolve = useCallback(async () => {
        let userQuery = '';
        let problemToSave: Omit<HistoryItem, 'id' | 'timestamp' | 'solution'> = { problem: { ...mathInput } };

        if (mathInput.expression && mathInput.action) {
            userQuery = `Action: "${mathInput.action}". Expression: "${mathInput.expression}".`;
            if (mathInput.question) userQuery += ` Context: "${mathInput.question}".`;
        } else if (mathInput.question) {
            userQuery = mathInput.question;
        } else if (mathInput.image) {
            userQuery = "Solve the problem in the image.";
        } else {
            setStatus({ type: 'error', message: 'Please provide a problem to solve.' });
            return;
        }

        setLoadingState(prev => ({ ...prev, solve: true }));
        setStatus(null);
        setActiveTab('solution');
        setTabData({ solution: '', explanation: '', practice: '', lastProblem: '' });

        try {
            const resultText = await solveMathProblem(mathInput);
            setTabData({ solution: resultText, explanation: '', practice: '', lastProblem: userQuery });
            setStatus({ type: 'success', message: 'Solution found! Try the other tabs for more.' });
            
            const newHistoryItem: HistoryItem = {
                id: Date.now().toString(),
                problem: problemToSave.problem,
                solution: resultText,
                timestamp: new Date().toISOString()
            };
            updateHistory([newHistoryItem, ...history]);

        } catch (error) {
            console.error("Error solving problem:", error);
            setStatus({ type: 'error', message: error instanceof Error ? error.message : 'An unknown error occurred.' });
        } finally {
            setLoadingState(prev => ({ ...prev, solve: false }));
        }
    }, [mathInput, history]);
    
    const handleExplain = useCallback(async () => {
        if (!tabData.lastProblem) return;
        setLoadingState(prev => ({ ...prev, explain: true }));
        setStatus(null);
        setActiveTab('explanation');
        try {
            const resultText = await explainConcept(tabData.lastProblem);
            setTabData(prev => ({ ...prev, explanation: resultText }));
        } catch (error) {
            console.error("Error explaining concept:", error);
            setStatus({ type: 'error', message: 'Failed to generate explanation.' });
        } finally {
            setLoadingState(prev => ({ ...prev, explain: false }));
        }
    }, [tabData.lastProblem]);

    const handlePractice = useCallback(async () => {
        if (!tabData.lastProblem) return;
        setLoadingState(prev => ({ ...prev, practice: true }));
        setStatus(null);
        setActiveTab('practice');
        try {
            const resultText = await generatePracticeQuestions(tabData.lastProblem);
            setTabData(prev => ({ ...prev, practice: resultText }));
        } catch (error) {
            console.error("Error generating practice questions:", error);
            setStatus({ type: 'error', message: 'Failed to generate practice questions.' });
        } finally {
            setLoadingState(prev => ({ ...prev, practice: false }));
        }
    }, [tabData.lastProblem]);

    const loadFromHistory = (item: HistoryItem) => {
        setMathInput(item.problem);
        setTabData({ solution: item.solution, explanation: '', practice: '', lastProblem: '' });
        setActiveTab('solution');
        setStatus({ type: 'info', message: 'Loaded from history. You can re-solve or explore the previous solution.' });
    };

    const clearHistory = () => {
        updateHistory([]);
    };

    const handleAppendToExpression = (value: string) => {
        setMathInput(prev => ({...prev, expression: prev.expression + value}));
    };

    const handleDeleteLastChar = () => {
        setMathInput(prev => ({...prev, expression: prev.expression.slice(0, -1)}));
    };

    const handleClearExpression = () => {
        setMathInput(prev => ({...prev, expression: ''}));
    };

    return (
        <div className="bg-blue-50 min-h-screen font-sans text-blue-900 flex flex-col items-center p-4 sm:p-6 md:p-8">
            <main className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6 md:p-10 space-y-8">
                <Header />
                <InputArea mathInput={mathInput} setMathInput={setMathInput} onSolve={handleSolve} loading={loadingState.solve} />
                <CalculatorKeypad 
                  onAppend={handleAppendToExpression}
                  onDelete={handleDeleteLastChar}
                  onClear={handleClearExpression}
                />

                {loadingState.solve && (
                    <div className="flex justify-center items-center flex-col text-center p-8 text-indigo-600">
                        <LoadingSpinner />
                        <p className="mt-4 text-lg font-semibold animate-pulse">AI is thinking...</p>
                        <p className="text-sm text-blue-600">Solving complex problems can take a moment.</p>
                    </div>
                )}
                
                <StatusMessage status={status} />

                <ResultTabs 
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    tabData={tabData}
                    loadingState={loadingState}
                    handleExplain={handleExplain}
                    handlePractice={handlePractice}
                    expression={mathInput.expression}
                    history={history}
                    loadFromHistory={loadFromHistory}
                    clearHistory={clearHistory}
                />
            </main>
            <footer className="text-center mt-8 text-blue-700 text-sm">
                <p>&copy; {new Date().getFullYear()} AI Math Solver Pro. Powered by Gemini.</p>
            </footer>
        </div>
    );
};

export default App;
