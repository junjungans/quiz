import { createContext, useReducer } from "react";

const AnswerContex = createContext({
  answers: [],
  onSelectAnswer: () => {},
  onSkip: () => {},
});

function answersReducer(state, action) {
  if (action.type === "ADD_ANSWER") {
    return {
      answers: [...state.answers, action.payload.answerIndex],
    };
  }

  if (action.type === "SKIP") {
    return {
      answers: [...state.answers, null],
    };
  }
}

function AnswerContexProvider({ children }) {
  const [answersState, answersDispatch] = useReducer(answersReducer, {
    answers: [],
  });

  function onSelectAnswer(answerIndex) {
    answersDispatch({
      type: "ADD_ANSWER",
      payload: {
        answerIndex,
      },
    });
  }

  function onSkip() {
    answersDispatch({
      type: "SKIP",
    });
  }

  const answersContext = {
    answers: answersState.answers,
    onSelectAnswer,
    onSkip,
  };

  return (
    <AnswerContex.Provider value={answersContext}>
      {children}
    </AnswerContex.Provider>
  );
}

export { AnswerContex, AnswerContexProvider };
