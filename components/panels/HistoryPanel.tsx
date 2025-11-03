
import React from 'react';
import type { HistoryItem } from '../../types';

interface HistoryPanelProps {
    history: HistoryItem[];
    loadFromHistory: (item: HistoryItem) => void;
    clearHistory: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, loadFromHistory, clearHistory }) => {
    return (
        <div className="p-2 bg-blue-50 rounded-lg min-h-[200px]">
            {history.length === 0 ? (
                <div className="flex items-center justify-center h-full text-blue-600 text-center">
                    Your calculation history is empty.<br/>Solved problems will appear here.
                </div>
            ) : (
                <>
                <div className="flex justify-end mb-4">
                    <button onClick={clearHistory} className="text-sm text-blue-600 hover:text-blue-800 font-semibold">
                        Clear History
                    </button>
                </div>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {history.map(item => (
                        <button 
                            key={item.id} 
                            onClick={() => loadFromHistory(item)}
                            className="w-full text-left p-4 bg-white rounded-lg border border-blue-200 hover:bg-indigo-50 hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-150"
                        >
                            <p className="font-semibold text-blue-900 truncate">
                                {item.problem.action ? `${item.problem.action}: ${item.problem.expression}` : item.problem.question || "Image Problem"}
                            </p>
                            <p className="text-xs text-blue-600 mt-1">
                                {new Date(item.timestamp).toLocaleString()}
                            </p>
                        </button>
                    ))}
                </div>
                </>
            )}
        </div>
    );
};
