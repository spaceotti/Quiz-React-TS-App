export type Question = {
  question: string;
  options: string[];
  correctOption: number;
  points: number;
  id: string;
};

export type QuizStatus = "loading" | "error" | "ready" | "active" | "finished";

export type QuizState = {
  questions: Question[];
  status: QuizStatus;
  currentIndex: number;
  score: number;
  errorMessage?: string;
  answer: number | null;
  highscore: number;
  secondsLeft: number;
};
