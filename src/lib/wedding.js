import { weddingConfig as cfg } from "../config/weddingConfig.js";

/** A value is "not filled in" if it is empty or still wrapped in [square brackets]. */
export function isPlaceholder(value) {
  if (value === undefined || value === null) return true;
  const v = String(value).trim();
  return v === "" || /^\[.*\]$/.test(v);
}

export function hasPlaceholders() {
  const keys = ["brideName", "groomName", "weddingDate", "weddingTime", "venue", "address"];
  return keys.some((k) => isPlaceholder(cfg[k]));
}

/** Only allow http(s) links from the config — blocks javascript: and other schemes. */
export function safeUrl(url) {
  if (isPlaceholder(url)) return "";
  try {
    const u = new URL(String(url).trim());
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : "";
  } catch {
    return "";
  }
}

/** Music must be a file inside this site, e.g. /assets/audio/song.mp3 (the CSP blocks other sites). */
export function safeMediaUrl(url) {
  if (isPlaceholder(url)) return "";
  const v = String(url).trim();
  return /^\/(?!\/)[\w\-./%]+$/.test(v) ? v : "";
}

function parseTime(t) {
  if (isPlaceholder(t)) return null;
  const m = String(t).trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!m) return null;
  let h = Number(m[1]);
  const min = Number(m[2] || 0);
  const ap = m[3]?.toLowerCase();
  if (ap === "pm" && h < 12) h += 12;
  if (ap === "am" && h === 12) h = 0;
  if (h > 23 || min > 59) return null;
  return { h, min };
}

function parseOffset(o) {
  return /^[+-]\d{2}:\d{2}$/.test(o || "") ? o : "+00:00";
}

/** The ceremony start as a real Date, or null if the date isn't filled in correctly. */
export function getWeddingStart() {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cfg.weddingDate || "")) return null;
  const time = parseTime(cfg.weddingTime) || { h: 0, min: 0 };
  const pad = (n) => String(n).padStart(2, "0");
  const iso = `${cfg.weddingDate}T${pad(time.h)}:${pad(time.min)}:00${parseOffset(cfg.timeZoneOffset)}`;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function hasRealTime() {
  return parseTime(cfg.weddingTime) !== null;
}

/** "Sunday, 14 February 2027" in the venue's calendar day (not the guest's). */
export function formatWeddingDate(style = "long") {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cfg.weddingDate || "")) return cfg.weddingDate;
  const [y, m, d] = cfg.weddingDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  const opts =
    style === "short"
      ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
      : { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat("en-GB", opts).format(date);
}

export function coupleNames() {
  return `${cfg.brideName} & ${cfg.groomName}`;
}

export function pageUrl() {
  const site = safeUrl(cfg.siteUrl);
  if (site) return site;
  return typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
}

export function whatsappShareUrl() {
  const parts = [`You are invited to the wedding of ${coupleNames()}`];
  if (!isPlaceholder(cfg.weddingDate)) parts.push(formatWeddingDate("short"));
  const text = `${parts.join(" · ")}\n${pageUrl()}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

function utcStamp(d) {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function eventWindow() {
  const start = getWeddingStart();
  if (!start || !hasRealTime()) return null;
  const hours = Number(cfg.durationHours) > 0 ? Number(cfg.durationHours) : 4;
  return { start, end: new Date(start.getTime() + hours * 3600 * 1000) };
}

function locationText() {
  return [cfg.venue, cfg.address, cfg.city].filter((v) => !isPlaceholder(v)).join(", ");
}

export function calendarAvailable() {
  return eventWindow() !== null;
}

export function googleCalendarUrl() {
  const w = eventWindow();
  if (!w) return "";
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Wedding of ${coupleNames()}`,
    dates: `${utcStamp(w.start)}/${utcStamp(w.end)}`,
    details: `We look forward to celebrating with you.\n${pageUrl()}`,
    location: locationText(),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function icsEscape(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

export function buildIcs() {
  const w = eventWindow();
  if (!w) return "";
  const uid = `${utcStamp(w.start)}-${Math.random().toString(36).slice(2)}@wedding-invitation`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(w.start)}`,
    `DTEND:${utcStamp(w.end)}`,
    `SUMMARY:${icsEscape(`Wedding of ${coupleNames()}`)}`,
    `LOCATION:${icsEscape(locationText())}`,
    `DESCRIPTION:${icsEscape(`We look forward to celebrating with you. ${pageUrl()}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Wedding tomorrow",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs() {
  const ics = buildIcs();
  if (!ics) return;
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "wedding-invitation.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
