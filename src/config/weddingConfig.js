/*
 * ============================================================
 *  WEDDING DETAILS — edit this file only.
 * ============================================================
 *  • Replace every value in [square brackets] with the real detail.
 *    Anything still in [brackets] is treated as "not filled in yet":
 *    the site shows a small "Preview" ribbon and hides buttons
 *    (calendar, countdown) that would otherwise show wrong data.
 *  • Keep the quotes "..." around every value.
 *  • Dates use the format YYYY-MM-DD, e.g. "2027-02-14".
 *  • Times can be written like "11:00 AM" or "18:30".
 *  • Links must start with https:// (or be left empty "").
 * ============================================================
 */

export const weddingConfig = {
  brideName: "[Bride Name]",
  groomName: "[Groom Name]",

  // Main ceremony — used by the countdown, calendar buttons and Scene 5.
  weddingDate: "[YYYY-MM-DD]",
  weddingTime: "[Wedding Time]",
  // Time zone of the venue. India = "+05:30". UK winter = "+00:00", UK summer = "+01:00".
  timeZoneOffset: "+05:30",
  // How long the ceremony lasts (hours) — used for calendar entries.
  durationHours: 4,

  venue: "[Venue Name]",
  address: "[Complete Address]",
  city: "[City]",
  // Paste a Google Maps link, e.g. "https://maps.app.goo.gl/xxxx". Leave "" to hide the button.
  mapLink: "",

  // "anandKaraj" for a Sikh Anand Karaj, or "general" for any other Punjabi wedding ceremony.
  ceremonyType: "anandKaraj",

  invitationMessage: "[Invitation Message]",
  coupleMessage: "[A few words from the couple]",
  closingMessage: "[Closing Message]",

  // Optional: the web address where this invitation is published, e.g. "https://our-wedding.vercel.app".
  // Used for the WhatsApp share text and social previews. Leave "" to use the current page address.
  siteUrl: "",

  // Optional RSVP link (Google Form, etc.). Leave "" to hide the RSVP button.
  rsvpLink: "",

  // Music: put an MP3 in public/assets/audio/ and write its path here,
  // e.g. "/assets/audio/wedding-instrumental.mp3". Leave "" for no music.
  // Music never plays until the guest taps the music button.
  music: "",

  events: [
    {
      name: "Mehendi",
      date: "[Date]",
      time: "[Time]",
      venue: "[Venue]",
      note: "Henna, laughter and folk songs",
    },
    {
      name: "Sangeet",
      date: "[Date]",
      time: "[Time]",
      venue: "[Venue]",
      note: "An evening of giddha, bhangra and music",
    },
    {
      name: "Wedding",
      date: "[Date]",
      time: "[Time]",
      venue: "[Venue]",
      note: "The sacred ceremony",
    },
    {
      name: "Reception",
      date: "[Date]",
      time: "[Time]",
      venue: "[Venue]",
      note: "Dinner, dancing and celebration",
    },
  ],
};
