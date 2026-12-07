# Repository Guidance

## Project

- This repository is a personal portfolio built with React 19 and Vite.
- Keep page content and profile details in `src/data/portfolio.json`.
- Keep React presentation and component structure in `src/App.jsx`.
- Keep all application styles in `src/styles.css`; `index.html` should contain document metadata and the React mount point only.
- Keep the blue and navy visual theme and preserve responsive behavior across desktop and mobile layouts.

## Changes

- Follow the existing component and CSS conventions; keep changes focused and avoid adding dependencies for simple UI needs.
- When changing portfolio copy, links, experience, skills, certifications, or education, update the JSON data source rather than hardcoding those values in JSX.
- Preserve semantic HTML, accessible labels, visible keyboard focus, and reduced-motion support.
- Do not edit generated build output in `dist/`.

## Validation

- Install dependencies with `npm ci`.
- Run the production build with `npm run build` before considering a change complete.
- GitHub Pages deploys the Vite `dist/` output from pushes to `main` or a manual workflow run.
