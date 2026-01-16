import type { ActionDispatch } from "react";
import type { Action } from "../features/quiz/Quiz";

type FinishScreenProps = {
  score: number;
  maxScore: number;
  highscore: number;
  dispatch: ActionDispatch<[action: Action]>;
};

export default function FinishScreen({
  score,
  maxScore,
  highscore,
  dispatch,
}: FinishScreenProps) {
  const percentage = (score / maxScore) * 100;
  return (
    <>
      <p className="result">
        You scored <strong>{score}</strong> out of {maxScore} (
        {Math.ceil(percentage)}%)
      </p>
      <p className="highscore">Highscore: {highscore}</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz
      </button>
    </>
  );
}
