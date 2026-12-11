import { Question } from "./Question";
import { useState } from "react";
import { Summary } from "./Summary";
import { questions } from "../questions";

function Quiz() {
  const [answers, setAnswers] = useState([]);
  const questionIndex = answers.length;
  let content = (
    <Question questionIndex={questionIndex} onSelectAnswer={onSelectAnswer} />
  );

  function onSelectAnswer(answerIndex) {
    setAnswers((prevAnswers) => {
      return [...prevAnswers, answerIndex];
    });
  }

  if (questionIndex === questions.length) {
    content = <Summary answers={answers} />;
  }

  return content;
}

export { Quiz };
