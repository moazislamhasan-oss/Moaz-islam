
export interface ImageFile {
    mimeType: string;
    data: string;
}

export interface MathInput {
    expression: string;
    action: string;
    question: string;
    image: ImageFile | null;
}

export interface LoadingState {
    solve: boolean;
    explain: boolean;
    practice: boolean;
}

export interface Status {
    type: 'success' | 'error' | 'info';
    message: string;
}

export type ActiveTab = 'solution' | 'explanation' | 'practice' | 'graph' | 'history';

export interface TabData {
    solution: string;
    explanation: string;
    practice: string;
    lastProblem: string;
}

export interface HistoryItem {
    id: string;
    problem: MathInput;
    solution: string;
    timestamp: string;
}
