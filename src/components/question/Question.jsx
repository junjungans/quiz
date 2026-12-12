import { useContext } from "react";
import { Timer } from "./Timer";
import { AnswerContex } from "../../store/answers-context";
import { Option } from "./Option";

function Question({ questionObject }) {
  const { answers, gameStatus, onChangeStatus } = useContext(AnswerContex);
  const { id, question, options, correctAnswer } = questionObject;

  if (gameStatus === "answered") {
    setTimeout(() => {
      if (correctAnswer === answers[id]) {
        onChangeStatus("correct");
      } else {
        onChangeStatus("wrong");
      }
    }, 1000);
  }

  if (gameStatus === "wrong" || gameStatus === "correct") {
    setTimeout(() => {
      onChangeStatus("unanswered");
    }, 1000);
  }

  return (
    <div className="flex flex-col items-center bg-white shadow-xl rounded-sm p-8 w-3/4 h-1/2">
      <Timer key={`${gameStatus} ${id}`} />
      <h2 className="text-2xl m-4 font-mono">{question}</h2>
      <Option options={options} questionIndex={id} />
    </div>
  );
}

export { Question };
