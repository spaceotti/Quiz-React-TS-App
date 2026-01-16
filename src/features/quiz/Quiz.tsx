import { useEffect, useReducer } from "react";
import { fetchQuestions } from "./quizApi";
import Loader from "../../components/Loader";
import FetchError from "../../components/FetchError";
import Main from "../../components/Main";
import StartScreen from "../../components/StartScreen";
import QuestionScreen from "../../components/QuestionScreen";
import NextQuestion from "../../components/NextQuestion";
import Progress from "../../components/Progress";
import FinishScreen from "../../components/FinishScreen";
import Footer from "../../components/Footer";
import Timer from "../../components/Timer";
import { quizReducer, initialState } from "./quizReducer";

export default function Quiz() {
  const [
    {
      questions,
      status,
      currentIndex,
      score,
      errorMessage,
      answer,
      highscore,
      secondsLeft,
    },
    dispatch,
  ] = useReducer(quizReducer, initialState);

  useEffect(() => {
    async function load() {
      dispatch({ type: "loading" });

      try {
        const questions = await fetchQuestions();
        dispatch({ type: "dataReceived", payload: questions });
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to load quiz data";
        dispatch({ type: "error", payload: message });
      }
    }
    load();
  }, []);

  const numQuestions = questions.length;
  const maxScore = questions.reduce(
    (sum, question) => sum + question.points,
    0
  );

  return (
    <Main>
      {status === "loading" && <Loader />}
      {status === "error" && (
        <FetchError message={errorMessage ?? "Fetch failed"} />
      )}
      {status === "ready" && (
        <StartScreen numQuestions={numQuestions} dispatch={dispatch} />
      )}
      {status === "active" && (
        <>
          <Progress
            currentIndex={currentIndex}
            numQuestions={numQuestions}
            score={score}
            maxScore={maxScore}
            answer={answer}
          />
          <QuestionScreen
            question={questions[currentIndex]}
            dispatch={dispatch}
            answer={answer}
          />
          <Footer>
            <NextQuestion
              answer={answer}
              dispatch={dispatch}
              currentIndex={currentIndex}
              numQuestions={numQuestions}
            />
            <Timer dispatch={dispatch} secondsLeft={secondsLeft} />
          </Footer>
        </>
      )}
      {status === "finished" && (
        <FinishScreen
          score={score}
          maxScore={maxScore}
          highscore={highscore}
          dispatch={dispatch}
        />
      )}
    </Main>
  );
}
