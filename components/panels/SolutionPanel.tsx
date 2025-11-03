import React from 'react';
import { useKaTeX } from '../../hooks/useKaTeX';

interface SolutionPanelProps {
    content: string;
    isLoading: boolean;
}

export const SolutionPanel: React.FC<SolutionPanelProps> = ({ content, isLoading }) => {
    const containerRef = useKaTeX(content, isLoading);

    return (
        <div className="p-4 bg-blue-50 rounded-lg min-h-[200px] prose max-w-none prose-indigo text-blue-800">
            {isLoading ? null : !content ? (
                <div className="flex items-center justify-center h-full text-blue-600">
                    Your detailed, step-by-step solution will appear here.
                </div>
            ) : (
                <div ref={containerRef}></div>
            )}
        </div>
    );
};