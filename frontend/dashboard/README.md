# MergeMap Dashboard

The MergeMap dashboard is a React and TypeScript interface for pull request review operations. It includes overview, onboarding, flow, knowledge, escalation, and settings views.

## Development

Requirements: Node.js compatible with Vite 8 and npm.

```bash
npm install
npm run dev
```

The Vite server prints the local URL at startup. The dashboard currently combines live API calls with prototype and simulated screens; not every view is backed by live workflow data.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — type-check and create a production build
- `npm run lint` — run ESLint
- `npm run preview` — preview a production build locally

The API and webhook service run separately. See the root project README for full-stack setup.
