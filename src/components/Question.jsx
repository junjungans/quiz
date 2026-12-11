import { useCallback } from "react";
import { questions } from "../questions";
import { Timer } from "./Timer";

function Question({ questionIndex, onSelectAnswer }) {
  const onSkip = useCallback(() => {
    onSelectAnswer(null);
  }, [onSelectAnswer]);

  return (
    <div className="flex flex-col items-center bg-white shadow-xl rounded-sm p-8 w-3/4 h-1/2">
      <Timer key={questionIndex} onSkip={onSkip} timeout={10000} />
      <h2 className="text-2xl m-4 font-mono">{questions[questionIndex].question}</h2>
      <ul className="mt-2">
        {questions[questionIndex].options.map((option, index) => (
          <li key={index} className="p-1">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-md font-mono" onClick={() => onSelectAnswer(index)}>{option}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { Question };
