# Minelli & Sachintha — Wedding Invitation

A premium, mobile-first wedding invitation site built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. Designed in an elegant royal blue, ivory, and muted gold palette with a Sri Lankan luxury feel.

## ✨ Features

- 💌 Animated wedding envelope intro (tap-to-open) with a replay button on the main page
- 🌸 Floral SVG corner decorations and gold ornamental dividers
- 👰🤵 Hero invitation card with monogram, names, date, and venue
- 👨‍👩‍👧 Parents / family blessing section (both sides)
- 📅 Mini May 2026 calendar with the wedding date highlighted in gold + royal blue
- ⏳ Live countdown to `2026-05-18 10:45 AM Asia/Colombo`, switches to a celebration message on the day
- 📍 Venue card with embedded Google Map, "Open in Google Maps" & "Get Directions" buttons
- 📞 RSVP cards with tappable phone + WhatsApp buttons (Sri Lanka format)
- 💍 Romantic closing line in script font

## 🚀 Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## ☁️ Deploy to Vercel

1. Push the project to a new GitHub repo.
2. Visit <https://vercel.com/new>, import the repo, and click **Deploy**. No environment variables are needed.
3. Share the resulting `*.vercel.app` URL with your guests.

## ✏️ Editing wedding details

All names, dates, phone numbers, and venue info live in **one file**:

```
lib/weddingData.js
```

Edit values there and the entire site updates. Inline comments mark each section.

## 🎨 Design tokens

Tailwind theme colors live in `tailwind.config.js`:

- `royal.*` — deep teal-blue / royal blue
- `gold.*` — muted luxury gold
- `ivory.*` — soft warm white

Typography:
- `font-serif` → Cormorant Garamond (names, headings)
- `font-sans` → Inter (details)
- `font-script` → Great Vibes (footer closing line)

## 📁 Project structure

```
app/
  layout.js        Root layout + Google Fonts
  page.js          Composes envelope intro + all sections
  globals.css      Background, gold shimmer, card styles
components/
  Envelope.js      Animated envelope (CSS + Framer Motion)
  Hero.js          Monogram + couple + date + venue
  Parents.js       Both families
  CalendarCard.js  May 2026 mini calendar
  Countdown.js     Live countdown
  Venue.js         Map embed + buttons
  RSVP.js          Phone + WhatsApp
  Footer.js        Closing line
  FloralCorner.js  SVG floral decoration
  Divider.js       Ornamental gold divider
lib/
  weddingData.js   ★ ALL wedding details to edit
```

## 🔧 Notes

- The Google Map uses the public `?q=…&output=embed` URL, which needs no API key. Update `venue.embedQuery` in `lib/weddingData.js` if you want a different query string.
- The countdown uses the ISO target `2026-05-18T10:45:00+05:30` (Asia/Colombo, UTC+05:30) so it's consistent regardless of the viewer's local timezone.
- All decorations are SVG/CSS — no paid or watermarked assets.

With love, Minelli & Sachintha 💙
