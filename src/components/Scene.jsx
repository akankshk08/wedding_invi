import { motion } from "framer-motion";

/** Shared wrapper: every scene cross-fades like a film dissolve. */
export default function Scene({ id, label, children, className = "" }) {
  return (
    <motion.section
      className={`scene scene--${id} ${className}`}
      aria-label={label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 1.3, ease: [0.4, 0, 0.2, 1] } }}
      exit={{ opacity: 0, transition: { duration: 1.1, ease: [0.4, 0, 0.2, 1] } }}
    >
      {children}
    </motion.section>
  );
}

/** Fade-and-rise used for headings and details, with an optional delay (seconds). */
export const rise = (delay = 0, y = 22) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
});
