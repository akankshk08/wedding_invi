import { motion } from "framer-motion";
import Scene, { rise } from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import ParallaxLayer from "../components/ParallaxLayer.jsx";
import Petals from "../components/Petals.jsx";
import { Divider } from "../components/Ornament.jsx";
import { sceneAssets, sprites } from "../config/sceneAssets.js";
import { weddingConfig as cfg } from "../config/weddingConfig.js";
import { formatWeddingDate, isPlaceholder } from "../lib/wedding.js";

export default function Welcome({ onOpen }) {
  const dateLine = [isPlaceholder(cfg.weddingDate) ? "" : formatWeddingDate("short"), isPlaceholder(cfg.city) ? "" : cfg.city]
    .filter(Boolean)
    .join(" · ");
  return (
    <Scene id="welcome" label="Welcome">
      <ParallaxLayer depth={0.15} className="layer">
        <SceneBackground art={sceneAssets.welcome} kenBurns="in-slow" />
      </ParallaxLayer>
      <div className="scrim scrim--top" />
      <ParallaxLayer depth={0.55} className="layer layer--toran">
        <motion.img
          className="toran"
          src={sprites.toran}
          alt=""
          width="508"
          height="231"
          initial={{ y: -260 }}
          animate={{ y: 0, transition: { delay: 0.6, duration: 1.8, ease: [0.22, 1, 0.36, 1] } }}
        />
      </ParallaxLayer>
      <Petals count={16} seed={3} />
      <div className="content content--welcome">
        <motion.p className="eyebrow" {...rise(0.9)}>
          The Wedding Celebration of
        </motion.p>
        <motion.h1 className="names names--hero" {...rise(1.3, 30)}>
          <span>{cfg.brideName}</span>
          <span className="names__amp">&amp;</span>
          <span>{cfg.groomName}</span>
        </motion.h1>
        <motion.div {...rise(1.9)}>
          <Divider />
        </motion.div>
        {dateLine && (
          <motion.p className="subline" {...rise(2.1)}>
            {dateLine}
          </motion.p>
        )}
        <motion.button
          type="button"
          className="open-btn"
          onClick={onOpen}
          {...rise(2.5)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>Open Invitation</span>
        </motion.button>
      </div>
    </Scene>
  );
}
