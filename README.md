# Herman — Visual Archive & Atelier

Personal website and uncompressed Nikon Z 6 photography archive hosted on GitHub Pages at **https://sauberc45.github.io/**.

## Highlights

- **Zero extra compression:** Every `.JPG` in `photos/` is served completely untouched at its original resolution, with native EXIF orientation preserved (`image-orientation: from-image`).
- **Full-bleed cinematic hero:** Crossfading showcase of featured car photography with live Nikon Z 6 EXIF telemetry.
- **Museum Exhibition & Contact Sheet views:** Filterable gallery (`Car Photography`, `Street`) with asymmetric exhibition layout and uniform contact sheet toggle.
- **1:1 Pixel-Inspection Lightbox:** Click any photograph to view fullscreen, toggle `Inspect 1:1` (or press `Z`) to pan across native-resolution detail, or open the untouched raw JPEG in a new tab.
- **Obsidian Dark / Archival Ivory Light mode:** Dark gallery default with a one-click theme toggle.

## Project Structure

- `index.html` — Page layout, Open Graph preview tags, and SVG monogram favicon
- `styles.css` — Editorial typography, obsidian/ivory themes, asymmetric gallery grid, and cinema lightbox
- `data.js` — **Single config file** for all photos, EXIF specs, interests, Studio Dossier, and contact links
- `app.js` — Hero reel, gallery filtering/views, 1:1 zoom lightbox, spotlight cards, and scroll reveals
- `photos/` — Original uncompressed Nikon Z 6 `.JPG` files

## Adding More Uncompressed Photos Later

1. Copy your original `.JPG` / `.PNG` / `.WEBP` file into `photos/`.
2. Add an entry to the `photos` array in `data.js` (and add new categories to `photoCategories` if desired).
3. Push to GitHub:
   ```powershell
   git add .
   git commit -m "Add new photographs"
   git push
   ```
