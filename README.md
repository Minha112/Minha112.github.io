# Minha TV — Developer Portfolio

Responsive single-page portfolio built with **React + Vite**, featuring an editorial-craft Light/Dark theme system, interactive fluid cursor effect, pull-the-cord theme switch, data-driven project showcase, and accessible keyboard navigation.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |

## Key Features

- **Light / Dark Theme Toggle**: Persisted in `localStorage` (`minha-portfolio-theme`), respecting `prefers-color-scheme` on first load.
- **Sticky Navigation**: Active section highlighting via `IntersectionObserver` and a keyboard-accessible mobile drawer.
- **Hero Letter Animation**: Character-shuffle reveal for `Minha` with a graceful static fallback when `prefers-reduced-motion: reduce` is enabled.
- **Digital ID About Card**: Profile card with CGPA, CV action and brand-logo email, GitHub and LinkedIn links, beside a summary with stats counted from the data files.
- **Categorised Skills**: Skills from the resume and projects, plus confirmed tools, shown as colour logo cards with category filter pills. Logos in `public/images/tech/` are from Devicon (MIT), plus Claude and Codex from Lobe Icons (MIT).
- **Projects**: Managed in `src/data/projects.js`. Five case studies, each with a feature list and screenshots: Trinity Builders, AUTOSENSE, Neighborhood Assistance, ELLA's Fitness Center and InternTrack. GitHub links appear only where a repository exists, and there are no live demo buttons.
- **Background & Training**: Education, internships and training alongside an original anime developer illustration (`public/images/anime-developer.svg`) (no right-side timeline).
- **Certificates**: A sideways-scrolling row of certificates, most important first, from `src/data/certificates.js`. Each card opens a details panel. "View on ..." appears when the certificate has a public verification link.
- **Validated Contact Form**: Accessible labels, inline validation, and a pre-filled email that opens in the visitor's email app.
- **Fluid Cursor**: Colourful WebGL smoke that follows the mouse (`src/lib/fluid.js`, adapted from Pavel Dobryakov's MIT-licensed WebGL-Fluid-Simulation). Stops drawing when idle, and is off on touch / reduced-motion devices.
- **Pull-the-Cord Theme Switch**: A hanging cord at the top right switches light/dark when dragged, tapped or activated by keyboard. The navbar button still works.

## Publishing

The site is hosted on Vercel at https://minha-tv-smoky.vercel.app. Vercel builds and publishes every push to `main`. A GitHub Pages workflow is also included (`.github/workflows/deploy.yml`).

## Project Structure

```text
minha_portfolio/
├── public/
│   ├── cv/
│   ├── images/
│   │   ├── projects/
│   │   └── certificates/
│   └── favicon.svg
├── src/
│   ├── components/
│   ├── data/
│   ├── sections/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
└── README.md
```
