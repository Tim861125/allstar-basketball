# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

「全明星週末籃球團 / AllStar Hoops」— a marketing + registration site for a recurring pickup-basketball club. Nuxt 4 full-stack app (Vue 3, Nitro server) backed by PostgreSQL via Drizzle. User-facing content is in Traditional Chinese (`zh-Hant`); keep new copy and code comments consistent with the existing bilingual style.

> Note: this branch (`k8s-demo`) runs on **PostgreSQL** (driver: `postgres`/postgres.js). `main` still uses SQLite/better-sqlite3 — if you're on `main`, the DB-related sections below don't apply.

## Commands

```bash
bun run dev          # dev server at http://localhost:3000
bun run build        # production build (Nitro)
bun run preview      # preview the production build
bun run lint         # eslint .
bun run format       # prettier --write .
bun run db:push      # drizzle-kit push — sync schema.ts to Postgres
bun run db:seed      # tsx server/db/seed.ts — wipe + repopulate sample data

docker compose up --build   # full local stack: Postgres → push + seed → app at :3000
```

There is no test suite. The DB commands need a reachable Postgres via `DATABASE_URL` (default `postgres://postgres:postgres@localhost:5432/allstar`). After schema changes, run `db:push` then `db:seed`. `db:seed` is **destructive** — it `TRUNCATE … RESTART IDENTITY`s every table before reinserting.

## Toolchain gotchas (important)

- **DB connection is `DATABASE_URL`-driven** (`server/db/index.ts` and `drizzle.config.ts` read the same env). There is no DB to provision locally by hand — use `docker compose up` (which starts Postgres, pushes the schema, then seeds) or point `DATABASE_URL` at any reachable Postgres. The driver is `postgres` (postgres.js), pure JS — **no native addon**, so it builds/runs cleanly under both Node and bun.
- **A modern `typescript` must stay a direct devDependency.** A stale transitive `typescript@4.x` hoisted to root breaks the Vue SFC compiler's `defineProps<T>` resolution for `reka-ui`/`vue-sonner`.
- The icon library is `@lucide/vue` (Lucide v1, used by shadcn new-york), which **dropped brand icons** — `Instagram` etc. do not exist; use generic icons like `AtSign`.

## Architecture

**Stack:** Nuxt 4 + Vue 3 · Nitro server routes · Drizzle ORM over PostgreSQL (postgres.js) · Pinia · VueUse · Tailwind v4 · shadcn-vue (new-york) · vee-validate + Zod · @unovis charts.

**Directory layout (Nuxt 4 `app/` srcDir):**
- `app/` — Vue frontend: `pages/` (file-based routes), `components/` (app components + `components/ui/` shadcn primitives), `composables/`, `stores/` (Pinia), `lib/utils.ts`, `types.ts`.
- `server/` — Nitro: `api/` route handlers (`*.get.ts`, `*.post.ts`), `db/` (Drizzle schema, connection, seed), `utils/`.
- `shared/` — code imported by **both** client and server (e.g. validation schemas).

**Import aliases:** `~~/` and `@/` resolve to project root and `app/` respectively (e.g. server uses `~~/server/db`, components use `@/components`). shadcn components live under `app/components/ui` with no prefix.

**Data flow — single source of truth for shape and validation:**
- `server/db/schema.ts` (Drizzle `pg-core`) defines all tables and exports inferred row types (`Venue`, `EventRow`, `Registration`, etc.). This is the canonical DB shape.
- `app/types.ts` holds the **client-facing** shapes, which differ from raw rows: e.g. `AppEvent` is a decorated event with joined `venue` and computed `filled` / `spotsLeft` / `isFull`.
- `shared/registration.ts` defines the Zod `registrationSchema` used by the registration form (vee-validate) **and** re-validated server-side in `server/api/registrations/index.post.ts`. Change validation rules here once.

**Server endpoint conventions:**
- All DB access is **async** (postgres.js): `await db.select()…` returns an array (take `[0]` for a single row); there are no sync `.get()/.all()/.run()` calls. Handlers and the `server/utils/events.ts` helpers (`getFilledMap`, `getFilledForEvent`) are `async`.
- Handlers shape responses via `server/utils/events.ts` (`decorateEvent`, the filled-count helpers) — capacity/spots-left logic lives there, not in components.
- Mutations validate with the shared Zod schema and `throw createError({ statusCode, statusMessage, data })` on failure. Registration insertion runs inside `db.transaction(async (tx) => …)` and locks the event row with `.for('update')` (`SELECT … FOR UPDATE`) before re-checking capacity, so concurrent registrations can't oversell.
- Denormalized storage to note: `venues.facilities` is a comma-separated string; event "filled" count is the SUM of `registrations.partySize`, not a row count.

**Styling:** Tailwind v4 via the Vite plugin; global CSS + theme tokens in `app/assets/css/tailwind.css`. CSS variables / base color configured in `components.json`.

## Containerization & deployment

- **`Dockerfile`** is multi-stage with three targets: `build` (bun install + `nuxt build`), `migrator` (carries `node_modules` + source so it can run `drizzle-kit push` / `tsx server/db/seed.ts`), and `runtime` (the default target — ships only `.output`, ~340 MB, runs `node .output/server/index.mjs`). Build the migrator explicitly with `--target migrator`.
- **`docker-compose.yml`** wires the three together for local use: Postgres → a one-shot `migrate` service (push + seed) → `app`. All services share `DATABASE_URL`.
- **`k8s/deployment.yaml`** (the point of the `k8s-demo` branch): Postgres `StatefulSet` + headless Service + a `Secret` holding `DATABASE_URL`. Schema is applied by the app Deployment's **initContainer** (idempotent `drizzle-kit push`, safe to re-run every pod start); seeding is a separate one-shot **Job** (kept out of the per-pod path because it's destructive). Because Postgres is a real server, the app Deployment scales to `replicas > 1`.

## Formatting

Prettier (no semicolons, single quotes, trailing commas, 80 cols) owns formatting; ESLint defers to it. `vue/multi-word-component-names` and `vue/require-default-prop` are intentionally disabled.
