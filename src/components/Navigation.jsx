import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Music, VolumeX } from "lucide-react";

/** Minimal floating controls: scene dots, previous/next, pause, replay and music. */
export default function Navigation({ scenes, timeline, music }) {
  const { index, count, paused, progress, prev, next, goTo, replay, togglePause } = timeline;
  return (
    <nav className="controls" aria-label="Invitation controls">
      <div className="controls__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${(index + progress) / (count - 1 || 1)})` }} />
      </div>
      <div className="controls__bar">
        <button type="button" className="ctrl" onClick={prev} disabled={index === 0} aria-label="Previous scene">
          <ChevronLeft size={20} strokeWidth={1.6} />
        </button>
        <ol className="dots">
          {scenes.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                className={`dot ${i === index ? "dot--active" : ""} ${i < index ? "dot--seen" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Scene ${i + 1}: ${s.title}`}
                aria-current={i === index ? "step" : undefined}
              />
            </li>
          ))}
        </ol>
        <button type="button" className="ctrl" onClick={next} disabled={index === count - 1} aria-label="Next scene">
          <ChevronRight size={20} strokeWidth={1.6} />
        </button>
        <span className="controls__sep" aria-hidden="true" />
        <button type="button" className="ctrl" onClick={togglePause} aria-label={paused ? "Resume autoplay" : "Pause autoplay"} aria-pressed={paused}>
          {paused ? <Play size={18} strokeWidth={1.6} /> : <Pause size={18} strokeWidth={1.6} />}
        </button>
        <button type="button" className="ctrl" onClick={replay} aria-label="Replay invitation">
          <RotateCcw size={18} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          className={`ctrl ${music.playing ? "ctrl--on" : ""}`}
          onClick={music.toggle}
          disabled={!music.available}
          aria-label={music.available ? (music.playing ? "Mute music" : "Play music") : "Music not added yet"}
          aria-pressed={music.playing}
          title={music.available ? undefined : "Music not added yet"}
        >
          {music.playing ? <Music size={18} strokeWidth={1.6} /> : <VolumeX size={18} strokeWidth={1.6} />}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Scene {index + 1} of {count}: {scenes[index].title}
      </p>
    </nav>
  );
}
