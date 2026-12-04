# KNIGHT

A next-generation social platform UI. Plain HTML, CSS and JavaScript, no build step.

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`.

## Publish on GitHub Pages
1. Create a repository and upload everything in this folder (keep `index.html` at the top level).
2. Repository **Settings > Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Your site appears at `https://<your-username>.github.io/<repo-name>/`.

## Structure
- `index.html` page shell
- `css/style.css` design tokens and all styles
- `js/app.js` data, views, router and interactions
- `assets/` logo, icon, monogram and favicon (SVG)

All in-app imagery is generated in code, so there are no photo files to host. Fonts load from Google Fonts.
