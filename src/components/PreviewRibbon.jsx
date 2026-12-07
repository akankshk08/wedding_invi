import { hasPlaceholders } from "../lib/wedding.js";

/** Visible warning so a half-filled invitation is never mistaken for the real one. */
export default function PreviewRibbon() {
  if (!hasPlaceholders()) return null;
  return (
    <div className="preview-ribbon" role="note" title="Edit src/config/weddingConfig.js">
      Preview · wedding details not filled in yet
    </div>
  );
}
