# Stephanie Duchon Website

A German-language website for Stephanie Duchon, Heilpraktikerin für Psychotherapie in Munich. It introduces her therapeutic methods, areas of focus and background, and provides contact information.

## Technology

- React and TypeScript
- Vite
- Tailwind CSS and shadcn/ui
- Framer Motion
- Vitest

## Getting started

Install Node.js 20 or later and npm, then run:

```bash
git clone https://github.com/andreachico/StephanieDuchon-Therapy.git
cd StephanieDuchon-Therapy
npm install
npm run dev
```

Open the local address printed in the terminal. The development server is configured to use port **8080** when available.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |

## Project structure

- `src/components/` — page sections and reusable UI components
- `src/pages/` — the home and not-found pages
- `src/assets/` — assets imported by the application
- `public/` — static files, including the browser tab icon
- `index.html` — application entry point and page metadata

The contact section uses phone and email links; there is no contact form or backend.

## Deployment

For a static hosting provider, use `npm install` as the install command, `npm run build` as the build command, and `dist` as the output directory. Deploy the branch containing the intended changes. The build output is generated and does not need to be committed.

The current Vite configuration assumes the site is hosted at the root of a domain. If deploying under a subpath, configure Vite's `base` and the router accordingly. For client-side routes, configure the host to serve `index.html` as a fallback.
