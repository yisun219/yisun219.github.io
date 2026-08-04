# Yi Sun — Academic Website

Personal academic website for **Yi Sun (孙燚)**, hosted at <https://yisun219.github.io/>.

The site is intentionally built with plain HTML, CSS, and JavaScript. It has no package manager, build step, or external theme dependency.

## Structure

- `index.html` — homepage and primary content
- `styles.css` — shared design system and responsive styles
- `script.js` — theme switcher, mobile navigation, and scroll reveals
- `publications/index.html` — publication archive and BibTeX
- `awards/index.html` — complete honors and awards list
- `papers/` — publication preview images
- `logos/` — institutional marks

## Updating the site

Edit the relevant HTML file, preview the repository with a local static server, then commit and push to `main`. GitHub Pages serves the files directly, so no compilation is required.

For example:

```sh
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.
