import { motion, useReducedMotion } from "framer-motion";
import { Corner, Divider } from "./Ornament.jsx";
import TextReveal from "./TextReveal.jsx";
import { weddingConfig as cfg } from "../config/weddingConfig.js";
import { isPlaceholder } from "../lib/wedding.js";

const line = (delay) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 1, ease: [0.22, 1, 0.36, 1] } },
});

/** Ivory-and-gold card that unfolds from its top fold, then reveals the names. */
export default function InvitationCard() {
  const reduce = useReducedMotion();
  return (
    <div className="card-stage">
      <motion.article
        className="inv-card"
        initial={{ rotateX: reduce ? 0 : -92, opacity: 0 }}
        animate={{ rotateX: 0, opacity: 1, transition: { delay: 0.5, duration: 1.8, ease: [0.16, 1, 0.3, 1] } }}
      >
        <div className="inv-card__float">
          <Corner className="corner--tl" />
          <Corner className="corner--tr" />
          <Corner className="corner--bl" />
          <Corner className="corner--br" />
          <motion.p className="inv-card__kicker" {...line(1.9)}>
            With the blessings of our families
          </motion.p>
          <motion.div {...line(2.1)}>
            <Divider className="divider--sm" />
          </motion.div>
          <h2 className="inv-card__names">
            <TextReveal text={cfg.brideName} className="inv-card__name" delay={2.4} />
            <motion.span className="inv-card__amp" {...line(3.1)}>
              &amp;
            </motion.span>
            <TextReveal text={cfg.groomName} className="inv-card__name" delay={3.3} />
          </h2>
          <motion.p className="inv-card__request" {...line(4.2)}>
            Request the pleasure of your company
          </motion.p>
          <motion.p
            className={`inv-card__message ${isPlaceholder(cfg.invitationMessage) ? "is-todo" : ""}`}
            {...line(4.6)}
          >
            {cfg.invitationMessage}
          </motion.p>
        </div>
      </motion.article>
    </div>
  );
}
