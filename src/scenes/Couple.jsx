import { motion } from "framer-motion";
import Scene, { rise } from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import ParallaxLayer from "../components/ParallaxLayer.jsx";
import TextReveal from "../components/TextReveal.jsx";
import Petals from "../components/Petals.jsx";
import { sceneAssets } from "../config/sceneAssets.js";
import { weddingConfig as cfg } from "../config/weddingConfig.js";
import { isPlaceholder } from "../lib/wedding.js";

export default function Couple() {
  return (
    <Scene id="couple" label="The couple">
      <ParallaxLayer depth={0.1} className="layer">
        <SceneBackground art={sceneAssets.couple} kenBurns="out" />
      </ParallaxLayer>
      <div className="scrim scrim--couple" />
      <div className="sun-flare" aria-hidden="true" />
      <Petals count={14} seed={5} />
      <div className="content content--couple">
        <motion.p className="eyebrow eyebrow--light" {...rise(0.8)}>
          Two hearts · One journey
        </motion.p>
        <h2 className="names names--couple">
          <TextReveal text={cfg.brideName} delay={1.2} />
          <motion.span className="names__amp" {...rise(1.9)}>
            &amp;
          </motion.span>
          <TextReveal text={cfg.groomName} delay={2.1} />
        </h2>
        <motion.p className={`couple__message ${isPlaceholder(cfg.coupleMessage) ? "is-todo" : ""}`} {...rise(3)}>
          {cfg.coupleMessage}
        </motion.p>
      </div>
    </Scene>
  );
}
