# Vibhav Patel — Creative Portfolio

A local-first, award-inspired creative portfolio built with **React**, **Vite**, **JavaScript**, **CSS**, and **GSAP**. Zero backend, zero external APIs, zero cloud dependencies — all fonts, portrait photography, and certificates are bundled locally.

## Features

- **Editorial visual direction** built around Charcoal (`#17191B`), Warm Ivory (`#F1EEE7`), Copper Gold (`#C88745`), and Grey (`#858585`).
- **Locally bundled typography**: `Space Grotesk Variable`, `Instrument Serif`, and `Inter Variable`.
- **GSAP ScrollTrigger choreography**: Hero curtain reveal, staggered typography, subtle parallax depth, scroll-drawn experience spine, alternating light/dark visual rhythm, and full `prefers-reduced-motion` support.
- **Custom desktop cursor** with contextual labels (`VIEW`, `REEL`, `OPEN`) automatically disabled on touch devices.
- **Reusable asset management**: Drop new videos, thumbnails, reels, or graphics into `public/assets/projects/` and register them in `src/data/projects.js`.
- **Multi-aspect-ratio gallery**: Seamlessly supports `16:9`, `4:5`, and `9:16` frames with lazy-loaded video modals.
- **Verified credentials viewer**: Lightbox preview for ZICA Adobe Premiere Pro (Grade A+) and TechnGlobal Graphic Designing Internship certificates.

## Project Structure

```text
├── assets/                   # Original supplied files (preserved untouched)
├── public/
│   └── assets/
│       ├── portrait/         # Optimized WebP/JPG portrait copies
│       ├── certificates/     # Optimized ZICA & TechnGlobal certificates
│       └── projects/         # Drop-in folder for future videos & images
│           ├── videos/
│           ├── thumbnails/
│           ├── graphics/
│           └── reels/
├── src/
│   ├── animations/           # Reusable GSAP helpers & scroll choreography
│   ├── components/           # Navbar, Cursor, Preloader, Icons, Lightbox, etc.
│   ├── data/                 # Portfolio info, skills, experience, certs, projects
│   ├── sections/             # Hero, About, Skills, Works, Featured, Experience, Certs, Contact
│   ├── styles/               # Design tokens, base reset, global editorial styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── vercel.json
```

## Local Development

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (default: `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Adding New Projects (No Rebuild Architecture Changes Needed)

1. Place your media file inside `public/assets/projects/` (e.g., `videos/`, `thumbnails/`, `graphics/`, or `reels/`).
2. Open `src/data/projects.js`.
3. Update an existing placeholder slot or append a new object with `mediaType: 'video'` or `'image'`, your `aspectRatio` (`'16:9'`, `'4:5'`, or `'9:16'`), and the local path starting with `/assets/projects/...`.
4. Save — Vite hot-reloads immediately in development, and `npm run build` bundles everything cleanly for production.

> **Performance tip:** Use compressed `.webp` for images and H.264 `.mp4` (under ~20 MB) for videos. Videos are only loaded when a visitor opens the project modal.

## Deploying to GitHub & Vercel

GitHub profile: https://github.com/eightdimensions24-beep

1. Initialize Git locally (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   ```
2. Create a new repository on GitHub and push:
   ```bash
   git remote add origin https://github.com/eightdimensions24-beep/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. Import the repository on **Vercel**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - `vercel.json` is already pre-configured with immutable caching headers for `/assets/*`.

## Notes

- All original files in `assets/` remain untouched and were never renamed or deleted.
- The Eduonix C Programming certificate is intentionally excluded from the site.
- No phone number, email address, project view counts, or completed client projects have been fabricated.
