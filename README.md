# TravelHues landing page

Marketing site for TravelHues: AI and travel expertise on the same plan. Co-create the trip with a companion and with travel content creators, then keep the itinerary, tickets, visa and forex together.

Built with [Astro](https://astro.build) and Tailwind CSS. The page is static, with one small script for the placeholder waitlist and the mobile menu.

## Develop

Requires Node.js 22.23.4 or newer (Astro 7).

```bash
npm install
npm run dev
```

The dev server prints a local URL, usually `http://localhost:4321`.

```bash
npm run build    # writes the static site to dist/
npm run preview  # serves dist/
```

## Deploy on Vercel

1. Import this repository. Vercel detects Astro.
2. Build command: `npm run build`. Output directory: `dist`.
3. Use Node.js 22. The `engines` field asks for 22.23.4 or newer.
4. Set `PUBLIC_SITE_URL` to this site’s origin, including `https` and with no trailing slash. Canonical and Open Graph URLs use it. If it is unset on Vercel, the production hostname is used. Anywhere else, the fallback is `https://travelhues.vercel.app`, which is the existing web app, not necessarily this landing page.

No server adapter is required. The waitlist does not call an API.

## Brand

Colours come from the TravelHues mobile app (`dhanushwrks/travelhues-mapp`, `lib/core/theme.dart`), which mirrors the web app. Logo and icon files in `public/brand/` and the favicon are copied from that app.

| Token | Hex | Use |
| --- | --- | --- |
| Mist | `#D5E3E6` | Page background |
| Ink | `#12232A` | Text, phone frames, footer |
| Card | `#F4F7F6` | Cards and panels |
| Muted | `#4A6168` | Secondary text |
| Line | `#C5D4D8` | Borders |
| Brand | `#E12E2F` | Mark, buttons, accents |
| Brand deep | `#C92A2B` | Button hover |
| Tide | `#A9D3DC` | Creator and explore washes |
| Sand | `#F3D9A6` | Washes |
| Sage | `#BFE0C3` | Washes |
| Lilac | `#D3CBF0` | Companion chip |
| Blush | `#F6C3BC` | Placeholder chips |
| Sea | `#1F6F80` | Secondary accent |
| Amber | `#B7791F` | Itinerary accent |
| Violet | `#5B49B5` | Companion accent |

## Fonts

[envsage.com](https://envsage.com) self-hosts these families from Fontsource, under the SIL Open Font License. This site uses the same families, also from Fontsource, as variable fonts limited to the Latin subset:

- **Bricolage Grotesque** for headings
- **Geist** for body text
- **Geist Mono** for labels

No substitute was needed. In CSS the family names are `BricolageGrotesque`, `Geist` and `GeistMono` so the production minifier cannot drop the quotes a multi-word name requires.

## Motion

Illustrations are inline SVG in mist (`#D5E3E6`), ink (`#12232A`) and red (`#E12E2F`): a hero route with a globe, dotted flight path, plane, pins, ticket and passport; an icon on each pillar; wave lines between sections; and small cloud, compass and suitcase motifs.

GSAP, ScrollTrigger and MotionPathPlugin load only in the homepage client script. The headline staggers in, the route draws and the plane follows it, sections and cards reveal on scroll, the how-it-works steps and their line follow the scroll, motifs parallax, and the desk count runs from zero to four. Motion uses transform and opacity. `prefers-reduced-motion: reduce` skips the animations and leaves everything in place.

## Placeholders

These are marked on the page and are not wired up:

- The waitlist form does not send or store email.
- App Store and Google Play controls are not store links.
- Creator cards, the trip desk and the three phones are illustrations, not live data or screenshots.
- The quote cards are sample lines, not reviews.
- Social links in the footer are not connected.

The “Open the web app” links go to the live app at https://travelhues.vercel.app.

The real-time companion is a product pillar. In the current mobile app the trip assistant is still marked coming soon, and the page says so.
