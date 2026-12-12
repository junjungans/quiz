import { Question } from "./Question";
import { Summary } from "./Summary";
import { AnswerContex } from "../store/answers-context";
import { useContext } from "react";
import { questions } from "../questions";

function Quiz() {
  const { answers } = useContext(AnswerContex);
  const questionIndex = answers.length;

  let content = <Question />;

  if (questionIndex === questions.length) {
    content = <Summary />;
  }

  return (
    <div className="flex h-screen w-full items-center justify-center">
      {content}
    </div>
  );
}

export { Quiz };
