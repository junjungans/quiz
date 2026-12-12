import { useContext } from "react";
import { questions } from "../questions";
import { AnswerContex } from "../store/answers-context";

function Summary() {
  const { answers } = useContext(AnswerContex);
  const score = questions.reduce((acc, question, index) => {
    if (answers[index] == question.options[question.correctAnswerIndex]) {
      acc++;
    }
    return acc;
  }, 0);

  return (
    <div className="flex flex-col items-center justify-center bg-white shadow-xl rounded-sm p-8 my-16 w-3/4 h-3/4 overflow-auto">
      <h1 className="text-green-400 font-mono text-2xl">Score</h1>
      <h2 className="text-green-400 font-mono text-4xl">
        {(score / questions.length) * 100}
      </h2>
      <div className="w-2/3 h-2 bg-gray-200 rounded-full overflow-hidden m-4">
        <div
          className={`h-full transition-all duration-100 bg-green-400`}
          style={{
            width: `${(score / questions.length) * 100}%`,
          }}
        />
      </div>
      <div className="h-full">
        {questions.map((question) => {
          return (
            <div className="flex flex-col w-3/4 p-4">
              <h2>{question.question}</h2>
              <ul>
                {question.options.map((option) => {
                  return (
                    <li className="p-1">
                      <p className="text-white font-bold py-2 px-4 rounded w-md font-mono bg-sky-400">
                        {option}
                      </p>
                    </li>
                  );
                })}
                <p className="text-sm m-4 font-mono">{question.explanation}</p>
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { Summary };
