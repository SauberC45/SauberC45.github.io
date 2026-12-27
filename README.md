# Herman — Automotive & Street Photography, Hong Kong

Personal website and Nikon Z 6 photography archive hosted on GitHub Pages at **https://sauberc45.github.io/**.

## Architecture & Highlights

- **Fast responsive browsing + original JPEGs on demand:** Responsive AVIF & WebP derivatives (`640 / 1280 / 1920 / 2560 px`) keep the first viewport well under **500 KB**, while straight-out-of-camera Nikon Z 6 JPEGs (no extra re-compression; private serial numbers & MakerNote scrubbed losslessly) remain one click away behind **Inspect 1:1** and **Open Original ↗**.
- **Progressive enhancement:** All essential hero copy, gallery plates, interests (`<details>`), Studio Dossier, and contact links live directly in `index.html` so the site works cleanly without JavaScript and is fully indexable.
- **Accessible native `<dialog>` lightbox:** Focus trapping, inert background, Escape handling, focus restoration, and true 1:1 native-pixel zoom inside a scrollable container (mouse drag, trackpad, touch, and keyboard panning).
- **Self-hosted subsetted WOFF2 fonts:** Zero third-party Google Fonts requests — faster LCP, better privacy, and reliable loading globally.
- **High-contrast Obsidian & Ivory themes:** Respects `prefers-color-scheme`, persists user selection safely, and meets WCAG AA/AAA contrast and 44 px touch targets.

## Project Structure

- `index.html` — Static progressive-enhancement markup, Open Graph/Twitter meta tags, JSON-LD (`Person` + `ImageGallery`), and native `<dialog>` lightbox
- `styles.css` — Self-hosted `@font-face` rules, dark/light tokens, scalable rule-based exhibition & contact-sheet grids
- `data.js` — Structured metadata catalogue for photos, camera specs, and contact links
- `app.js` — Theme sync, accessible hero slideshow (with pause control), in-place filtering, and true 1:1 scrollable lightbox
- `photos/` — Original Nikon Z 6 `.JPG` files (privacy-scrubbed losslessly) + `photos/variants/` AVIF/WebP derivatives
- `fonts/` — Self-hosted subsetted Latin WOFF2 files
- `og/` — Dedicated 1200×630 Open Graph cover (`cover.jpg`) and touch/manifest icons
- `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest` — Discoverability and fallback assets
- `scripts/verify.mjs` — Automated check for EXIF privacy, responsive variants, first-viewport byte budget, and placeholder hygiene

## Adding New Photos & Verifying

1. Place your new `.JPG` in `photos/` (strip camera/lens serial numbers and GPS metadata before publishing) and generate responsive AVIF/WebP sizes into `photos/variants/`.
2. Add the photo entry to `data.js` and its `<article class="plate-card">` block to `index.html`.
3. Run the verification script:
   ```powershell
   node scripts/verify.mjs
   ```
4. Push to GitHub:
   ```powershell
   git add -A
   git commit -m "Add new photographs"
   git push
   ```
