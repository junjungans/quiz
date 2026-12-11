import { questions } from "../questions";

function Question() {
  return (
    <div>
      <h2>{questions[0].question}</h2>
      <ul>
        {questions[0].options.map((option, index) => (
          <li key={index}>
            <button>{option}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { Question };
