# AGENTS.md

## Cursor Cloud specific instructions

This is a Next.js 16 (App Router) application using Turbopack in development mode.

### Quick reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (port 3000) |
| Lint | `npm run lint` |
| Type check | `npm run typecheck` |
| Production build | `npm run build` |

### Key caveats

- **Next.js 16 async params**: Dynamic route page components receive `params` as a `Promise`. You must `await params` before accessing properties like `slug`. This applies to all files under `app/**/[param]/page.tsx`.
- **No database required**: All data is in-memory via `lib/data.ts`. The app falls back to seed data when `LZT_MARKET_TOKEN` is not set.
- **No external services required**: The dev server is fully self-contained — no Docker, Redis, or database needed.
- **Turbopack HMR**: The dev server uses Turbopack and picks up file changes immediately without restart.
