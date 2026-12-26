# Ghulam Mustafa Malik — Immersive Portfolio

Responsive React portfolio using Vite, Three.js, React Three Fiber, Drei, Framer Motion and Lucide icons.

## Features
- Interactive 3D hero object with pointer-responsive rotation
- Procedural stars, sparkles, orbit rings and animated geometry
- Responsive navigation and mobile layout
- Animated project cards and scroll reveals
- About, skills, projects, education/journey and contact sections
- Your supplied GitHub and LinkedIn links
- SEO metadata and reduced-motion support

## Requirements
Node.js 18+ and npm.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite, usually http://localhost:5173.

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Personalize
Edit `src/App.jsx`:
- Update the `skills`, `projects` and `journey` arrays as your experience grows.
- Project descriptions describe known project work. Update project status and add repository/demo links when ready.
- Add a public email address only when you want it displayed.

## GitHub Pages
Use the Vite static deployment guide: https://vite.dev/guide/static-deploy.html
Upload the project source to a repository, configure GitHub Actions to run `npm ci` and `npm run build`, then publish `dist/`.

No backend or API keys are required. Google Fonts are loaded online.
