import { useEffect, useState } from "react";

// Count up from zero whenever the metric target changes. It makes CSV uploads feel alive.
export function useCountUp(targetValue: number, duration = 950): number {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const safeTarget = Number.isFinite(targetValue) ? targetValue : 0;
    const startTime = performance.now();
    let frameId = 0;

    function tick(now: number): void {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplayValue(safeTarget * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [targetValue, duration]);

  return displayValue;
}
