import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { usePointer } from "./PointerContext.jsx";

/**
 * Moves its children slightly with the mouse to create depth.
 * depth: 0 = static, 1 = foreground (moves most). Disabled for reduced-motion and touch.
 */
export default function ParallaxLayer({ depth = 0.3, className = "", children, style }) {
  const { x, y } = usePointer();
  const reduce = useReducedMotion();
  const sx = useSpring(x, { stiffness: 60, damping: 20 });
  const sy = useSpring(y, { stiffness: 60, damping: 20 });
  const tx = useTransform(sx, (v) => (reduce ? 0 : v * depth * -28));
  const ty = useTransform(sy, (v) => (reduce ? 0 : v * depth * -18));
  return (
    <motion.div className={className} style={{ ...style, x: tx, y: ty }}>
      {children}
    </motion.div>
  );
}
