# AutoAuction — Project Handover

Everything needed to run, deploy, and maintain this project. Read this file first.

## 1. What this is

AutoAuction is a vehicle auction marketplace MVP:

- **Live timed auctions** — real-time bidding over SSE, anti-sniping extensions,
  minimum increments, admin approval of results.
- **Buy Now** — fixed-price purchase requests with admin approval and
  concurrent-purchase protection.
- **Vehicle catalog** — search/filter by make, type, year, price, sale type;
  vehicle detail pages with galleries, specs, documents, bid history.
- **Member accounts** — register/login, bids, purchases, watchlist,
  notifications, profile.
- **Admin panel** — vehicles, auctions, orders, approvals, bids, users, settings;
  image and private-document management.
- **Visual design** — Dubai/Gulf market direction: warm sand/ivory surfaces,
  champagne-gold accents, mashrabiya lattice, bilingual Arabic section labels.

## 2. Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) + React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, custom design tokens in `src/app/globals.css` |
| Database | SQLite via `better-sqlite3` + Drizzle ORM (WAL mode) |
| Auth | Custom session auth (HTTP-only secure cookies, scrypt password hashing) |
| Realtime | Server-Sent Events (in-process bus) |
| Validation | zod |
| Icons | lucide-react |
| Tests | Vitest (140 tests) |
| Deployment | Docker + docker-compose, nginx/Caddy reverse proxy, single VPS |

## 3. Requirements

- **Node.js 22** (see `Dockerfile` — `node:22-alpine`)
- **pnpm 11** (`corepack enable` installs the pinned `packageManager` version)
- For production: Docker + docker-compose plugin, or any Node 22 host

## 4. Local development — quick start

```bash
pnpm install
pnpm db:migrate                        # apply SQL migrations from ./drizzle
node scripts/generate-seed-images.mjs  # generate dev placeholder images
pnpm db:seed                           # sample vehicles/auctions/users
pnpm dev                               # http://localhost:3000
```

### Development accounts (created by `db:seed`)

| Role | Email | Password |
|---|---|---|
| Admin | `admin@autoauction.dev` | `admin12345` |
| Buyer | `buyer@autoauction.dev` | `buyer12345` |

These are **development-only** credentials. Never use them in production;
`db:seed` refuses to run under `NODE_ENV=production` unless `ALLOW_DEV_SEED=1`.

## 5. Commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm start` | Production server |
| `pnpm typecheck` | TypeScript check (`tsc --noEmit`) |
| `pnpm test` | Vitest suite — requires `pnpm build` first (HTTP tests spawn `next start`) |
| `pnpm db:generate` | Generate a new SQL migration (drizzle-kit) |
| `pnpm db:migrate` | Apply migrations (auto-creates pre-migration backup) |
| `pnpm db:seed` | Seed dev data |
| `pnpm db:reset` | Drop local db + migrate + seed |
| `pnpm db:backup` | Online SQLite backup into `data/backups/` |
| `pnpm db:restore <file>` | Restore a backup (stop the app first) |
| `pnpm db:diagnose` | DB diagnostics |

## 6. Production deployment (Docker — recommended)

Full runbook: `docs/PUBLIC_STAGING_DEPLOYMENT.md`. Short version:

```bash
cp .env.example .env    # fill in real values — never commit .env
docker compose build
docker compose up -d
curl -fsS http://127.0.0.1:3100/api/health   # {"ok":true,"db":"ok",...}
```

### Required environment variables (`.env`)

| Variable | Notes |
|---|---|
| `APP_BASE_URL` | Public HTTPS URL, e.g. `https://auction.example.com` — enforced at boot |
| `APP_BIND` / `APP_PORT` | Use `127.0.0.1` / `3100` behind a reverse proxy |
| `DATABASE_PATH` | `/app/data/autoauction.db` inside the container volume |
| `DOCUMENTS_DIR` | `/app/data/documents` — private docs, outside the public dir |
| `SESSION_COOKIE_NAME` | e.g. `aa_session` |
| `EMAIL_TRANSPORT` | `webhook` for production (`outbox` is dev/demo only) |
| `EMAIL_WEBHOOK_URL` / `EMAIL_FROM` | Required when transport is `webhook` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public footer email — **build-time** variable, changing it requires an image rebuild |
| `BACKUP_KEEP` | How many backups to keep (default 10) |
| `DEMO_MODE` | `1` on staging sends `X-Robots-Tag: noindex, nofollow` on every response; unset for real production |

Startup validation (`src/lib/env.ts`) **refuses to boot** on missing/invalid
production config — fix `.env` until it boots; this is intentional.

### Persistent data (Docker named volumes)

| Volume | Contents |
|---|---|
| `aa-data` → `/app/data` | SQLite database, private documents, backups |
| `aa-uploads` → `/app/public/uploads` | Public vehicle images |

Both must be on real disk (not NFS) — SQLite WAL needs filesystem locks.

### Reverse proxy

The app must sit behind nginx or Caddy terminating TLS. Requirements:
proxy to `127.0.0.1:3100`, `proxy_buffering off` + long read timeout for SSE,
`client_max_body_size` ≥ 12 MB. Templates: `deploy/Caddyfile`, nginx example in
`docs/PUBLIC_STAGING_DEPLOYMENT.md` §6.

