import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { weddingConfig } from "./src/config/weddingConfig.js";
import { securityHeaders } from "./security-headers.js";

const filled = (v) => v && !/^\s*\[.*\]\s*$/.test(String(v));
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Fills <title>, description and social-preview tags from weddingConfig.js at build time. */
function weddingMeta() {
  return {
    name: "wedding-meta",
    transformIndexHtml(html) {
      const names = filled(weddingConfig.brideName) && filled(weddingConfig.groomName) ? `${weddingConfig.brideName} & ${weddingConfig.groomName}` : "";
      const title = names ? `${names} · Wedding Invitation` : "Wedding Invitation";
      const desc = names
        ? `You are warmly invited to celebrate the wedding of ${names}.`
        : "You are warmly invited to a royal Punjabi wedding celebration.";
      let site = "";
      try {
        const u = new URL(weddingConfig.siteUrl);
        if (u.protocol === "https:") site = u.origin;
      } catch {
        /* siteUrl not set — social previews use relative paths */
      }
      return html
        .replaceAll("%TITLE%", escapeHtml(title))
        .replaceAll("%DESCRIPTION%", escapeHtml(desc))
        .replaceAll("%SITE%", escapeHtml(site));
    },
  };
}

export default defineConfig({
  // Relative paths: works at a domain root (Vercel) and inside a sub-folder (previews).
  base: "./",
  plugins: [react(), weddingMeta()],
  build: { sourcemap: false, assetsInlineLimit: 0, assetsDir: "static" },
  // Same headers as production (vercel.json) so problems show up locally too.
  preview: { headers: securityHeaders },
});
