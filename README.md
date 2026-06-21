# Nyi Sae Min — Portfolio Website

A single-page portfolio site for Nyi Sae Min (Graphic Designer), built with plain HTML, CSS, and JavaScript — no framework or build step required.

## Tech stack
- **HTML5** — page structure (`index.html`)
- **CSS3** — all styling, animations, and responsive layout (`styles.css`)
- **Vanilla JavaScript** — cursor effects, loader, carousels, and the motion video coverflow (`script.js`)
- **Google Fonts** — Bebas Neue + Inter (loaded via CDN link, no install needed)

## Project structure
```
.
├── index.html          # Page markup, links styles.css and script.js
├── styles.css           # All styles
├── script.js            # All interactive behavior
├── assets/
│   ├── images/          # Photos, slide/carousel images, illustrations
│   └── videos/          # Motion reel video clips
└── README.md
```

## Running locally
No build tools needed. Either:
1. Open `index.html` directly in a browser, **or**
2. Serve it locally (recommended, since some browsers restrict local video/asset loading from `file://`):
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```

## Deploying
Because this is static HTML/CSS/JS, it can be hosted for free on:
- **GitHub Pages** — Settings → Pages → set source to the `main` branch / root folder
- Netlify, Vercel, or Cloudflare Pages (drag-and-drop the folder, or connect the repo)

## Notes
- Images/videos were originally embedded as base64 directly in the HTML; they've been extracted into `assets/` and linked normally so the repo stays manageable on GitHub.
