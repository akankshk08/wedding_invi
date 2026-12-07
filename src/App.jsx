import { useMemo } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Intro from "./components/Intro.jsx";
import SceneController from "./components/SceneController.jsx";
import PreviewRibbon from "./components/PreviewRibbon.jsx";
import { PointerProvider } from "./components/PointerContext.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { usePreloader } from "./hooks/usePreloader.js";
import { useOrientation } from "./hooks/useOrientation.js";
import { imageListFor, sceneAssets, sprites } from "./config/sceneAssets.js";

export default function App() {
  const orientation = useOrientation();
  // Wait for the first two scenes; everything else loads in the background.
  const { priority, rest } = useMemo(() => {
    const first = [sceneAssets.welcome[orientation], sceneAssets.courtyard[orientation], sprites.toran, sprites.doorLeft, sprites.doorRight, sprites.pillarSandstone];
    const all = imageListFor(orientation);
    return { priority: first, rest: all.filter((s) => !first.includes(s)) };
    // Orientation at first load decides what is preloaded; later rotations load lazily.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const { progress, done } = usePreloader(priority, rest);

  return (
    <MotionConfig reducedMotion="user">
      <PointerProvider>
        <ErrorBoundary>
          <AnimatePresence>{!done && <Intro key="intro" progress={progress} />}</AnimatePresence>
          {done && <SceneController />}
          <PreviewRibbon />
        </ErrorBoundary>
      </PointerProvider>
    </MotionConfig>
  );
}
