import { useState } from "react";

/**
 * Full-screen scene artwork. Phones held upright get the portrait art, everything else the
 * landscape art — never a stretched or squashed image (object-fit: cover keeps proportions).
 * If an image is missing, the scene's `fallback` art is tried, then a warm painted gradient,
 * so guests never see a broken-image icon.
 */
export default function SceneBackground({ art, kenBurns = "in", className = "" }) {
  const sources = [art, art.fallback].filter((a) => a && a.landscape);
  const [attempt, setAttempt] = useState(0);
  const current = sources[attempt];
  const style = current && {
    "--focus-portrait": current.focusPortrait,
    "--focus-landscape": current.focusLandscape,
  };
  return (
    <div className={`scene-bg ${className}`} aria-hidden="true">
      {current ? (
        <picture key={attempt}>
          <source media="(orientation: portrait)" srcSet={current.portrait} />
          <img
            className={`scene-bg__img kb-${kenBurns}`}
            src={current.landscape}
            alt=""
            style={style}
            decoding="async"
            onError={() => setAttempt((a) => a + 1)}
          />
        </picture>
      ) : (
        <div className={`scene-bg__fallback scene-bg__fallback--${art.tone || "warm"}`} />
      )}
    </div>
  );
}
