import type { ActionDispatch } from "react";
import type { Action } from "../features/quiz/Quiz";

type StartScreenProps = {
  numQuestions: number;
  dispatch: ActionDispatch<[action: Action]>;
};

export default function StartScreen({
  numQuestions,
  dispatch,
}: StartScreenProps) {
  return (
    <div className="start">
      <h2>Welcome to the React Quiz!</h2>
      <h3>{numQuestions} qestions to test your React mastery</h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "active" })}
      >
        Let's start
      </button>
    </div>
  );
}
