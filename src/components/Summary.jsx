import { useContext } from "react";
import { questions } from "../questions";
import { AnswerContex } from "../store/answers-context";

function Summary() {
  const { answers } = useContext(AnswerContex);
  const score = questions.reduce((acc, question, index) => {
    if (answers[index] == question.correctAnswerIndex) {
      acc++;
    }
    return acc;
  }, 0);

  return <h1>{score}</h1>;
}

export { Summary };
