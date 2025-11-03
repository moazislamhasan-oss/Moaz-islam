
import React, { useRef, useState, useCallback } from 'react';
import type { MathInput } from '../types';

interface InputAreaProps {
    mathInput: MathInput;
    setMathInput: React.Dispatch<React.SetStateAction<MathInput>>;
    onSolve: () => void;
    loading: boolean;
}

const ActionButton: React.FC<{ onClick: () => void, loading: boolean, disabled: boolean }> = ({ onClick, loading, disabled }) => (
    <button
        onClick={onClick}
        disabled={loading || disabled}
        className="w-full col-span-2 flex items-center justify-center py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200 disabled:bg-indigo-300 disabled:cursor-not-allowed"
    >
        {loading ? (
            <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                Solving...
            </>
        ) : (
            'Solve with AI'
        )}
    </button>
);


export const InputArea: React.FC<InputAreaProps> = ({ mathInput, setMathInput, onSolve, loading }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setMathInput(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const dataUrl = event.target?.result as string;
                setImagePreview(dataUrl);
                const base64Data = dataUrl.split(',')[1];
                setMathInput(prev => ({ ...prev, image: { mimeType: file.type, data: base64Data } }));
            };
            reader.readAsDataURL(file);
        }
    };
    
    const removeImage = () => {
        setMathInput(prev => ({ ...prev, image: null }));
        setImagePreview(null);
        if(fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const isSolveDisabled = !mathInput.expression && !mathInput.question && !mathInput.image;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-5 gap-4">
                     <div className="sm:col-span-3">
                        <label htmlFor="expression" className="block text-sm font-medium text-blue-800 mb-1">Expression / Equation</label>
                        <input
                            type="text"
                            name="expression"
                            id="expression"
                            value={mathInput.expression}
                            onChange={handleInputChange}
                            placeholder="e.g., x^2 - 4x + 4 = 0"
                            className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="action" className="block text-sm font-medium text-blue-800 mb-1">Action</label>
                        <input
                            type="text"
                            name="action"
                            id="action"
                            value={mathInput.action}
                            onChange={handleInputChange}
                            placeholder="e.g., Solve for x"
                            className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>
                </div>

                <div className="relative md:col-span-2">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-blue-200" />
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-white px-3 text-sm font-medium text-blue-600">Or enter a full problem</span>
                    </div>
                </div>
                
                <div className="md:col-span-2">
                    <label htmlFor="question" className="block text-sm font-medium text-blue-800 mb-1">Word Problem / Context</label>
                    <textarea
                        name="question"
                        id="question"
                        rows={3}
                        value={mathInput.question}
                        onChange={handleInputChange}
                        placeholder="A rocket is launched..."
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    />
                </div>

                <div className="relative md:col-span-2">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-blue-200" />
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-white px-3 text-sm font-medium text-blue-600">Or upload an image</span>
                    </div>
                </div>

                <div className="md:col-span-2">
                     <label htmlFor="image-upload" className="block text-sm font-medium text-blue-800 mb-1">Problem Image</label>
                     <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-blue-300 border-dashed rounded-lg">
                        <div className="space-y-1 text-center">
                            {imagePreview ? (
                                <div>
                                    <img src={imagePreview} alt="Problem preview" className="mx-auto h-24 w-auto rounded-md object-contain" />
                                    <button onClick={removeImage} className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-semibold">Remove Image</button>
                                </div>
                            ) : (
                                <>
                                <svg className="mx-auto h-12 w-12 text-blue-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <div className="flex text-sm text-blue-700">
                                    <label htmlFor="image-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                        <span>Upload a file</span>
                                        <input ref={fileInputRef} id="image-upload" name="image-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs text-blue-600">PNG, JPG, GIF up to 10MB</p>
                                </>
                            )}
                        </div>
                    </div>
                </div>

            </div>
            <div className="pt-5">
                <div className="flex justify-end">
                    <ActionButton onClick={onSolve} loading={loading} disabled={isSolveDisabled} />
                </div>
            </div>
        </div>
    );
};
