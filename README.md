<<<<<<< HEAD
# Profile_cricket_version
3D cinematic developer portfolio built with React, Three.js &amp; GSAP. Teal-and-orange film color grading, scroll-driven camera scenes, and interactive 3D skills and projects. By P B Balaji.
=======
# P B Balaji — 3D Cinematic Portfolio

A production-ready 3D cinematic personal portfolio for **P B Balaji** (Software Developer | Frontend | Python), built with React 18, TypeScript, Vite, Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`), GSAP ScrollTrigger, Lenis, Tailwind CSS, and Framer Motion.

## Features

- **Teal-and-Orange Cinematic Grading**: Deep teal/blue-black shadows (`#04141a` – `#0a1f2b`), warm amber highlights (`#ff9f43` / `#ffb36b`), bloom, vignette, subtle film grain, and chromatic aberration.
- **Persistent 3D Scene & Scroll Camera Rig**: Seven scroll-driven camera keyframes moving past volumetric god rays, instanced dust motes, an interactive 3D hero portrait cutout, and an orbital skill constellation.
- **Adaptive Performance & Accessibility**: Automatically reduces postprocessing and particle counts on mobile/low-end hardware, respects `prefers-reduced-motion`, includes an accessible 2D Skills Matrix toggle, keyboard navigation, and semantic HTML.
- **Single-File Content Management**: All text, links, experience, projects, education, and certifications live in `src/data/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

The static production bundle is emitted to `dist/`.

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the project in Vercel (`Framework Preset: Vite`).
3. Build command: `npm run build` · Output directory: `dist`.

### Netlify
1. Connect the repository in Netlify.
2. Build command: `npm run build` · Publish directory: `dist`.

### GitHub Pages
1. Set `base: '/<repo-name>/'` in `vite.config.ts` if deploying to a project subpath.
2. Run `npm run build` and publish `dist/` via GitHub Actions or `gh-pages`.
>>>>>>> 882bd5b (Initial commit)
