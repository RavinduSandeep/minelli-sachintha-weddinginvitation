// =====================================================================
// 💍 WEDDING DETAILS — edit everything here.
// All names, dates, phone numbers, and venue info live in this one file.
// =====================================================================

export const weddingData = {
  // ---- Couple ----
  couple: {
    brideFirstName: "Minelli",
    groomFirstName: "Sachintha",
    monogram: "M & S",
    fullTitle: "Minelli & Sachintha",
    subtitle: "We are getting married",
  },

  // ---- Invitation wording ----
  invitation: {
    // Main wording shown in the hero invitation card.
    main:
      "Together with their parents, Minelli and Sachintha warmly request the honor of your presence as they joyfully join their hearts and lives together in marriage.",
    blessing:
      "Together with their loving parents, they request the pleasure of your presence.",
  },

  // ---- Families ----
  families: {
    bride: {
      label: "Bride's Parents",
      parents: ["Mr. P.P.G. Michael", "Mrs. D. Chitra Perera"],
    },
    groom: {
      label: "Groom's Parents",
      parents: [
        "Mr. M.M. Priyankara Lashal Kumara",
        "Mrs. M.M. Thamara Ariyabandu",
      ],
    },
  },

  // ---- Date & Time ----
  // ✏️ To change the date: update `year`, `month` (0-indexed), `day`,
  // `dayName`, and the `targetISO` field below. They must all agree.
  event: {
    dayName: "Thursday",
    dateLabel: "16 July",
    fullDateLabel: "Thursday, 16 July",
    timeLabel: "9:00 AM to 3:00 PM",
    poruwaLabel: "Poruwa Ceremony at 9:15 AM",
    ceremony: "Ceremony",
    timeShort: "9:00 AM",
    timeRange: "9:00 AM – 3:00 PM",
    // Live countdown target — Asia/Colombo (UTC+05:30), countdown starts at 9:00 AM.
    targetISO: "2026-07-16T09:00:00+05:30",
    // Mini-calendar values (must match targetISO above).
    year: 2026,
    month: 6, // 0-indexed → 6 = July
    day: 16,
  },

  // ---- Venue ----
  venue: {
    name: "Summerfields Reception Hall",
    city: "Kottawa",
    addressLines: ["Summerfields Reception Hall", "Kottawa"],
    mapsUrl: "https://maps.app.goo.gl/1DU6GddcyRLfs2ub9",
    // Search query used by the embedded Google Map (no API key required).
    embedQuery: "Summerfields Reception Hall Kottawa",
  },

  // ---- RSVP ----
  // `phone` is the display value (with spaces for readability).
  // `tel` / `whatsapp` are the dial-friendly versions (no spaces, no plus).
  rsvp: {
    note: "R.S.V.P. — Regret Only",
    contacts: [
      {
        name: "Sachintha",
        side: "Groom's side",
        phone: "+94 71 711 5974",
        tel: "+94717115974",
        whatsapp: "94717115974",
      },
      {
        name: "Minelli",
        side: "Bride's side",
        phone: "+94 76 865 5391",
        tel: "+94768655391",
        whatsapp: "94768655391",
      },
    ],
  },

  // ---- Footer ----
  footer: {
    closing: "With love, Minelli & Sachintha",
  },

  // ---- Background music ----
  // Two ways to set the song — `youtubeId` takes priority when present.
  //
  // 🎬 Option A: YouTube (current setup)
  //    Just paste the video ID (the part after `?v=` in the URL).
  //    Current: https://www.youtube.com/watch?v=syFZfO_wfMQ
  //    Note: YouTube may show a brief ad and loop has a small gap.
  //
  // 🎵 Option B: Local file (perfectly seamless, no ads)
  //    Set `youtubeId: null` and drop your audio at:
  //        public/music/wedding-music.mp3
  music: {
    youtubeId: "syFZfO_wfMQ",
    src: "/music/wedding-music.mp3",
    label: "Background music",
    autoplay: true, // attempts to autoplay after the envelope opens
    volume: 35,     // 0–100
  },
};
