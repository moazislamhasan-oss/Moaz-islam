
import { GoogleGenAI } from "@google/genai";
import type { MathInput } from '../types';
import { GEMINI_FLASH_MODEL } from '../constants';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const callGemini = async (systemInstruction: string, userQuery: string, image?: { mimeType: string, data: string } | null) => {
    try {
        // FIX: The `Part` type for text is an object with a `text` key, not a plain string.
        // The type annotation is corrected to allow `{ text: userQuery }`. This fixes the error on line 14.
        const userParts: ({ text: string } | { inlineData: { mimeType: string, data: string } })[] = [{ text: userQuery }];

        if (image) {
            userParts.push({ inlineData: { mimeType: image.mimeType, data: image.data } });
        }

        // FIX: The `contents` field for `generateContent` should be a `Part[]` for a single-turn request,
        // not a chat-like `Content[]` structure with a `role`. This fixes the error on line 22.
        const response = await ai.models.generateContent({
            model: GEMINI_FLASH_MODEL,
            contents: userParts,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        
        const text = response.text;
        if (text) {
            return text;
        } else {
            throw new Error("Received an empty or malformed response from the model.");
        }
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error(`Failed to communicate with the AI model. Please check your connection or API key. Details: ${error instanceof Error ? error.message : String(error)}`);
    }
};

export const solveMathProblem = async (input: MathInput): Promise<string> => {
    const systemPrompt = "You are a world-class, rigorous math tutor. Provide a complete, detailed, and step-by-step solution. Structure the explanation into distinct steps using Markdown headings (e.g., `## Step 1: ...`). Conclude with a final `## Final Answer` section. Format ALL mathematical expressions, variables, and equations using LaTeX syntax ($...$ for inline, $$...$$ for display).";
    
    let userQuery = '';
    if (input.expression && input.action) {
        userQuery = `Perform the following action: "${input.action}" on the expression: "${input.expression}".`;
        if (input.question) {
            userQuery += ` Additional context: "${input.question}".`;
        }
    } else if (input.question) {
        userQuery = input.question;
    } else if (input.image) {
        userQuery = "Solve the mathematical problem shown in the image.";
    } else {
        throw new Error("No input provided to solve.");
    }

    return callGemini(systemPrompt, `Solve this math problem: ${userQuery}`, input.image);
};

export const explainConcept = async (problem: string): Promise<string> => {
    const systemPrompt = "You are a friendly and clear math professor. Explain complex mathematical concepts in a simple, readable manner, using Markdown lists and clear headings. Use LaTeX ($...$) for all formulas and variables.";
    const userQuery = `Explain the core mathematical concepts required to solve this problem: "${problem}". Focus on defining the rules, principles, or theorems involved.`;
    return callGemini(systemPrompt, userQuery);
};

export const generatePracticeQuestions = async (problem: string): Promise<string> => {
    const systemPrompt = "You are a practice problem generator for a math textbook. Create mathematically sound practice questions that reinforce the concepts of the original problem. Ensure each question is distinct. Use LaTeX ($...$) for all math elements.";
    const userQuery = `Based on the problem: "${problem}", generate exactly 5 new, distinct, and similar practice problems. Do not provide the solutions. List them clearly using Markdown numbering.`;
    return callGemini(systemPrompt, userQuery);
};
