
import React, { useEffect, useRef, useState } from 'react';

declare global {
    interface Window {
        functionPlot: any;
    }
}
interface GraphPanelProps {
    expression: string;
}

export const GraphPanel: React.FC<GraphPanelProps> = ({ expression }) => {
    const graphRef = useRef<HTMLDivElement>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (graphRef.current) {
            if (!expression) {
                setError('Enter an expression in the input field to see its graph.');
                graphRef.current.innerHTML = '';
                return;
            }

            try {
                // Pre-process expression for function-plot
                const processedExpression = expression
                    .replace(/√/g, 'sqrt')
                    .replace(/π/g, 'pi')
                    .replace(/θ/g, 'x')
                    .replace(/×/g, '*')
                    .replace(/÷/g, '/');

                const fn = processedExpression.includes('=') ? processedExpression.split('=')[1].trim() : processedExpression;
                
                if(!fn) {
                    throw new Error("The expression is empty after the equals sign.");
                }

                window.functionPlot({
                    target: graphRef.current,
                    data: [{
                        fn: fn,
                        graphType: 'polyline'
                    }],
                    grid: true,
                    width: graphRef.current.clientWidth,
                    height: 400
                });
                setError(null);
            } catch (err) {
                console.error("Graphing error:", err);
                setError(`Could not plot "${expression}". Please ensure it's a valid function of x (e.g., '2*x^2 + 3').`);
                graphRef.current.innerHTML = '';
            }
        }
    }, [expression]);

    return (
        <div className="p-4 bg-blue-50 rounded-lg min-h-[200px]">
            <div ref={graphRef} className="w-full h-[400px]"></div>
            {error && <p className="mt-2 text-sm text-center text-blue-900 bg-blue-200 p-3 rounded-md">{error}</p>}
        </div>
    );
};
