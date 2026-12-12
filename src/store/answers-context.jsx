import { createContext, useReducer } from "react";
import { questions } from "../questions";

const AnswerContex = createContext({
  answers: [],
  gameStatus: "",
  onSelectAnswer: () => {},
  onSkip: () => {},
  onChangeStatus: () => {},
});

function answersReducer(state, action) {
  if (action.type === "ADD_ANSWER") {
    let newState = {
      ...state,
      answers: [...state.answers, action.payload.answerIndex],
    };

    if (state.answers.length === questions.length - 1) {
      newState = {
        ...newState,
        gameStatus: "over",
      };
    }

    return newState;
  }

  if (action.type === "SKIP") {
    let newState = {
      ...state,
      answers: [...state.answers, null],
    };

    if (state.answers.length === questions.length - 1) {
      newState = {
        ...newState,
        gameStatus: "over",
      };
    }

    return newState;
  }

  if (action.type === "UPDATE_GAME_STATUS") {
    return {
      ...state,
      gameStatus: action.payload.newStatus,
    };
  }

  return state;
}

function AnswerContexProvider({ children }) {
  const [answersState, answersDispatch] = useReducer(answersReducer, {
    answers: [],
    gameStatus: "unanswered"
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

  function onChangeStatus(newStatus) {
    answersDispatch({
      type: "UPDATE_GAME_STATUS",
      payload: {
        newStatus,
      },
    });
  }

  const answersContext = {
    gameStatus: answersState.gameStatus,
    answers: answersState.answers,
    onSelectAnswer,
    onSkip,
    onChangeStatus,
  };

  return (
    <AnswerContex.Provider value={answersContext}>
      {children}
    </AnswerContex.Provider>
  );
}

export { AnswerContex, AnswerContexProvider };
