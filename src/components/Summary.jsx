import { questions } from "../questions";

function Summary({ answers }) {
  const score = questions.reduce((acc, question, index) => {
    if (answers[index] == question.correctAnswer) {
      acc++;
    }
    return acc;
  }, 0);

  return <h1>{score}</h1>;
}

export { Summary };
