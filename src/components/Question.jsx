import { questions } from "../questions";

function Question({ questionIndex, onSelectAnswer }) {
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
