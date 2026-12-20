# Winter Overlook — OOC.ai Story Worldview Site

Static, zero-build companion worldview website built for **GitHub Pages**.

## Project Structure

- `index.html` — Main layout (Hero, Worldview Tabs, Character Dossiers, Locations, Soundtrack Player)
- `css/style.css` — Winter editorial styling matched to the artwork palette
- `js/story-data.js` — **Single file to edit** all lore, character bios, locations, OOC.ai URL, and soundtrack tracks
- `js/app.js` — Interactive tabs, character switcher, lightbox, ambient snowfall, and audio player
- `assets/images/` — Includes `hero-animated.webp` (seamless wind & snow loop) and `hero-still.jpg`
- `assets/audio/` — Drop your Suno / ACE-Step `.mp3` tracks here (default theme path: `assets/audio/theme.mp3`)

## Adding Your Music

1. Export your track as `.mp3` (e.g., from ACE-Step or Suno).
2. Save it to `assets/audio/theme.mp3` (or add more entries under `soundtrack` in `js/story-data.js`).
3. Commit and push to `main`.

## Publishing on GitHub Pages (Free)

1. Create an empty **Public** repository on GitHub (`https://github.com/new`).
2. Connect and push this repo to `origin/main`.
3. In your GitHub repo, open **Settings → Pages → Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)` → **Save**
4. Your live site will be available at `https://<your-username>.github.io/<repo-name>/`.
