# West Clovis Monsters 2027 app

The Monsters Youth Football & Cheer 2027 season app: an installable web app (PWA) hosted on GitHub Pages.

**Live site:** https://westclovismonsters.github.io/monsters-2027/

## Status

Parent view first. It currently uses made-up names, prices and dates for review. Coach and board views come next.

Embedded sites (opened inside the app):
- Volunteer & snack sign-ups: https://westclovismonsters.github.io/signups-2026
- Combine: https://monsters-combine-2026.vercel.app

## Install on a phone

- **iPhone (Safari):** Share → Add to Home Screen
- **Android (Chrome):** menu → Install app / Add to Home screen

## Files

| Path | What it is |
|---|---|
| `index.html` | App page |
| `css/app.css` | Styles (black, grey, maroon `#9B0008`, gold `#FBA504`) |
| `js/app.js` | Sections, data and interactions |
| `manifest.webmanifest`, `icons/` | Home-screen app name and icons |
| `sw.js` | Offline cache. Bump `VERSION` when files change. |

Everything is plain static files with no build step, so the same folder can later be wrapped with Capacitor for the App Store and Google Play (`webDir: "."`).
