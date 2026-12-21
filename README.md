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

This project is configured for **Cloudflare Workers Static Assets**. The Wrangler configuration builds the Vite site into `dist/` and enables SPA fallback for React Router routes. To deploy manually, authenticate Wrangler with Cloudflare and run `npx wrangler deploy`.

For Git-based deployments, connect this repository to the existing `stephanieduchon-therapy` Worker in Cloudflare Workers Builds. Use `npx wrangler deploy` as the deploy command and leave the separate Workers Builds build command empty; Wrangler runs `npm run build` from `wrangler.jsonc` before deploying. Do not configure both build steps, or the site will be built twice.

After the domain `stephanieduchon.de` is active in the same Cloudflare account, add it as a Custom Domain for the Worker in **Workers & Pages → stephanieduchon-therapy → Settings → Domains & Routes**. Add `www.stephanieduchon.de` separately if it should also serve the site. If the domain is registered at another registrar, point its nameservers to Cloudflare first. Review and preserve any existing DNS records you still need before changing nameservers.

The build output is generated and should not be committed.
