import { motion } from "framer-motion";

/** Loading screen shown while the first scenes' artwork downloads. */
export default function Intro({ progress }) {
  const pct = Math.round(progress * 100);
  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.1, ease: "easeInOut" } }}
      role="status"
      aria-live="polite"
    >
      <svg className="loader__mandala" viewBox="0 0 120 120" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M60 60 C66 44 66 30 60 14 C54 30 54 44 60 60 Z"
            transform={`rotate(${i * 30} 60 60)`}
            fill="none"
            stroke="#D4A64A"
            strokeWidth="1.1"
          />
        ))}
        <circle cx="60" cy="60" r="8" fill="none" stroke="#D4A64A" strokeWidth="1.1" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="#D4A64A" strokeOpacity=".4" strokeWidth=".8" />
      </svg>
      <p className="loader__title">Preparing your invitation</p>
      <div className="loader__track" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <p className="loader__pct">{pct}%</p>
    </motion.div>
  );
}
