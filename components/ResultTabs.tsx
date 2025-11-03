
import React from 'react';
import type { ActiveTab, HistoryItem, LoadingState, TabData } from '../types';
import { SolutionPanel } from './panels/SolutionPanel';
import { ExplanationPanel } from './panels/ExplanationPanel';
import { PracticePanel } from './panels/PracticePanel';
import { GraphPanel } from './panels/GraphPanel';
import { HistoryPanel } from './panels/HistoryPanel';

interface ResultTabsProps {
    activeTab: ActiveTab;
    setActiveTab: (tab: ActiveTab) => void;
    tabData: TabData;
    loadingState: LoadingState;
    handleExplain: () => void;
    handlePractice: () => void;
    expression: string;
    history: HistoryItem[];
    loadFromHistory: (item: HistoryItem) => void;
    clearHistory: () => void;
}

const TabButton: React.FC<{ name: ActiveTab, activeTab: ActiveTab, setActiveTab: (tab: ActiveTab) => void, children: React.ReactNode, count?: number }> = ({ name, activeTab, setActiveTab, children, count }) => {
    const isActive = name === activeTab;
    return (
        <button
            onClick={() => setActiveTab(name)}
            className={`flex items-center py-3 px-4 text-sm sm:text-base font-medium text-center border-b-2 transition-colors duration-200 ease-in-out ${
                isActive
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-blue-600 hover:text-blue-800 hover:border-blue-300'
            }`}
        >
            {children}
            {count !== undefined && <span className={`ml-2 text-xs font-semibold px-2 py-0.5 rounded-full ${isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-blue-100 text-blue-700'}`}>{count}</span>}
        </button>
    );
};

export const ResultTabs: React.FC<ResultTabsProps> = (props) => {
    const { activeTab, setActiveTab, tabData, loadingState, handleExplain, handlePractice, expression, history, loadFromHistory, clearHistory } = props;

    return (
        <div>
            <div className="border-b border-blue-200">
                <nav className="-mb-px flex space-x-2 sm:space-x-4 overflow-x-auto" aria-label="Tabs">
                    <TabButton name="solution" activeTab={activeTab} setActiveTab={setActiveTab}>Solution</TabButton>
                    <TabButton name="explanation" activeTab={activeTab} setActiveTab={setActiveTab}>Concept</TabButton>
                    <TabButton name="practice" activeTab={activeTab} setActiveTab={setActiveTab}>Practice</TabButton>
                    <TabButton name="graph" activeTab={activeTab} setActiveTab={setActiveTab}>Graph</TabButton>
                    <TabButton name="history" activeTab={activeTab} setActiveTab={setActiveTab} count={history.length}>History</TabButton>
                </nav>
            </div>
            <div className="mt-4">
                {activeTab === 'solution' && <SolutionPanel content={tabData.solution} isLoading={loadingState.solve} />}
                {activeTab === 'explanation' && <ExplanationPanel content={tabData.explanation} isLoading={loadingState.explain} onGenerate={handleExplain} hasProblem={!!tabData.lastProblem} />}
                {activeTab === 'practice' && <PracticePanel content={tabData.practice} isLoading={loadingState.practice} onGenerate={handlePractice} hasProblem={!!tabData.lastProblem} />}
                {activeTab === 'graph' && <GraphPanel expression={expression} />}
                {activeTab === 'history' && <HistoryPanel history={history} loadFromHistory={loadFromHistory} clearHistory={clearHistory} />}
            </div>
        </div>
    );
};
