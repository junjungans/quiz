import { Question } from "./question/Question";
import { Summary } from "./Summary";
import { AnswerContex } from "../store/answers-context";
import { useContext } from "react";
import { questions } from "../questions";

function Quiz() {
  const { answers, gameStatus } = useContext(AnswerContex);
  const questionIndex =
    gameStatus === "unanswered" ? answers.length : answers.length - 1;
  const questionObject = questions[questionIndex];

  let content = (
    <Question key={questionIndex} questionObject={questionObject} />
  );

  if (gameStatus === "over") {
    content = <Summary />;
  }

  return (
    <div className="flex h-screen w-full items-center justify-center">
      {content}
    </div>
  );
}

export { Quiz };
