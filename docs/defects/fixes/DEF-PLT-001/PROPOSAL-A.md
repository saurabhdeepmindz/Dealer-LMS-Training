# DEF-PLT-001 · No application can start · fix proposal A: start-up

29 Dec 2026. Status: **Fix proposed. Tried on one application; nothing is merged.**

## What happens

All seven `apps/*/src/main.ts` are `export {}`. There is also no way to run one: `nest-cli.json` builds only the starter folder `src`, and the compiler does not rewrite the `@libs/*` imports.

## Proposed

| # | Piece | What it does |
|---|---|---|
| 1 | `tsconfig.apps.json`, `npm run build:apps` | compiles `apps`, `libs`, `config` into `dist/apps-build` with `tsc` (decorator metadata, which Nest needs) |
| 2 | `scripts/register-libs.mjs` | a resolve hook of about ten lines: `@libs/<name>` → the built library. No new dependency |
| 3 | `scripts/start-app.mjs`, `npm run start:app -- <name>` | starts one built application |
| 4 | `apps/<app>/src/main.ts` (7) | reads the settings and stops if one is missing; creates the module; `SecureBootstrap.apply`; health routes; listens |
| 5 | `libs/observability` `mountHealth` | `GET /health/live`, `GET /health/ready` of `public.v1.json` |

**Settings.** `main.ts` checks `EnvSchema` (app environment, database and cache addresses, public address, flags) and, when it opens a database, `DatabaseSettings`. The two read different names for the database (`DATABASE_URL` and `DB_HOST`…). Proposed: keep both as they are and have the start-up check refuse a run where the host, port or name of the two differ.

**Health routes are plain server routes, not controllers.** So no guard stands in front of them and the list of public routes does not change. `ready` answers 200 only when the database and the cache answer, else 503.

**Listening.** `local` binds 127.0.0.1 only.

**Every application gets HTTP**, the job and worker processes too, for their health routes. The `control-panel` is a command: it keeps its command and is started with the health routes only when no command is given.

## Guards and pieces per application

`SecureBootstrap` takes `standardErrorFilter` and whatever else the application has. `customer-api` gets the whole set (rate limit, session, route, security headers, tenant context, idempotency). The six others get the error filter and the security headers: they register no business route in S20.2.

## Tried

[`trial-start.log`](trial-start.log): the whole back end compiles with no error; `admin-api`, built and started from [the code](pseudo-code/source-code/backend/apps/admin-api/src/main.ts), answers both health routes, answers 404 in the standard form elsewhere, and refuses to start without `DATABASE_URL`. `customer-api`'s module loads from the build. The code was removed from the tree afterwards.

**Not tried:** the other six `main.ts`, the database and cache check behind `ready` (the trial answers `true`), TLS behind a proxy, the container image.

## Failing tests (task 1)

`tests/integration/apps-start.int.ts`: each of the seven starts and answers both routes.
