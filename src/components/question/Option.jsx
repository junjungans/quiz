import { useContext } from "react";
import { AnswerContex } from "../../store/answers-context";

const color = {
  answered: "bg-orange-400 hover:bg-orange-600",
  correct: "bg-green-400 hover:bg-green-600",
  wrong: "bg-red-400 hover:bg-red-600",
};

function Option({ options, questionIndex }) {
  const { answers, onSelectAnswer, onChangeStatus, gameStatus } =
    useContext(AnswerContex);
  function onOptionSelected(option) {
    onChangeStatus("answered");
    onSelectAnswer(option);
  }

  return (
    <ul className="mt-2">
      {options.map((option, index) => (
        <li key={index} className="p-1">
          <button
            className={`text-white font-bold py-2 px-4 rounded w-md font-mono ${answers[questionIndex - 1] === option ? color[gameStatus] : "bg-sky-400 hover:bg-sky-700"}`}
            onClick={() => {
              onOptionSelected(option);
            }}
            disabled={gameStatus !== "unanswered"}
          >
            {option}
          </button>
        </li>
      ))}
    </ul>
  );
}

export { Option };
