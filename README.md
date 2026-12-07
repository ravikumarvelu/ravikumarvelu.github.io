# Ravi Kumar V Portfolio

Personal portfolio for Ravi Kumar V, a DevOps engineer based in Chennai, India.

## Tech stack

- React 19
- Vite 6
- Vanilla CSS
- Portfolio content stored in `src/data/portfolio.json`

## Local development

```bash
npm ci
npm run dev
```

Open the local URL shown by Vite, typically `http://localhost:5173`.

## Testing

```bash
npm test
npm run test:coverage
npm run test:watch
```

The Vitest suite is in `src/App.test.jsx` and covers the page components and their JSON-driven content. Coverage reports are generated in `coverage/`, including terminal text, JSON summary, and an HTML report.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Content structure

- `src/App.jsx` composes the page sections.
- `src/components/` contains the focused React component files.
- `src/App.test.jsx` contains the Vitest component tests.
- `src/styles.css` contains the application styles and responsive breakpoints.
- `src/data/portfolio.json` contains profile details, links, expertise, experience, certifications, education, and contact copy.
- `index.html` contains document metadata and the React mount point.

Update portfolio details in `src/data/portfolio.json` instead of hardcoding content in JSX.

## Deployment

The repository deploys to GitHub Pages from pushes to `main` or manual workflow runs through `.github/workflows/github-page-deploy.yml`. The workflow installs dependencies with `npm ci`, runs the Vitest suite, builds the Vite site, and publishes `dist/`.

## Releases

The `release-plan.yml` workflow creates a semantic version tag and GitHub release without pushing back to `main`. Tests and builds remain handled by the deployment workflow.

- Pushes to `main` determine the next version automatically.
- Commits with breaking changes increment the major version.
- Commits starting with `feat:` increment the minor version.
- Other new commits increment the patch version.
- Manual workflow runs can force `patch`, `minor`, or `major`.
- The workflow creates an annotated `vX.Y.Z` tag and generates release notes without pushing a version commit to `main`, so GitHub Pages does not redeploy.

## Repository conventions

- Do not edit files in `dist/`.
- Preserve the blue and navy visual theme.
- Preserve responsive layouts and accessibility features.
- Run `npm test` and `npm run build` before completing changes.
