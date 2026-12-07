import { sprites } from "../config/sceneAssets.js";

/** A brass lantern on a chain that sways gently and glows. */
export default function Lantern({ className = "", delay = 0, chain = 80 }) {
  return (
    <div className={`lantern ${className}`} style={{ animationDelay: `${delay}s`, "--chain": `${chain}px` }} aria-hidden="true">
      <span className="lantern__chain" />
      <span className="lantern__glow" />
      <img src={sprites.lantern} alt="" width="126" height="296" />
    </div>
  );
}
