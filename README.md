# Vuen AI – Mirror Mirror

Repository organized into two separate website folders, with only **Mirror Mirror** published to GitHub Pages:

- `mirror-mirror/` — **Mirror Mirror** (live landing page deployed to GitHub Pages at `/` on `vuen.ai`).
- `visual-data-agent/` — **Visual Data Agent** (preserved React/Vite website source code, hidden and excluded from the published `dist/` build so it cannot be publicly accessed).

Visual Data Agent is a voice-first product that turns spoken questions into live charts, flows, and dashboards from your own data in seconds.

## What is Vuen AI?

Vuen AI is a business intelligence product that replaces traditional dashboards with a conversational, voice-driven interface. Users speak to a 3D orb and receive real-time visual data responses — bar charts, flow diagrams, metrics cards, and AI-generated insights — drawn live from their connected data sources.

**Core product capabilities:**

- **Voice-First Interface** — Ask questions by speaking; the AI agent listens, understands context, and responds visually
- **Real-Time Visualization** — Charts, graphs, and dashboards are generated on the fly, not pre-built
- **Smart Data Connection** — Connects to SQL databases, file uploads, and API integrations
- **AI-Powered Insights** — Surfaces patterns, anomalies, and recommendations automatically
- **Enterprise Security** — SSO/SAML, on-premise deployment options, SLA guarantees

**Target audience:** Founders/CEOs, Operations teams, Finance & BI analysts, and Real Estate professionals.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 (SWC plugin) |
| Styling | Tailwind CSS 3 + custom design system |
| Routing | React Router v6 |
| SEO | react-helmet-async |
| Icons | Lucide React |
| Font | Inter (Google Fonts) |
| Deployment | GitHub Pages (GitHub Actions CI/CD) |
| Domain | [vuen.ai](https://vuen.ai) |

## Project Structure

```
.
├── mirror-mirror/              # Website 1 (LIVE on GitHub Pages at /)
│   ├── index.html              # Mirror Mirror landing page
│   ├── *.css / *.js            # Mirror Mirror styles, interactions, and EN/ES i18n
│   └── assets/                 # Fonts, images, and demo videos
├── visual-data-agent/          # Website 2 (PRESERVED & HIDDEN — not published to dist/)
│   ├── index.html              # Vite HTML entry
│   ├── public/                 # Static public assets
│   ├── vite.config.ts          # Vite configuration
│   ├── tailwind.config.ts      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   ├── tsconfig*.json          # TypeScript configurations
│   └── src/                    # React components, pages, hooks, and i18n
├── scripts/
│   ├── build-site.mjs          # Publishes mirror-mirror/ + CNAME to dist/ (type-checks visual-data-agent/)
│   ├── dev-server.mjs          # Local static preview server for dist/
│   └── verify-live-site.mjs    # Post-deploy check that Mirror Mirror is live and Visual Data Agent is 404
└── CNAME                       # GitHub Pages custom domain (vuen.ai)
```

## Design System

The site uses a custom **"Serious Future"** design language built on Tailwind CSS:

- **Color palette:** Deep blue-black void (`#05070F`) backgrounds with a teal (`#00E5C8`) + violet (`#D946EF`) + indigo (`#7C5CFA`) accent triad
- **Glass morphism:** Frosted glass panels with subtle borders and backdrop blur
- **Orb animations:** Breathing, listening, thinking, and speaking states for the product's signature 3D orb
- **Glow effects:** Layered radial gradients and box shadows for depth
- **Dark/Light mode:** Automatic system preference detection with manual override, FOUC prevention via inline script

## Internationalization

The site supports 6 languages with automatic detection:

1. **English** (default)
2. **Spanish** — full LATAM + Spain coverage
3. **French** — France, Canada, West/Central Africa
4. **Mandarin Chinese** — China, Taiwan, Hong Kong, Singapore
5. **Hindi** — India
6. **Arabic** — MENA region

Language is auto-detected via IP geolocation (ipapi.co) and browser preferences, with localStorage persistence.

## Getting Started

### Prerequisites

- Node.js >= 18
- npm

### Development

```bash
# Install dependencies
npm ci

# Build Mirror Mirror and serve the published site (port 4173)
npm run build
npm run dev

# Edit Visual Data Agent with Vite live reload (port 8082)
npm run dev:visual-data-agent

# Type-check
npm run type-check

# Lint
npm run lint

# Production build
npm run build

# Preview the latest combined build (rebuild after source changes)
npm run preview
```

### Environment

No environment variables are required for the landing page. The app redirects authentication to `app.vuen.ai`.

## Deployment

The site deploys automatically to GitHub Pages on every push to `main` via the `.github/workflows/deploy.yml` workflow. When legacy Pages publishing is enabled, it waits for the matching `pages build and deployment` run to finish before building and publishing the compiled site, so branch/Jekyll publishing cannot overwrite the final deployment. Each custom deployment verifies the live Mirror Mirror page, its scripts/styles, and confirms Visual Data Agent routes remain hidden.

The preferred repository setting is **Settings → Pages → Build and deployment → Source → GitHub Actions**. This disables the legacy publisher; the workflow remains compatible while legacy publishing is enabled.

The custom workflow:

1. Checks out code
2. Installs dependencies (`npm ci`)
3. Type-checks preserved source and copies Mirror Mirror to `dist/` (keeping Visual Data Agent excluded from `dist/`)
4. Copies the Mirror Mirror entry to the root `404.html` fallback
5. Deploys the `dist/` directory to GitHub Pages

The custom domain `vuen.ai` is configured via the root `CNAME` file, which the build copies to `dist/CNAME`.

## Build Optimizations

- **Code splitting:** Vendor chunks for `react`, `react-dom`, `react-router-dom`, and `react-helmet-async`
- **Lazy loading:** Legal pages and placeholder pages are lazy-loaded with `React.lazy` + `Suspense`
- **Minification:** Terser with console/debugger stripping in production
- **SWC:** Uses `@vitejs/plugin-react-swc` for faster compilation than Babel

## License

UNLICENSED — Proprietary software. All rights reserved.
