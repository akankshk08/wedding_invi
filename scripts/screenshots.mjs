// Captures every scene on mobile and desktop.
// Usage: npm run build && npm run preview (in another terminal), then: npm run screenshots
// Options (env): BASE_URL (default http://localhost:4173), SCALE (default 1), OUT (default screenshots)
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";

// Uses a globally installed Playwright if the project has none (npm i -D playwright to add one).
const { chromium } = createRequire(import.meta.url)("playwright");

const BASE = process.env.BASE_URL || "http://localhost:4173";
const SCALE = Number(process.env.SCALE || 1);
const OUT = process.env.OUT || "screenshots";
const VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844, mobile: true },
  { name: "mobile-375x812", width: 375, height: 812, mobile: true },
  { name: "desktop-1440x900", width: 1440, height: 900, mobile: false },
];
const SCENES = ["welcome", "courtyard", "invitation", "heritage", "venue", "couple", "save-the-date", "closing"];
// Time to let each scene's entrance animation finish before capturing (ms).
const SETTLE = [3600, 2900, 5600, 4200, 4200, 3800, 3400, 3400];

const problems = [];
const browser = await chromium.launch();
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: SCALE,
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
  });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && problems.push(`[${vp.name}] console: ${m.text()}`));
  page.on("pageerror", (e) => problems.push(`[${vp.name}] page error: ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && problems.push(`[${vp.name}] HTTP ${r.status()} ${new URL(r.url()).pathname}`));
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForSelector(".scene--welcome", { timeout: 20000 });
  const dir = `${OUT}/${vp.name}`;
  mkdirSync(dir, { recursive: true });

  for (let i = 0; i < SCENES.length; i++) {
    if (i === 1) await page.click(".open-btn");
    else if (i > 1) await page.keyboard.press("ArrowRight");
    if (i === 1) await page.keyboard.press("Space"); // pause autoplay so captures are deterministic
    await page.waitForTimeout(SETTLE[i]);
    const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (overflowX) problems.push(`[${vp.name}] horizontal overflow on ${SCENES[i]}`);
    await page.screenshot({ path: `${dir}/${String(i + 1).padStart(2, "0")}-${SCENES[i]}.jpg`, type: "jpeg", quality: 85 });
  }
  await ctx.close();
}
await browser.close();
console.log(problems.length ? problems.join("\n") : "No console errors, failed requests or horizontal overflow.");
