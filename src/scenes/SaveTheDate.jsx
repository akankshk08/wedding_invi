import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Scene, { rise } from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import ParallaxLayer from "../components/ParallaxLayer.jsx";
import Countdown from "../components/Countdown.jsx";
import ActionButton from "../components/ActionButton.jsx";
import Petals from "../components/Petals.jsx";
import { Divider } from "../components/Ornament.jsx";
import { sceneAssets } from "../config/sceneAssets.js";
import { weddingConfig as cfg } from "../config/weddingConfig.js";
import { formatWeddingDate, isPlaceholder, whatsappShareUrl } from "../lib/wedding.js";

export default function SaveTheDate() {
  return (
    <Scene id="save" label="Save the date">
      <ParallaxLayer depth={0.12} className="layer">
        <SceneBackground art={sceneAssets.saveTheDate} kenBurns="in-slow" />
      </ParallaxLayer>
      <div className="scrim scrim--save" />
      <Petals count={18} seed={13} />
      <div className="content content--save">
        <motion.h2 className="script-title script-title--xl" {...rise(0.6, 30)}>
          Save the Date
        </motion.h2>
        <motion.div {...rise(1)}>
          <Divider />
        </motion.div>
        <motion.p className={`save__date ${isPlaceholder(cfg.weddingDate) ? "is-todo" : ""}`} {...rise(1.3)}>
          {formatWeddingDate("long")}
        </motion.p>
        <motion.p className="save__names" {...rise(1.6)}>
          {cfg.brideName} &amp; {cfg.groomName}
        </motion.p>
        <motion.div {...rise(2)}>
          <Countdown />
        </motion.div>
        <motion.div className="save__actions" {...rise(2.4)}>
          <ActionButton icon={MessageCircle} href={whatsappShareUrl()} variant="solid">
            Share on WhatsApp
          </ActionButton>
        </motion.div>
      </div>
    </Scene>
  );
}
