import { useCallback, useEffect, useRef, useState } from "react";
import { weddingConfig } from "../config/weddingConfig.js";
import { safeMediaUrl } from "../lib/wedding.js";

/**
 * Background music that only ever starts after the guest taps the music button
 * (browsers block autoplay with sound, and guests deserve the choice).
 */
export function useMusic() {
  const src = safeMediaUrl(weddingConfig.music);
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!src) return undefined;
    const a = new Audio();
    a.src = src;
    a.loop = true;
    a.preload = "none";
    a.volume = 0.55;
    const onError = () => {
      setPlaying(false);
      setError("Music couldn't be loaded.");
    };
    a.addEventListener("error", onError);
    audio.current = a;
    return () => {
      a.pause();
      a.removeEventListener("error", onError);
      audio.current = null;
    };
  }, [src]);

  const toggle = useCallback(async () => {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) {
      a.pause();
      setPlaying(false);
      return;
    }
    try {
      await a.play();
      setError("");
      setPlaying(true);
    } catch {
      setPlaying(false);
      setError("Tap the music button again to play.");
    }
  }, []);

  return { available: Boolean(src), playing, toggle, error };
}
