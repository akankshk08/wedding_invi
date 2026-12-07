import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Drives the scene sequence.
 * durations[i] = milliseconds before scene i auto-advances, or null to wait for the guest.
 * Returns the current index, controls, and `progress` (0–1) for the current scene.
 */
export function useTimeline(durations, { started }) {
  const count = durations.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [round, setRound] = useState(0); // bumps on replay so scenes restart their animations
  const elapsed = useRef(0);

  const goTo = useCallback((i) => setIndex(Math.max(0, Math.min(count - 1, i))), [count]);
  const next = useCallback(() => setIndex((i) => Math.min(count - 1, i + 1)), [count]);
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const togglePause = useCallback(() => setPaused((p) => !p), []);
  const replay = useCallback(() => {
    setPaused(false);
    setIndex(0);
    setRound((r) => r + 1);
  }, []);

  // Every new scene starts its own clock from zero.
  useEffect(() => {
    elapsed.current = 0;
    setProgress(0);
  }, [index, round]);

  useEffect(() => {
    const duration = durations[index];
    if (!started || paused || !duration) return undefined;
    let last = performance.now();
    let raf = 0;
    const tick = (now) => {
      // Don't advance while the tab is hidden (e.g. the guest switched to WhatsApp).
      if (!document.hidden) elapsed.current += now - last;
      last = now;
      const p = Math.min(1, elapsed.current / duration);
      setProgress(p);
      if (p >= 1) {
        next();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [index, round, paused, started, durations, next]);

  return { index, count, paused, progress, round, next, prev, goTo, replay, togglePause };
}
