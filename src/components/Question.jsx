import { useCallback } from "react";
import { questions } from "../questions";
import { Timer } from "./Timer";

function Question({ questionIndex, onSelectAnswer }) {
  const onSkip = useCallback(() => {
    onSelectAnswer(null);
  }, [onSelectAnswer]);

  return (
    <div>
      <Timer key={questionIndex} onSkip={onSkip} timeout={1000} />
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
