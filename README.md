# Teck-Zilla | The Summer Series

A lightweight, zero-dependency single-page web application (SPA) showcasing **The Summer Series** instrumental trilogy by Nigerian-born producer, DJ, and writer **Teck-Zilla** (**Str8Buttah Productions**).

Built for warm crate-digging aesthetics and instant static loading, the site pairs custom album artwork with lazy-loaded Bandcamp players, switchable atmospheric themes, and a clean modular vanilla codebase with no build step required.

---

## Featured Releases

| # | Release | Year / Vol. | Format | Tracklist | Bandcamp |
| --- | --- | --- | --- | --- | --- |
| `01` | **Summer Zilla I** | 2018 | 10-Track Instrumental Album | 10 tracks | [Listen on Bandcamp](https://str8buttah.bandcamp.com/album/summer-zilla) |
| `02` | **Pre Summer Tape '89** | 2020 | 4-Track EP (~9 Min) | 4 tracks | [Listen on Bandcamp](https://str8buttah.bandcamp.com/album/pre-summer-tape-89) |
| `03` | **Summer Zilla II** | 2024 | 10-Track Instrumental Album | 10 tracks | [Listen on Bandcamp](https://str8buttah.bandcamp.com/album/summer-zilla-ii) |

### The Soul Trilogy (Companion Series)

| # | Release | Release Date | Format | Tracklist | Bandcamp |
| --- | --- | --- | --- | --- | --- |
| `01` | **Souled Off: A Dedication To Molly Molls** | July 3, 2013 | 11-Track Beat Tape | 11 tracks | [Listen on Bandcamp](https://str8buttah.bandcamp.com/album/souled-off-a-dedication-to-molly-molls) |
| `02` | **Jet Soul Musique** | January 19, 2018 | 5-Track Instrumental EP | 5 tracks | [Listen on Bandcamp](https://str8buttah.bandcamp.com/album/jet-soul-musique) |
| `03` | **Soul Buttah** | April 5, 2018 | 8-Track Beat Tape | 8 tracks | [Listen on Bandcamp](https://str8buttah.bandcamp.com/album/soul-buttah) |

---

## Features

- **Three Vibe Modes (`golden`, `sunset`, `night`):** Switches CSS custom properties across the entire UI (including subtle film-grain opacity and glow shadows) and persists the visitor's preference in `localStorage`.
- **Interactive Project Showcase:**
  - Displays high-res cover artwork first to keep initial page load fast.
  - Lazy-loads the official **Bandcamp EmbeddedPlayer** `<iframe>` only when **Load Bandcamp Player** is clicked.
  - Caches mounted Bandcamp `<iframe>` elements per project so switching tabs does not interrupt playback.
- **Hero Sleeve + Spinning Vinyl Stage:** Syncs the hero album sleeve, `01 / 02 / 03` quick-flip pips, and floating "Selected Tape" badge with the currently selected release, plus **Pause / Resume Spin**, a synthesized Web Audio **Vinyl Crackle** toggle (0 KB audio), and click-to-zoom cover lightbox (`<dialog>`).
- **Crate Digging & Favorites:** Pin favorite tracks across both trilogies (persisted in `localStorage` with one-click **Copy Picks**), or hit **Crate Dig** (`D`) to jump to a random track across all 48 beats.
- **Teck-Zilla Persona Deck & Match The Cards:** Draw a random persona from the 12-card deck (`01_The Sage`–`12_The Variant`) with paired tape links, or play the **Match The Cards** memory mini-game (`<dialog>`) with best-score persistence in `localStorage`.
- **Artist Portraits, Summer Gems & Flip Magazine:** Era portrait switcher synced to Vibe modes (`2025 Shades`, `Shoryuken`, `Pop-Art`, `Snapback`), a **Summer Gems & Studio Notes** carousel, and an interactive 8-page **Meet the Team Flip Magazine** (`<dialog>`) featuring `01.png` front cover, *Summer Zilla II* liner notes, team spreads (Teck-Zilla, Yemoja, XYZ, Ash, Keisha), and `06.png` back cover.
- **Chronological Trilogy Grid & EPK Drawer:** Overview cards with cover artwork that jump directly to any release, paired with a zero-JS `<details>` **EPK & Series Quick Facts** drawer and direct `mailto:` + clipboard booking actions.
- **Deep-Link & Share Support:** Supports `?tape=` / `#id` deep-links, View Transitions on tab switches, and native OS share (`navigator.share`) with clipboard fallback.
- **Accessibility & Shortcuts:** Keyboard `ArrowLeft` / `ArrowRight` navigation on project tabs, single-key shortcuts (`1`–`3`, `V`, `R`, `C`, `D`, `?`), `IntersectionObserver` scroll-spy & badge auto-hide, and `prefers-reduced-motion` support.
- **Direct `file://` & HTTP Compatibility:** Uses deferred classic scripts under a clean `window.SummerSeries` namespace so the site works both when double-clicking `index.html` locally and when served over HTTP/HTTPS.

---

## Tech Stack

- **Markup:** Semantic HTML5 (`index.html`)
- **Styling:** Vanilla modular CSS (`src/styles/tokens.css`, `src/styles/main.css`) with CSS Custom Properties, CSS Grid, Flexbox, and an inline SVG noise filter for film grain (zero CSS framework runtime)
- **Typography:** Google Fonts — `DM Serif Display` (editorial headings), `Inter` (body copy), `Space Mono` (metadata, labels, and controls)
- **Interactivity & State:** Vanilla JavaScript (`ES6+`) organized into data, state store, DOM renderer, and delegated event controller (`src/data/catalog.js`, `src/js/state.js`, `src/js/render.js`, `src/js/app.js`)
- **Audio Embeds:** Official Bandcamp `EmbeddedPlayer` iframes loaded on demand

---

## Folder Arrangement

```text
the-summer-series-webapp/
├── .gitignore
├── index.html                                # Semantic SPA entry point
├── README.md                                 # Project documentation
├── assets/
│   └── images/
│       ├── cards/                            # Optimized 360×600 persona cards & card-back.jpg
│       ├── covers/                           # 900×900 & 480×480 covers for both trilogies
│       ├── portraits/                        # Optimized transparent Teck-Zilla era cutouts
│       ├── team/                             # Optimized 720×720 Meet the Team flip magazine pages
└── src/
    ├── styles/
    │   ├── tokens.css                        # Theme palettes (golden, sunset, night), fonts & CSS reset
    │   └── main.css                          # Layout, components, animations & reduced-motion rules
    ├── data/
    │   └── catalog.js                        # Single source of truth: releases, cards, magazine & gems
    └── js/
        ├── state.js                          # Store for active tape, vibe, portraits, gems & favorites
        ├── audio.js                          # Lazy Web Audio API synthesized vinyl crackle (0 KB)
        ├── cards.js                          # Persona deck draw & Match The Cards memory mini-game
        ├── magazine.js                       # 8-page 3D Meet the Team Flip Magazine (<dialog>)
        ├── render.js                         # View renderers, lightbox, zine card & iframe cache
        └── app.js                            # Delegated events, shortcuts, scroll-spy & cover tilt
```

---

## Getting Started

### Option 1: Open Locally (Zero Setup)
Double-click `index.html` to open it directly in your browser.

### Option 2: Run a Local Static Server
Using Node.js:
```bash
npx serve .
```
Or using Python:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` (or the port printed in your terminal).

---

## Customization

All release data and external links are centralized in `src/data/catalog.js` under `SummerSeries.CATALOG`:

- **Merch, Streaming & Social Links:** Update `links.merchUrl`, `links.streaming`, and `links.socials` (set `live: true` and provide the `url` to turn placeholder chips into active external links).
- **Booking & Licensing Email:** Update `bookingEmail` for the one-click **Copy Email** button.
- **Releases & Tracklists:** Add or edit entries inside `projects` (`sz1`, `pst89`, `sz2`)—the project tabs, showcase view, and trilogy overview cards are all generated automatically from this object.

---

## Deployment & Performance Notes

- **Static Hosting Ready:** Because there is no build step, the repository can be deployed directly to **GitHub Pages**, **Cloudflare Pages**, **Netlify**, or **Vercel** from the root directory.
- **Responsive Cover Assets:** All three covers are optimized to `900×900` (`115–151 KB`) with `480×480` (`39–51 KB`) `srcset` variants, keeping total image assets under ~550 KB across the entire trilogy.
