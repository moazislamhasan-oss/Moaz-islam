
import React from 'react';
import { KEYPAD_LAYOUT } from '../constants';

interface CalculatorKeypadProps {
    onAppend: (value: string) => void;
    onDelete: () => void;
    onClear: () => void;
}

const getButtonClasses = (type: string) => {
    const base = "flex items-center justify-center p-2 rounded-lg text-lg sm:text-xl font-semibold transition-all duration-150 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-400";
    switch (type) {
        case 'num':
            return `${base} bg-blue-100 hover:bg-blue-200 text-blue-900`;
        case 'op':
            return `${base} bg-indigo-100 hover:bg-indigo-200 text-indigo-700`;
        case 'func':
            return `${base} bg-blue-50 hover:bg-blue-100 text-blue-700 text-base`;
        case 'const':
             return `${base} bg-indigo-50 hover:bg-indigo-100 text-indigo-800`;
        case 'del':
            return `${base} bg-blue-200 hover:bg-blue-300 text-blue-800`;
        case 'clear':
            return `${base} bg-blue-200 hover:bg-blue-300 text-blue-800`;
        default:
            return base;
    }
};

export const CalculatorKeypad: React.FC<CalculatorKeypadProps> = ({ onAppend, onDelete, onClear }) => {
    return (
        <div className="bg-white p-4 rounded-lg">
             <div className="grid grid-cols-6 gap-2">
                {KEYPAD_LAYOUT.map((key) => (
                    <button
                        key={key.value}
                        onClick={() => onAppend(key.value)}
                        className={getButtonClasses(key.type)}
                    >
                        {key.display}
                    </button>
                ))}
                 <button onClick={onDelete} className={`${getButtonClasses('del')} col-span-3`}>DEL</button>
                 <button onClick={onClear} className={`${getButtonClasses('clear')} col-span-3`}>AC</button>
            </div>
        </div>
    );
};
