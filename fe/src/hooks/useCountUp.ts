// src/shared/hooks/useCountUp.ts
import { useEffect, useRef, useState } from 'react';

/**
 * Đếm số chạy từ 0 → target với easing ease-out (chậm dần về cuối).
 * Dùng cho MatchScoreBadge để điểm match "chốt số" thay vì hiện tĩnh —
 * tạo cảm giác AI đang "tính toán" ra kết quả.
 */
export function useCountUp(target: number, durationMs = 900): number {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    startRef.current = null;

    const tick = (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(eased * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [target, durationMs]);

  return value;
}