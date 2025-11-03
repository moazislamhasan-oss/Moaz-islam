
import { useEffect, useRef } from 'react';

declare global {
    interface Window {
        renderMathInElement: (element: HTMLElement, options?: any) => void;
    }
}

export const useKaTeX = (content: string, isLoading: boolean) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current && !isLoading && content) {
            try {
                if (typeof window.renderMathInElement === 'function') {
                    // KaTeX rendering
                    containerRef.current.innerHTML = content
                        .replace(/^(#+)\s*(.*)$/gm, (match, hashes, content) => {
                            const level = hashes.length;
                            if (level <= 2) return `<h2 class="text-xl font-bold mt-6 mb-3 text-indigo-800">${content}</h2>`;
                            return `<h3 class="text-lg font-semibold mt-4 mb-2 text-blue-800">${content}</h3>`;
                        })
                        .replace(/^-{3,}$/gm, '<hr class="my-6 border-t-2 border-indigo-100">') 
                        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-blue-900">$1</strong>')
                        .replace(/^(\*|\-)\s+(.*)$/gm, '<li class="ml-6 mb-2">$2</li>')
                        .replace(/<li/g, '<ul><li')
                        .replace(/<\/li>(?!<li)/g, '</li></ul>')
                        .replace(/<\/ul><ul>/g, '')
                        .replace(/\n/g, '<br />');

                    window.renderMathInElement(containerRef.current, {
                        delimiters: [
                            { left: "$$", right: "$$", display: true },
                            { left: "$", right: "$", display: false },
                        ],
                        throwOnError: false
                    });
                } else {
                     containerRef.current.textContent = "Error: KaTeX library not loaded.";
                }
            } catch (error) {
                console.error("KaTeX rendering failed:", error);
                if (containerRef.current) {
                    containerRef.current.textContent = "Error rendering math content.";
                }
            }
        }
    }, [content, isLoading]);

    return containerRef;
};
