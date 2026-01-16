type ProgressProps = {
  currentIndex: number;
  numQuestions: number;
  score: number;
  maxScore: number;
  answer: number | null;
};
export default function Progress({
  currentIndex,
  numQuestions,
  score,
  maxScore,
  answer,
}: ProgressProps) {
  return (
    <header className="progress">
      <progress
        max={numQuestions}
        value={currentIndex + Number(answer !== null)}
      />
      <p>
        Question <strong>{currentIndex + 1}</strong> / {numQuestions}
      </p>
      <p>
        <strong>{score}</strong> / {maxScore}
      </p>
    </header>
  );
}
