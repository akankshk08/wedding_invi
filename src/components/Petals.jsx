import { useMemo } from "react";

const COLORS = ["#8B1028", "#B3243F", "#D98291", "#E9A23B", "#C2183A", "#F5E8D2"];

// Small deterministic random so petals look natural but identical on every render.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Falling rose and marigold petals (pure CSS animation; hidden for reduced-motion users). */
export default function Petals({ count = 18, seed = 7 }) {
  const petals = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: r() * 100,
      size: 10 + r() * 14,
      duration: 9 + r() * 9,
      delay: -r() * 18,
      drift: (r() - 0.5) * 160,
      spin: 180 + r() * 540,
      color: COLORS[Math.floor(r() * COLORS.length)],
      opacity: 0.55 + r() * 0.4,
    }));
  }, [count, seed]);

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.72,
            background: p.color,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": `${p.drift}px`,
            "--spin": `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
