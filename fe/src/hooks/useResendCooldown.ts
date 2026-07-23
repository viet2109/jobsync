import { useCallback, useEffect, useRef, useState } from "react";

interface UseResendCooldownResult {
  secondsLeft: number;
  isReady: boolean;
  start: () => void;
}

export function useResendCooldown(
  cooldownSeconds = 60,
): UseResendCooldownResult {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const start = useCallback(() => {
    setSecondsLeft(cooldownSeconds);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
  }, [cooldownSeconds]);

  return { secondsLeft, isReady: secondsLeft === 0, start };
}
