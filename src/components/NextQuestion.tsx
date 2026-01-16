import type { ActionDispatch } from "react";
import type { Action } from "../features/quiz/Quiz";

type NextQuestionProps = {
  answer: number | null;
  dispatch: ActionDispatch<[action: Action]>;
  currentIndex: number;
  numQuestions: number;
};

export default function NextQuestion({
  answer,
  dispatch,
  currentIndex,
  numQuestions,
}: NextQuestionProps) {
  const isLastQuestion = currentIndex === numQuestions - 1;

  if (answer === null) return null;
  if (!isLastQuestion)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "nextQuestion" })}
      >
        Next
      </button>
    );
  if (isLastQuestion)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "finished" })}
      >
        Finish
      </button>
    );
}
