import { useContext, useEffect, useState } from "react";
import { AnswerContex } from "../../store/answers-context";

const color = {
  unanswered: "bg-sky-400",
  answered: "bg-orange-400",
  correct: "bg-green-400",
  wrong: "bg-red-400",
};

function Timer() {
  const { onSkip, gameStatus } = useContext(AnswerContex);
  const timeout = gameStatus === "unanswered" ? 10000 : 1000;
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSkip();
    }, timeout);

    return () => clearTimeout(timer);
  }, [onSkip, timeout]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prevTime) => {
        return prevTime - 100;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-2/3 h-2 bg-gray-200 rounded-full overflow-hidden m-4">
      <div
        className={`h-full transition-all duration-100 ${color[gameStatus]}`}
        style={{
          width: `${(remainingTime / timeout) * 100}%`,
        }}
      />
    </div>
  );
}

export { Timer };
