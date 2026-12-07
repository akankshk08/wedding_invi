import { useEffect, useState } from "react";

/**
 * Loads `priority` images first (the loader waits for these), then the rest quietly.
 * A missing image never blocks the invitation: it is counted as done and reported in `failed`.
 */
export function usePreloader(priority, rest = []) {
  const [loaded, setLoaded] = useState(0);
  const [failed, setFailed] = useState([]);
  const [done, setDone] = useState(priority.length === 0);

  useEffect(() => {
    let cancelled = false;
    let count = 0;
    const load = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
      });

    Promise.all(
      priority.map((src) =>
        load(src).then((ok) => {
          if (cancelled) return;
          count += 1;
          setLoaded(count);
          if (!ok) setFailed((f) => [...f, src]);
        }),
      ),
    ).then(() => {
      if (cancelled) return;
      setDone(true);
      rest.forEach((src) => load(src));
    });

    // Safety net: never keep guests on the loader for more than 12 seconds.
    const timeout = setTimeout(() => !cancelled && setDone(true), 12000);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { progress: priority.length ? loaded / priority.length : 1, done, failed };
}
