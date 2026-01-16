import { useEffect, type ActionDispatch } from "react";
import type { Action } from "../features/quiz/Quiz";

type TimerProps = {
  dispatch: ActionDispatch<[action: Action]>;
  secondsLeft: number;
};

export default function Timer({ dispatch, secondsLeft }: TimerProps) {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setInterval(() => {
      dispatch({ type: "tick" });
    }, 1000);

    return () => clearInterval(id);
  }, [dispatch, secondsLeft]);

  return (
    <div className="timer">
      {minutes}:{seconds.toString().padStart(2, "0")}
    </div>
  );
}
