import { motion } from "framer-motion";
import { RotateCcw, MessageCircle, Mail } from "lucide-react";
import Scene, { rise } from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import ParallaxLayer from "../components/ParallaxLayer.jsx";
import ActionButton from "../components/ActionButton.jsx";
import { Divider } from "../components/Ornament.jsx";
import { sceneAssets, sprites } from "../config/sceneAssets.js";
import { weddingConfig as cfg } from "../config/weddingConfig.js";
import { isPlaceholder, safeUrl, whatsappShareUrl } from "../lib/wedding.js";

function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 7) * 0.6}s` }} />
      ))}
    </div>
  );
}

export default function Closing({ onReplay }) {
  const rsvp = safeUrl(cfg.rsvpLink);
  return (
    <Scene id="closing" label="With love and blessings">
      <ParallaxLayer depth={0.1} className="layer">
        <SceneBackground art={sceneAssets.closing} kenBurns="in-slow" />
      </ParallaxLayer>
      <Sparkles />
      <div className="content content--closing">
        <motion.img
          className="closing__diya"
          src={sprites.diya}
          alt=""
          width="131"
          height="286"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, transition: { delay: 0.5, duration: 1.4 } }}
        />
        <motion.p className="eyebrow eyebrow--gold" {...rise(0.9)}>
          With love and blessings
        </motion.p>
        <motion.p className="closing__message" {...rise(1.3)}>
          {isPlaceholder(cfg.closingMessage) ? "We look forward to celebrating this special day with you." : cfg.closingMessage}
        </motion.p>
        <motion.div {...rise(1.6)}>
          <Divider />
        </motion.div>
        <motion.h2 className="names names--closing" {...rise(1.9, 26)}>
          {cfg.brideName} <span className="names__amp">&amp;</span> {cfg.groomName}
        </motion.h2>
        <motion.div className="closing__actions" {...rise(2.5)}>
          {rsvp && (
            <ActionButton icon={Mail} href={rsvp} variant="solid">
              RSVP
            </ActionButton>
          )}
          <ActionButton icon={MessageCircle} href={whatsappShareUrl()}>
            Share
          </ActionButton>
          <ActionButton icon={RotateCcw} onClick={onReplay}>
            Replay Invitation
          </ActionButton>
        </motion.div>
      </div>
    </Scene>
  );
}
