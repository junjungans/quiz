import { useEffect, useState } from "react";

function Timer({ onSkip, timeout }) {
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
        className="h-full bg-sky-400 transition-all duration-100"
        style={{
          width: `${(remainingTime / timeout) * 100}%`,
        }}
      />
    </div>
  );
}

export { Timer };
