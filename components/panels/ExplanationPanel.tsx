import React from 'react';
import { useKaTeX } from '../../hooks/useKaTeX';
import { SmallLoadingSpinner } from '../common';

interface ExplanationPanelProps {
    content: string;
    isLoading: boolean;
    onGenerate: () => void;
    hasProblem: boolean;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ content, isLoading, onGenerate, hasProblem }) => {
    const containerRef = useKaTeX(content, isLoading);

    return (
        <div className="p-4 bg-blue-50 rounded-lg min-h-[200px] prose max-w-none prose-indigo text-blue-800">
            {!hasProblem ? (
                <div className="flex items-center justify-center h-full text-blue-600">
                    First, solve a problem to get a concept explanation.
                </div>
            ) : isLoading ? (
                <div className="flex items-center justify-center h-full text-indigo-600">
                    <SmallLoadingSpinner />
                    <span className="ml-2">Generating explanation...</span>
                </div>
            ) : content ? (
                <div ref={containerRef}></div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                     <p className="text-blue-700 mb-4">Explain the core concepts behind the last problem?</p>
                    <button
                        onClick={onGenerate}
                        className="px-5 py-2.5 bg-indigo-500 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 transition"
                    >
                        Explain Concept
                    </button>
                </div>
            )}
        </div>
    );
};