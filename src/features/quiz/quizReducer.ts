import type { Question, QuizState } from "./types";

const SECS_PER_QUESTION = 10;

export const initialState: QuizState = {
  questions: [],
  status: "loading",
  currentIndex: 0,
  answer: null,
  score: 0,
  highscore: 0,
  secondsLeft: 0,
};

export type Action =
  | { type: "loading" }
  | { type: "dataReceived"; payload: Question[] }
  | { type: "error"; payload: string }
  | { type: "active" }
  | { type: "newAnswer"; payload: number }
  | { type: "nextQuestion" }
  | { type: "finished" }
  | { type: "restart" }
  | { type: "tick" };

export function quizReducer(state: QuizState, action: Action): QuizState {
  switch (action.type) {
    case "loading":
      return { ...state, status: "loading", errorMessage: undefined };
    case "dataReceived":
      return { ...state, questions: action.payload, status: "ready" };
    case "error":
      return { ...state, status: "error", errorMessage: action.payload };
    case "active":
      return {
        ...state,
        status: "active",
        secondsLeft: state.questions.length * SECS_PER_QUESTION,
      };
    case "newAnswer": {
      const question = state.questions.at(state.currentIndex);
      if (!question) return state;
      const isCorrect = action.payload === question.correctOption;

      return {
        ...state,
        answer: action.payload,
        score: isCorrect ? state.score + question.points : state.score,
      };
    }
    case "nextQuestion":
      return { ...state, currentIndex: state.currentIndex + 1, answer: null };
    case "finished":
      return {
        ...state,
        status: "finished",
        highscore:
          state.score > state.highscore ? state.score : state.highscore,
      };
    case "restart":
      return {
        ...initialState,
        questions: state.questions,
        highscore: state.highscore,
        status: "ready",
      };
    case "tick": {
      if (state.secondsLeft <= 0) return state;
      const newSeconds = state.secondsLeft - 1;

      return {
        ...state,
        secondsLeft: newSeconds,
        status: newSeconds <= 0 ? "finished" : state.status,
      };
    }
    default:
      return state;
  }
}
