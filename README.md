# Personal Website

A clean editorial personal website with a filterable photo gallery (with lightbox), an interests showcase, an About & "Currently" section, and light/dark mode — built with plain HTML, CSS, and JavaScript so it works with zero build steps.

## Project Structure

- `index.html` — Page layout and structure
- `styles.css` — Clean editorial styling + light/dark mode themes
- `data.js` — **Edit this file** to customize your name, bio, interests, links, and photos
- `app.js` — Interactive gallery filtering, grid/asymmetric toggle, lightbox, and theme switch
- `photos/` — Folder where you drop your own photographs (currently holds sample placeholder SVGs)

---

## How to Preview Locally

Double-click `index.html` to open it in your browser, or run a quick local server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## How to Edit Your Website Later

Almost everything lives in **`data.js`**:

1. **Change your name, bio, "Currently" card, and links:** Open `data.js` and edit the `brand`, `hero`, `about`, and `contact` sections.
2. **Add your own photos:**
   - Copy your `.jpg`, `.png`, or `.webp` images into the `photos/` folder.
   - Add or update an entry in the `photos` array inside `data.js` (e.g., `src: "photos/my-trip.jpg"`).
   - Pick one of your categories: `"Travel"`, `"Street"`, `"Everyday / Lifestyle"`, or `"Portraits"` (or add new categories to `photoCategories`).
3. **Update your interests:** Edit or add cards inside the `interests` array in `data.js`.

---

## How to Upload to GitHub & Publish Free with GitHub Pages

1. **Create a new repository** on [github.com/new](https://github.com/new) (for example, `personal-website` or `<your-username>.github.io`). Leave it empty (don't initialize with a README).
2. Open PowerShell in this folder and run:

   ```powershell
   git init
   git add .
   git commit -m "Initial personal website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. **Turn on GitHub Pages:**
   - Open your repository on GitHub and click **Settings → Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
   - In 1–2 minutes, GitHub will show your live website URL at the top of the Pages settings.

Whenever you edit `data.js` or add new photos later, just push the update:

```powershell
git add .
git commit -m "Add new photos"
git push
```
