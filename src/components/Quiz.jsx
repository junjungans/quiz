import { Question } from "./Question";
import { useCallback, useState } from "react";
import { Summary } from "./Summary";
import { questions } from "../questions";

function Quiz() {
  const [answers, setAnswers] = useState([]);
  const questionIndex = answers.length;

  const onSelectAnswer = useCallback((answerIndex) => {
    setAnswers((prevAnswers) => {
      return [...prevAnswers, answerIndex];
    });
  });

  let content = (
    <Question questionIndex={questionIndex} onSelectAnswer={onSelectAnswer} />
  );

  if (questionIndex === questions.length) {
    content = <Summary answers={answers} />;
  }

  return <div className="flex h-full w-full items-center justify-center">{content}</div>;
}

export { Quiz };
