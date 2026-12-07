/*
 * Which artwork each scene uses. `portrait` is shown on phones held upright,
 * `landscape` on desktops/tablets. All paths are inside /public.
 * `focus` is the CSS object-position used when the screen shape differs from the art.
 * `fallback` (optional) is shown only if the main art file is missing.
 */
// BASE_URL is "./" so the site also works when hosted inside a sub-folder.
const BG = `${import.meta.env.BASE_URL}assets/backgrounds/`;
const SP = `${import.meta.env.BASE_URL}assets/sprites/`;

// Stand-ins used only while a scene's own artwork file is missing.
const LAKE_PALACE = {
  portrait: BG + "save-the-date-alt-landscape.webp",
  landscape: BG + "save-the-date-alt-landscape.webp",
  focusPortrait: "82% 50%",
  focusLandscape: "50% 50%",
};

export const sceneAssets = {
  welcome: {
    portrait: BG + "palace-sky-portrait.webp",
    landscape: BG + "palace-courtyard-landscape.webp",
    focusPortrait: "50% 100%",
    focusLandscape: "50% 60%",
    fallback: LAKE_PALACE,
  },
  courtyard: {
    portrait: BG + "palace-entrance-portrait.webp",
    landscape: BG + "palace-courtyard-landscape.webp",
    focusPortrait: "50% 55%",
    focusLandscape: "55% 55%",
    fallback: LAKE_PALACE,
  },
  invitation: {
    portrait: BG + "ivory-arch-portrait.webp",
    landscape: BG + "ivory-arch-landscape.webp",
    focusPortrait: "50% 50%",
    focusLandscape: "50% 50%",
    tone: "ivory",
  },
  heritage: {
    portrait: BG + "heritage-lake-portrait.webp",
    landscape: BG + "heritage-lake-landscape.webp",
    focusPortrait: "30% 50%",
    focusLandscape: "30% 50%",
    fallback: { ...LAKE_PALACE, focusPortrait: "86% 50%" },
  },
  venue: {
    portrait: BG + "mandap-portrait.webp",
    landscape: BG + "mandap-landscape.webp",
    focusPortrait: "50% 50%",
    focusLandscape: "50% 50%",
    fallback: { portrait: BG + "couple-landscape.webp", landscape: BG + "couple-landscape.webp", focusPortrait: "76% 50%", focusLandscape: "60% 50%" },
  },
  couple: {
    portrait: BG + "couple-portrait.webp",
    landscape: BG + "couple-landscape.webp",
    focusPortrait: "40% 50%",
    focusLandscape: "30% 50%",
  },
  saveTheDate: {
    portrait: BG + "palace-sky-portrait.webp",
    landscape: BG + "save-the-date-landscape.webp",
    focusPortrait: "50% 100%",
    focusLandscape: "50% 50%",
    fallback: { portrait: BG + "save-the-date-landscape.webp", landscape: BG + "save-the-date-landscape.webp", focusPortrait: "18% 50%", focusLandscape: "50% 50%" },
  },
  closing: {
    portrait: BG + "closing-emerald-portrait.webp",
    landscape: BG + "closing-emerald-landscape.webp",
    focusPortrait: "50% 50%",
    focusLandscape: "50% 50%",
  },
};

export const sprites = {
  doorLeft: SP + "door-left.webp",
  doorRight: SP + "door-right.webp",
  pillarSandstone: SP + "pillar-sandstone.webp",
  pillarWalnut: SP + "pillar-walnut.webp",
  toran: SP + "toran.webp",
  lantern: SP + "lantern.webp",
  diya: SP + "diya.webp",
  lotus: SP + "lotus.webp",
  floralSpray: SP + "floral-spray.webp",
  jasmine: SP + "jasmine-strand.webp",
  bananaLeaves: SP + "banana-leaves.webp",
  bell: SP + "temple-bell.webp",
};

/** Every image a given orientation needs, in scene order (used by the preloader). */
export function imageListFor(orientation) {
  const bgs = Object.values(sceneAssets).map((s) => s[orientation]);
  return [...new Set([...bgs, ...Object.values(sprites)])];
}
