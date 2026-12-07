import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import Welcome from "../scenes/Welcome.jsx";
import Courtyard from "../scenes/Courtyard.jsx";
import Invitation from "../scenes/Invitation.jsx";
import Heritage from "../scenes/Heritage.jsx";
import Venue from "../scenes/Venue.jsx";
import Couple from "../scenes/Couple.jsx";
import SaveTheDate from "../scenes/SaveTheDate.jsx";
import Closing from "../scenes/Closing.jsx";
import Navigation from "./Navigation.jsx";
import { useTimeline } from "../hooks/useTimeline.js";
import { useMusic } from "./MusicControl.jsx";

/* Scene order and how long each one stays before moving on (ms). null = waits for the guest. */
export const SCENES = [
  { id: "welcome", title: "Welcome", duration: null },
  { id: "courtyard", title: "Palace entrance", duration: 8500 },
  { id: "invitation", title: "Invitation", duration: 12000 },
  { id: "heritage", title: "Celebrations", duration: 15000 },
  { id: "venue", title: "Wedding ceremony", duration: 15000 },
  { id: "couple", title: "The couple", duration: 10000 },
  { id: "save", title: "Save the date", duration: 15000 },
  { id: "closing", title: "With love", duration: null },
];
const DURATIONS = SCENES.map((s) => s.duration);

const isTyping = (el) => el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

export default function SceneController() {
  const timeline = useTimeline(DURATIONS, { started: true });
  const music = useMusic();
  const { index, round, next, prev, togglePause, replay } = timeline;
  const touch = useRef(null);

  // Keyboard: ← → scenes, Space pause/resume, M music.
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || isTyping(e.target)) return;
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "m" || e.key === "M") music.toggle();
      else if (e.key === " " || e.code === "Space") {
        // Let Space activate a focused button normally.
        if (e.target instanceof HTMLElement && e.target.closest("button, a")) return;
        e.preventDefault();
        togglePause();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, togglePause, music]);

  // Horizontal swipe on phones.
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
  };

  const scene = SCENES[index].id;
  return (
    <>
      <main className="stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <AnimatePresence initial={false}>
          {scene === "welcome" && <Welcome key={`welcome-${round}`} onOpen={next} />}
          {scene === "courtyard" && <Courtyard key={`courtyard-${round}`} />}
          {scene === "invitation" && <Invitation key="invitation" />}
          {scene === "heritage" && <Heritage key="heritage" />}
          {scene === "venue" && <Venue key="venue" />}
          {scene === "couple" && <Couple key="couple" />}
          {scene === "save" && <SaveTheDate key="save" />}
          {scene === "closing" && <Closing key="closing" onReplay={replay} />}
        </AnimatePresence>
      </main>
      {index > 0 && <Navigation scenes={SCENES} timeline={timeline} music={music} />}
      {music.error && <p className="toast" role="status">{music.error}</p>}
    </>
  );
}
