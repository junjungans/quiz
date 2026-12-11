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

  return <progress max={timeout} value={remainingTime} />;
}

export { Timer };
