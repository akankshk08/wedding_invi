import { createContext, useContext, useEffect } from "react";
import { useMotionValue } from "framer-motion";

const PointerCtx = createContext(null);

/** Shares the mouse position (-1…1 on each axis) with every ParallaxLayer. */
export function PointerProvider({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return undefined;
    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);
  return <PointerCtx.Provider value={{ x, y }}>{children}</PointerCtx.Provider>;
}

export function usePointer() {
  return useContext(PointerCtx);
}
