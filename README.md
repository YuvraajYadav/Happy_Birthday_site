# Happy Birthday Sister (11 December) — Scroll Storytelling Web App

A front-end-only (`HTML`, `CSS`, `JavaScript`) scroll-storytelling birthday celebration built for **December 11**.

## How to Add Your Real Photos

Right now, the app uses 6 warm demo photos located in `assets/photos/` (`demo-01.jpg` through `demo-06.jpg`).

You can update them in two easy ways:

### Option A: Quick File Replacement (Zero Code Edits)
1. Open the `assets/photos/` folder.
2. Replace `demo-01.jpg` ... `demo-06.jpg` with your own photos using the same filenames (or keep your filenames and update `story-data.js`).

### Option B: Full Personalization (`story-data.js`)
Open `story-data.js` in any text editor and customize:
- `sisterName`, `sisterNickname`, and `fromName`
- `chapters` — the 4 sticky scrollytelling story beats and their photos
- `gallery.items` — the 6 polaroid photos, dates, captions, and behind-the-photo notes
- `elevenThings.reasons` — the 11 personalized appreciation cards for Dec 11
- `letter` — your personal birthday letter and signature
- Tip: Set `isDemo: false` on items once you've swapped in your real photos to hide the subtle `"Demo Photo"` badge.

## How to Run
Simply open `index.html` in any modern web browser, or serve the folder with any static server (for example `npx serve .` or VS Code Live Server).
