
import React from 'react';
import type { Status } from '../types';

export const LoadingSpinner: React.FC = () => (
    <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
);

export const SmallLoadingSpinner: React.FC = () => (
    <div className="w-5 h-5 border-2 border-indigo-300 border-t-indigo-600 rounded-full animate-spin"></div>
);

interface StatusMessageProps {
    status: Status | null;
}
export const StatusMessage: React.FC<StatusMessageProps> = ({ status }) => {
    if (!status) return null;

    const baseClasses = "p-4 rounded-lg text-sm font-medium my-4 transition-opacity duration-300";
    const typeClasses = {
        success: "bg-blue-100 text-blue-800 border border-blue-200",
        error: "bg-blue-200 text-blue-900 border border-blue-300",
        info: "bg-blue-100 text-blue-800 border border-blue-200",
    };

    return (
        <div className={`${baseClasses} ${typeClasses[status.type]}`}>
            {status.message}
        </div>
    );
};
