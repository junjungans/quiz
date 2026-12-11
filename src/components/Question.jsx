import { useState } from "react";
import { questions } from "../questions";

function Question() {
  const [answers, setAnswers] = useState([]);
  const questionIndex = answers.length;

  function onSelectAnswer(answerIndex) {
    setAnswers((prevAnswers) => {
      return [...prevAnswers, answerIndex];
    });
  }

  return (
    <div>
      <h2>{questions[questionIndex].question}</h2>
      <ul>
        {questions[questionIndex].options.map((option, index) => (
          <li key={index}>
            <button onClick={() => onSelectAnswer(index)}>{option}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { Question };
