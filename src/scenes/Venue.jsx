import { motion, useReducedMotion } from "framer-motion";
import { MapPin, CalendarPlus, Download } from "lucide-react";
import Scene, { rise } from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import ParallaxLayer from "../components/ParallaxLayer.jsx";
import ActionButton from "../components/ActionButton.jsx";
import Lantern from "../components/Lantern.jsx";
import Petals from "../components/Petals.jsx";
import { Divider } from "../components/Ornament.jsx";
import { sceneAssets } from "../config/sceneAssets.js";
import { weddingConfig as cfg } from "../config/weddingConfig.js";
import { calendarAvailable, downloadIcs, formatWeddingDate, googleCalendarUrl, isPlaceholder, safeUrl } from "../lib/wedding.js";

const todo = (v) => (isPlaceholder(v) ? "is-todo" : "");

/** Velvet curtains part to reveal the mandap and the ceremony details. */
export default function Venue() {
  const reduce = useReducedMotion();
  const part = reduce ? { duration: 0.01 } : { delay: 0.5, duration: 2.6, ease: [0.65, 0, 0.35, 1] };
  const map = safeUrl(cfg.mapLink);
  const canCal = calendarAvailable();
  return (
    <Scene id="venue" label="The wedding ceremony">
      <ParallaxLayer depth={0.12} className="layer">
        <SceneBackground art={sceneAssets.venue} kenBurns="in" />
      </ParallaxLayer>
      <div className="scrim scrim--venue" />
      <Lantern className="lantern--l" delay={0} chain={60} />
      <Lantern className="lantern--r" delay={1.2} chain={90} />
      <motion.div className="curtain curtain--l" initial={{ x: 0 }} animate={{ x: "-92%", transition: part }} aria-hidden="true">
        <span className="curtain__tie" />
      </motion.div>
      <motion.div className="curtain curtain--r" initial={{ x: 0 }} animate={{ x: "92%", transition: part }} aria-hidden="true">
        <span className="curtain__tie" />
      </motion.div>
      <motion.div className="valance" initial={{ y: 0 }} animate={{ y: "-100%", transition: { ...part, delay: (part.delay || 0) + 1.2 } }} aria-hidden="true" />
      <Petals count={12} seed={21} />
      <div className="content content--venue">
        <motion.div className="details-card" {...rise(2.4, 30)}>
          <p className="eyebrow">The Wedding Ceremony</p>
          <Divider className="divider--sm" />
          <p className={`details__date ${todo(cfg.weddingDate)}`}>{formatWeddingDate("long")}</p>
          <p className={`details__time ${todo(cfg.weddingTime)}`}>{cfg.weddingTime}</p>
          <p className={`details__venue ${todo(cfg.venue)}`}>{cfg.venue}</p>
          <p className={`details__address ${todo(cfg.address)}`}>
            {cfg.address}
            {!isPlaceholder(cfg.city) && !String(cfg.address).includes(cfg.city) && <>, {cfg.city}</>}
          </p>
          <div className="details__actions">
            {map && (
              <ActionButton icon={MapPin} href={map}>
                Directions
              </ActionButton>
            )}
            {canCal && (
              <ActionButton icon={CalendarPlus} href={googleCalendarUrl()}>
                Google Calendar
              </ActionButton>
            )}
            {canCal && (
              <ActionButton icon={Download} onClick={downloadIcs}>
                Save to calendar (.ics)
              </ActionButton>
            )}
          </div>
          {!canCal && <p className="details__hint">Calendar buttons appear once the date and time are set.</p>}
        </motion.div>
      </div>
    </Scene>
  );
}
