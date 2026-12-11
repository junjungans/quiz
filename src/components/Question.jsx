import { useContext } from "react";
import { Timer } from "./Timer";
import { AnswerContex } from "../store/answers-context";
import { questions } from "../questions";

function Question() {
  const { answers, onSelectAnswer, onSkip } = useContext(AnswerContex);
  const questionIndex = answers.length;
  const questionObject = questions[questionIndex];
  const { id, question, options } = questionObject;

  return (
    <div className="flex flex-col items-center bg-white shadow-xl rounded-sm p-8 w-3/4 h-1/2">
      <Timer key={id} onSkip={onSkip} timeout={10000} />
      <h2 className="text-2xl m-4 font-mono">{question}</h2>
      <ul className="mt-2">
        {options.map((option, index) => (
          <li key={index} className="p-1">
            <button
              className="bg-sky-400 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded w-md font-mono"
              onClick={() => {
                onSelectAnswer(index);
              }}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { Question };
