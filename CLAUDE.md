# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun dev              # Dev server with hot reload on http://localhost:3000
bun run build        # Bundle client to dist/ for production
bun start            # Run production server (NODE_ENV=production)
bun run lint         # Lint with oxlint
bun run seed         # Seed demo data (creates bip@bip.com / bip user)

bunx prisma migrate dev --name <name>   # Create and apply a migration
bunx prisma generate                    # Regenerate Prisma client after schema changes
bunx prisma studio                      # Open database GUI
```

No test framework is configured.

## Environment Variables

```bash
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/jenna_mcp"
JWT_SECRET="replace-with-a-strong-secret"   # Required; server throws on startup if missing
BUN_PUBLIC_BASE_URL="http://localhost:3000"  # Exposed to frontend via BUN_PUBLIC_* prefix
```

Optional Seafile integration (for file/document storage):
```
SF_TOKEN, SF_REPO, SF_URL
```

## Architecture

**Monolithic full-stack app** — a single Bun process runs both the Elysia API and serves the React SPA. `src/index.tsx` is the single entry point for both.

### Server structure (`src/server/`)

Routes are registered as Elysia plugins and mounted in `src/index.tsx`. Routes under `/api/**` that require authentication are protected by `src/server/middlewares/apiAuth.ts` (JWT bearer/header token). The dashboard uses cookie-based JWTs issued by `/auth/login`.

- Routes that do **not** require auth are registered before `.use(apiAuth)` in `src/index.tsx`
- Routes that **do** require auth are registered after `.use(apiAuth)`
- Prisma client is a singleton at `src/server/lib/prisma.ts`
- Generated Prisma client output is `generated/prisma/` (not the default location)

### Frontend structure (`src/pages/`, `src/components/`)

- **`src/pages/darmasaba/`** — public-facing service request forms for citizens
- **`src/pages/scr/`** — protected admin dashboard (requires login)
- **`src/pages/dir/`** — directory page
- State: SWR for server data, Valtio for global client state
- UI: Mantine v8 (dark mode default), Tabler Icons
- Path alias `@/*` maps to `./src/*`

### Domain model

The app manages Indonesian village/kelurahan government services:
- **Pengaduan** — citizen complaints with categories, file attachments, and status workflow
- **Pelayanan / PelayananAjuan** — service requests (e.g., letters/documents) with document requirements and generated output letters
- **Warga** — citizen records (phone number is the unique key)
- **SuratPelayanan** — officially generated letters linked to service requests
- **Configuration** — key/value store for village settings
- **Status enum**: `diterima → antrian → dikerjakan → ditolak | selesai`

### MCP integration

`/.well-known/mcp.json` auto-converts the Swagger/OpenAPI schema to an MCP manifest via `src/server/lib/mcp-converter.ts`. This enables AI assistants to discover and call the API.

### Build note

`bun run build` only bundles the **browser** assets (from `src/index.html`) to `dist/`. The server (`src/index.tsx`) is never bundled — Bun runs it directly via `bun src/index.tsx`.
