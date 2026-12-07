import { motion } from "framer-motion";
import Scene from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import ParallaxLayer from "../components/ParallaxLayer.jsx";
import InvitationCard from "../components/InvitationCard.jsx";
import { sceneAssets, sprites } from "../config/sceneAssets.js";

export default function Invitation() {
  return (
    <Scene id="invitation" label="The invitation">
      <ParallaxLayer depth={0.12} className="layer">
        <SceneBackground art={sceneAssets.invitation} kenBurns="in-slow" />
      </ParallaxLayer>
      <div className="light-rays" aria-hidden="true" />
      <ParallaxLayer depth={0.7} className="layer layer--deco">
        <motion.img
          className="deco deco--lotus-l"
          src={sprites.lotus}
          alt=""
          width="298"
          height="204"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 1.8, duration: 1.4 } }}
        />
        <motion.img
          className="deco deco--lotus-r"
          src={sprites.lotus}
          alt=""
          width="298"
          height="204"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 2, duration: 1.4 } }}
        />
      </ParallaxLayer>
      <div className="content content--invitation">
        <InvitationCard />
      </div>
    </Scene>
  );
}