### Upgrading an existing deployment

```bash
docker compose exec app node scripts/backup.mjs   # backup first
# sync new source, then:
docker compose build && docker compose up -d
```

Migrations run automatically at container start and write their own
pre-migration backup. Rollback procedure: runbook §10.

## 7. Architecture — important constraints

- **Single instance only.** The auction scheduler and SSE bus live inside the
  app process, and SQLite allows one writer. Run exactly one app container per
  database file. Horizontal scaling requires architectural changes.
- **Auction engine**: `src/features/auctions/engine.ts` — all bidding inside
  serialized SQLite transactions; idempotent bids via unique
  `(auctionId, idempotencyKey)`.
- **Money**: integer minor units + currency CHAR(3) — no floats anywhere.
- **Scheduler**: starts via `src/instrumentation.ts` (Node runtime only),
  ticks every 5 s — promotes scheduled auctions to LIVE and finalizes ended ones.
- **Realtime**: SSE is a broadcast hint only; the server is authoritative and
  clients refetch `/api/auctions/:id/state` on every event.
- **No online payments** — order handling is manual/admin-driven by design.

## 8. Project structure

```
src/
  app/                  # Next.js routes
    (public)/           # home, catalog, auctions, buy-now, sell, legal
    (auth)/             # login, register, password reset
    account/            # member dashboard, bids, purchases, watchlist…
    admin/              # admin panel (vehicles, auctions, orders, users…)
    api/                # REST endpoints + SSE
  components/           # UI components (ui/, layout/, vehicles/, admin/…)
  features/auctions/    # auction engine — core business logic
  lib/                  # db, auth, settings, env validation, rate limit
  instrumentation.ts    # runtime entrypoint (loads instrumentation.node.ts)
drizzle/                # SQL migrations
scripts/                # backup, restore, diagnostics, seed images
deploy/                 # Caddyfile template
docs/                   # deployment runbooks, reports, client docs
tests/                  # Vitest suites
```

## 9. Backup and restore

```bash
# Online backup, safe while running (SQLite backup API, WAL-consistent):
docker compose exec app node scripts/backup.mjs
# → /app/data/backups/autoauction-<timestamp>.db, integrity-verified

# Restore — stop the app first:
docker compose stop app
docker compose run --rm --no-deps app node scripts/restore.mjs \
  /app/data/backups/autoauction-<timestamp>.db
docker compose start app
```

Backups should also be copied off the server regularly (see runbook §8) and a
cron schedule installed — this is **not** pre-configured.

## 10. Documentation index

| File | Content |
|---|---|
| `PRODUCT_SPECIFICATION.md` | Product scope and features |
| `TECHNICAL_ARCHITECTURE.md` | Architecture decisions |
| `DATABASE_SCHEMA.md` | Tables and relations |
| `BUSINESS_RULES.md` | Auction/order rules |
| `docs/PUBLIC_STAGING_DEPLOYMENT.md` | Full deployment runbook |
| `docs/STAGING_OPERATIONS_RUNBOOK.md` | Day-to-day operations |
| `docs/CLIENT_OPEN_DECISIONS.md` | **Open business decisions — read before launch** |
| `docs/CLIENT_DEMO_GUIDE.md` | Demo walkthrough script |
| `docs/MILESTONE_7_PUBLIC_STAGING_REPORT.md` | Live staging verification report |

## 11. Known issues and open items before real production

These are known, documented gaps — none block local development or demo use:

1. **Backup rotation bug** — `scripts/backup.mjs` rotation also matches
   `autoauction-pre-migrate-*.db` files (they start with `autoauction-`), so
   real timestamped backups can be rotated out prematurely. Fix the filter
   before relying on scheduled backups.
2. **Legal pages are drafts** — Terms/Privacy are not lawyer-approved; the UI
   currently shows them as "Official Policy". Either supply final legal texts
   or restore a visible draft notice.
3. **Unverified marketing copy** — some copy claims (verified condition
   reports, certified sellers, logistics coordination, `AutoAuction Inc.`)
   must be confirmed or replaced with real business facts.
4. **Email** — production needs a real `EMAIL_WEBHOOK_URL` + `EMAIL_FROM`;
   outbox transport is development/demo only.
5. **Contact email** — `NEXT_PUBLIC_CONTACT_EMAIL` is empty; footer shows no
   contact until it is set and the image is rebuilt.
6. **Business decisions open** — jurisdiction, fees, payments, refunds,
   handover, KYC: all listed in `docs/CLIENT_OPEN_DECISIONS.md`.
7. **No custom 404/error pages** — Next.js defaults are shown.
8. **Backups** — no cron schedule or off-server destination configured yet.

## 12. First steps for the new owner

1. `pnpm install && pnpm db:migrate && pnpm db:seed && pnpm dev` — verify the
   app runs locally with the dev accounts above.
2. Read `docs/CLIENT_OPEN_DECISIONS.md` and resolve the business decisions.
3. Fix the backup rotation bug (§11.1) and set up scheduled + off-site backups.
4. Replace legal pages and unverified copy with final versions.
5. Configure real email delivery and the public contact email.
6. Deploy with `DEMO_MODE` unset only after items 2–5 are done.
