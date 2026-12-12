import { useContext, useState } from "react";
import { Timer } from "./Timer";
import { AnswerContex } from "../store/answers-context";
import { questions } from "../questions";

const color = {
  answered: "bg-orange-400 hover:bg-orange-600",
  correct: "bg-green-400 hover:bg-green-600",
  wrong: "bg-red-400 hover:bg-red-600",
};

function Question() {
  const { answers, onSelectAnswer, onSkip } = useContext(AnswerContex);
  const [status, setStatus] = useState("unanswered");
  const questionIndex =
    status === "unanswered" ? answers.length : answers.length - 1;
  const questionObject = questions[questionIndex];
  const { id, question, options, correctAnswerIndex } = questionObject;
  const correctAnswer = options[correctAnswerIndex];

  function onOptionSelected(option) {
    onSelectAnswer(option);
    setStatus("answered");
  }

  if (status === "answered") {
    setTimeout(() => {
      if (correctAnswer === answers[questionIndex]) {
        setStatus("correct");
      } else {
        setStatus("wrong");
      }
    }, 1000);
  }

  if (status === "wrong" || status === "correct") {
    setTimeout(() => {
      setStatus("unanswered");
    }, 1000);
  }

  return (
    <div className="flex flex-col items-center bg-white shadow-xl rounded-sm p-8 w-3/4 h-1/2">
      <Timer
        key={`${status} ${id}`}
        onSkip={status === "unanswered" ? onSkip : () => {}}
        timeout={status === "unanswered" ? 1000 : 1000}
        status={status}
      />
      <h2 className="text-2xl m-4 font-mono">{question}</h2>
      <ul className="mt-2">
        {options.map((option, index) => (
          <li key={index} className="p-1">
            <button
              className={`text-white font-bold py-2 px-4 rounded w-md font-mono ${answers[questionIndex] === option ? color[status] : "bg-sky-400 hover:bg-sky-700"}`}
              onClick={() => {
                onOptionSelected(option);
              }}
              disabled={status !== "unanswered"}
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
