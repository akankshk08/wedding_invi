import { motion } from "framer-motion";

/** Reveals text letter by letter with a soft blur-to-sharp fade (used for names). */
export default function TextReveal({ text, as: Tag = "span", className = "", delay = 0, stagger = 0.045 }) {
  const MotionTag = motion[Tag] || motion.span;
  return (
    <MotionTag className={className} aria-label={text} initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { delayChildren: delay, staggerChildren: stagger } } }}
    >
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ display: "inline-block", whiteSpace: "pre" }}
          variants={{
            hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
            show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          {ch}
        </motion.span>
      ))}
    </MotionTag>
  );
}
