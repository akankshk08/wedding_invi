# Punjabi Royal Wedding — Animated Digital Invitation

A cinematic, mobile-first wedding invitation website: palace gates that swing open, an
unfolding ivory-and-gold card, falling petals, velvet curtains, a live countdown, and
one-tap Maps / Calendar / WhatsApp buttons.

It is a **static website** — no database, no login, no secret keys — so it is cheap,
fast and safe to host.

## The 8 scenes

| # | Scene | Artwork (portrait / landscape) |
|---|-------|--------------------------------|
| 1 | Welcome + "Open Invitation" | `palace-sky-portrait` / `palace-courtyard-landscape` |
| 2 | Palace gates open | `palace-entrance-portrait` / `palace-courtyard-landscape` + door, pillar and toran sprites |
| 3 | Invitation card unfolds | `ivory-arch-portrait` / `ivory-arch-landscape` |
| 4 | Traditions & all four events | `heritage-lake-portrait` / `heritage-lake-landscape` |
| 5 | Curtains part — ceremony details, Map, Calendar | `mandap-portrait` / `mandap-landscape` |
| 6 | The couple | `couple-portrait` / `couple-landscape` |
| 7 | Save the Date + live countdown + WhatsApp share | `palace-sky-portrait` / `save-the-date-landscape` |
| 8 | With love and blessings + Replay / RSVP | `closing-emerald-portrait` / `closing-emerald-landscape` |

Phones held upright always get the **portrait** art; laptops and tablets get the **landscape** art.
Which file each scene uses lives in `src/config/sceneAssets.js`. If a file is missing, the scene
shows a stand-in image instead of a broken picture.

## 1. Change names, dates and venues

Open **`src/config/weddingConfig.js`** and replace everything in `[square brackets]`:

```js
brideName: "Simran",
groomName: "Arjun",
weddingDate: "2027-02-14",      // YYYY-MM-DD
weddingTime: "11:00 AM",         // or "18:30"
timeZoneOffset: "+05:30",        // India
venue: "The Leela Palace",
address: "Main Road, ...",
city: "Udaipur",
mapLink: "https://maps.app.goo.gl/...",   // optional
rsvpLink: "https://forms.gle/...",        // optional — shows an RSVP button
siteUrl: "https://your-site.vercel.app",  // optional — used in WhatsApp text & link previews
```

- Anything still in `[brackets]` counts as **not filled in**: the site shows a small green
  "Preview" ribbon at the top and hides the calendar buttons and countdown, so a half-finished
  invitation can't be mistaken for the real one. Once every main detail is filled in, the
  ribbon disappears.
- The four `events` (Mehendi, Sangeet, Wedding, Reception) each have a name, date, time, venue
  and a short note. You can delete or add events; keep the same shape.
- `ceremonyType: "anandKaraj"` titles Scene 4 "Anand Karaj". Use `"general"` for other ceremonies.
  The design deliberately uses no religious symbols as decoration.

## 2. Add music

1. Put your MP3 in `public/assets/audio/`, e.g. `public/assets/audio/wedding-instrumental.mp3`
   (keep it under ~5 MB so it loads quickly on mobile).
2. In `weddingConfig.js` set `music: "/assets/audio/wedding-instrumental.mp3"`.

Music **never autoplays**: guests tap the music button (or press **M**) to start it.
Use only music you have the right to share.

## 3. Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open the address it prints (usually http://localhost:5173).

Production check (same build Vercel makes, with the real security headers):

```bash
npm run build
```

```bash
npm run preview
```

## 4. Publish on Vercel

1. Push this project to GitHub (already done if you are reading this there).
2. Go to [vercel.com](https://vercel.com) → **Add New… → Project** → import the repository.
3. Vercel detects **Vite** automatically (build command `npm run build`, output folder `dist`).
   Click **Deploy**. No environment variables are needed.
4. Copy the address Vercel gives you, paste it into `siteUrl` in `weddingConfig.js`, commit,
   and Vercel redeploys. This makes WhatsApp link previews show the couple image.
5. Optional: **Settings → Domains** to use your own domain.

`vercel.json` already sets security headers (Content-Security-Policy, HSTS, no framing) and caching.

## Controls

| Action | Mouse / touch | Keyboard |
|---|---|---|
| Next / previous scene | Arrow buttons, scene dots, or swipe | → / ← |
| Pause / resume autoplay | Pause button | Space |
| Music on/off | Music button | M |
| Replay | Replay button | — |

Guests who have "reduce motion" turned on get gentle fades instead of zooms, petals and swings.

## Screenshots

`screenshots/` holds captures of every scene at 390×844, 375×812 and 1440×900.
To regenerate after changes, run `npm run build && npm run preview`, then in a second terminal:

```bash
npm run screenshots
```

## Project structure

```
public/assets/backgrounds/   full-screen scene art (portrait + landscape)
public/assets/sprites/       transparent cut-outs: doors, pillars, toran, lantern, diya, lotus…
public/assets/audio/         your music (optional)
public/assets/branding/      social preview image
src/config/weddingConfig.js  ← all wedding details
src/config/sceneAssets.js    which artwork each scene uses
src/scenes/                  the 8 scenes
src/components/              controls, countdown, card, petals, parallax…
src/hooks/                   scene timeline, image preloader, orientation
src/lib/wedding.js           dates, calendar (.ics), WhatsApp and safe-link helpers
src/styles/                  global, animation and responsive styles
```
