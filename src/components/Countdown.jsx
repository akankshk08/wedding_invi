import { useEffect, useState } from "react";
import { getWeddingStart } from "../lib/wedding.js";

function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    Days: Math.floor(s / 86400),
    Hours: Math.floor((s % 86400) / 3600),
    Minutes: Math.floor((s % 3600) / 60),
    Seconds: s % 60,
  };
}

/** Live countdown to the date/time set in weddingConfig.js. */
export default function Countdown() {
  const target = getWeddingStart();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!target) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!target) {
    return <p className="countdown__note">The countdown begins once the wedding date is set.</p>;
  }

  const diff = target.getTime() - now;
  if (diff <= 0) {
    return <p className="countdown__note countdown__note--live">The celebration has begun — thank you for being part of our story.</p>;
  }

  const p = parts(diff);
  return (
    <div className="countdown" role="timer" aria-label={`${p.Days} days, ${p.Hours} hours, ${p.Minutes} minutes to go`}>
      {Object.entries(p).map(([label, value]) => (
        <div className="countdown__cell" key={label}>
          <span className="countdown__value" aria-hidden="true">
            {String(value).padStart(2, "0")}
          </span>
          <span className="countdown__label" aria-hidden="true">{label}</span>
        </div>
      ))}
    </div>
  );
}
