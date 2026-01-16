import type { ActionDispatch } from "react";
import type { Question } from "../features/quiz/types";
import type { Action } from "../features/quiz/Quiz";

type QuestionScreenProps = {
  question: Question;
  dispatch: ActionDispatch<[action: Action]>;
  answer: number | null;
};
export default function QuestionScreen({
  question,
  dispatch,
  answer,
}: QuestionScreenProps) {
  const hasAnswered = answer !== null;

  return (
    <div>
      <h4>{question.question}</h4>
      <div className="options">
        {question.options.map((option, index) => (
          <button
            className={`btn btn-option ${index === answer ? "answer" : ""}  ${
              hasAnswered
                ? index === question.correctOption
                  ? "correct"
                  : "wrong"
                : ""
            }`}
            key={option}
            disabled={hasAnswered}
            onClick={() => dispatch({ type: "newAnswer", payload: index })}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
