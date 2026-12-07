import { motion } from "framer-motion";
import Scene, { rise } from "../components/Scene.jsx";
import SceneBackground from "../components/SceneBackground.jsx";
import ParallaxLayer from "../components/ParallaxLayer.jsx";
import { PhulkariBand } from "../components/Ornament.jsx";
import { sceneAssets, sprites } from "../config/sceneAssets.js";
import { weddingConfig as cfg } from "../config/weddingConfig.js";
import { isPlaceholder } from "../lib/wedding.js";

/** Punjabi traditions + the full celebration itinerary from the config. */
export default function Heritage() {
  const anandKaraj = cfg.ceremonyType === "anandKaraj";
  return (
    <Scene id="heritage" label="Our traditions and celebrations">
      <ParallaxLayer depth={0.12} className="layer">
        <SceneBackground art={sceneAssets.heritage} kenBurns="pan" />
      </ParallaxLayer>
      <div className="scrim scrim--heritage" />
      <ParallaxLayer depth={0.6} className="layer layer--deco">
        <motion.img
          className="deco deco--jasmine-l"
          src={sprites.jasmine}
          alt=""
          width="100"
          height="287"
          initial={{ y: -320 }}
          animate={{ y: 0, transition: { delay: 0.5, duration: 1.6, ease: [0.22, 1, 0.36, 1] } }}
        />
        <motion.img
          className="deco deco--jasmine-r"
          src={sprites.jasmine}
          alt=""
          width="100"
          height="287"
          initial={{ y: -320 }}
          animate={{ y: 0, transition: { delay: 0.8, duration: 1.6, ease: [0.22, 1, 0.36, 1] } }}
        />
      </ParallaxLayer>
      <div className="content content--heritage">
        <motion.p className="eyebrow eyebrow--light" {...rise(0.6)}>
          Rooted in Punjabi tradition
        </motion.p>
        <motion.h2 className="script-title script-title--light" {...rise(0.9)}>
          {anandKaraj ? "Anand Karaj" : "The Celebrations"}
        </motion.h2>
        <motion.p className="heritage__intro" {...rise(1.2)}>
          {anandKaraj
            ? "A union of two souls, blessed in the presence of family and sangat, followed by days of music, colour and joy."
            : "Days of music, colour and joy as two families become one."}
        </motion.p>
        <motion.div className="heritage__band" initial={{ scaleX: 0 }} animate={{ scaleX: 1, transition: { delay: 1.4, duration: 1.4, ease: [0.65, 0, 0.35, 1] } }}>
          <PhulkariBand />
        </motion.div>
        <ul className="events">
          {cfg.events.map((ev, i) => (
            <motion.li className="event" key={`${ev.name}-${i}`} {...rise(1.8 + i * 0.25, 26)}>
              <h3 className="event__name">{ev.name}</h3>
              {ev.note && <p className="event__note">{ev.note}</p>}
              <p className={`event__meta ${isPlaceholder(ev.date) ? "is-todo" : ""}`}>
                {ev.date}
                {!isPlaceholder(ev.time) && <> · {ev.time}</>}
              </p>
              <p className={`event__venue ${isPlaceholder(ev.venue) ? "is-todo" : ""}`}>{ev.venue}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}
