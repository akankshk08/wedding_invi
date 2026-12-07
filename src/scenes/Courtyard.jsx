import { motion, useReducedMotion } from "framer-motion";
import Scene, { rise } from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import Petals from "../components/Petals.jsx";
import { sceneAssets, sprites } from "../config/sceneAssets.js";

const EASE = [0.65, 0, 0.35, 1];

/** The palace gates: carved doors swing open onto the glowing courtyard. */
export default function Courtyard() {
  const reduce = useReducedMotion();
  const open = reduce ? { duration: 0.01 } : { delay: 1.1, duration: 3.2, ease: EASE };
  return (
    <Scene id="courtyard" label="The palace entrance">
      <motion.div
        className="layer"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1.22, transition: { delay: 2.4, duration: 6, ease: "easeInOut" } }}
      >
        <SceneBackground art={sceneAssets.courtyard} kenBurns="none" />
      </motion.div>
      {/* Dark veil outside the doorway that lifts as the gates open */}
      <motion.div
        className="gate-veil"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0, transition: { delay: 2.2, duration: 2.6, ease: "easeInOut" } }}
      />
      <motion.div
        className="gate-glow"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 1, 0.55], scale: [0.6, 1.1, 1.4], transition: { delay: 1.2, duration: 4.5, ease: "easeOut" } }}
      />
      <motion.div
        className="gate"
        initial={{ scale: 1, opacity: 1 }}
        animate={{ scale: 1.55, opacity: 0, transition: { delay: 3.6, duration: 2.6, ease: [0.55, 0, 0.45, 1] } }}
      >
        <img className="gate__pillar gate__pillar--l" src={sprites.pillarSandstone} alt="" width="477" height="1529" />
        <div className="gate__doors">
          <motion.img
            className="door door--left"
            src={sprites.doorLeft}
            alt=""
            width="351"
            height="1015"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: -108, transition: open }}
          />
          <motion.img
            className="door door--right"
            src={sprites.doorRight}
            alt=""
            width="351"
            height="1015"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: 108, transition: open }}
          />
        </div>
        <img className="gate__pillar gate__pillar--r" src={sprites.pillarSandstone} alt="" width="477" height="1529" />
        <img className="gate__toran" src={sprites.toran} alt="" width="508" height="231" />
      </motion.div>
      <Petals count={22} seed={11} />
      <div className="content content--courtyard">
        <motion.p className="eyebrow" {...rise(4.6)}>
          Step inside
        </motion.p>
        <motion.h2 className="script-title" {...rise(5)}>
          Welcome to the Palace
        </motion.h2>
      </div>
    </Scene>
  );
}
