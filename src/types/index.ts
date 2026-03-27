export interface Resume {
  id: string;
  userId: string;
  fileName: string;
  storageUrl: string;
  extractedText: string;
  createdAt: string;
}

export type InterviewType = "technical" | "behavioral" | "mixed";
export type Difficulty = "junior" | "mid" | "senior";

export interface InterviewSession {
  id: string;
  userId: string;
  resumeId: string;
  jobTitle: string;
  company?: string | null;
  interviewType: InterviewType;
  difficulty: Difficulty;
  questions: Question[];
  status: "in_progress" | "completed";
  averageScore?: number | null;
  createdAt: string;
  completedAt?: string | null;
}

export type QuestionType = "technical" | "behavioral" | "situational";
export type QuestionDifficulty = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  sessionId: string;
  type: QuestionType;
  category: string;
  question: string;
  intent: string;
  keyPoints: string[];
  difficulty: QuestionDifficulty;
  answer?: string;
  feedback?: Feedback;
  answeredAt?: string;
}

export interface Feedback {
  scores: {
    persuasiveness: number;
    specificity: number;
    conciseness: number;
    total: number;
  };
  starAnalysis: {
    situation: "good" | "weak" | "missing";
    task: "good" | "weak" | "missing";
    action: "good" | "weak" | "missing";
    result: "good" | "weak" | "missing";
    feedback: string;
  };
  strengths: string[];
  improvements: string[];
  improvedAnswer: string;
  tip: string;
}

