# Sprint S20.2 walkthrough: the back end starts

**Status:** built, waiting for the owner's review. Not merged. Branch `sprint/S20.2`.

## What works now

All seven back-end applications start and answer `/health/live` and `/health/ready`. On the started applications and PostgreSQL, a customer registers, gets a code by (local) text message, signs in, reads the session and refreshes it.

| Application | What it does in a local run |
|---|---|
| customer-api | the customer routes, with guards, tenant context, rate limit and idempotency |
| background-worker | sends the queued text messages and renders certificate files |
| scheduler-job | ends expired and idle sessions, removes old progress, checks the audit chain |
| control-panel | records a platform action when given one; otherwise serves health |
| admin-api, file-services, voice-gateway | health routes only: they have no routes yet |

## What it does not do

- **Outside a local run** the customer API, worker and scheduler stop at start-up. Parts that other epics build exist only as local stand-ins.
- **In a browser** the screens cannot reach the API: nothing forwards `/api` from the front end (new defect DEF-PLT-011, open).
- **Lessons, quiz, certificate and assistant** have no local data. Their routes are wired but have nothing to show.
- **The pipeline has never run.** The secret-scan path and the new cache settings in the Jenkinsfile are checked by reading the file, not by a pipeline run.

## Run it on a developer machine

First add to the `.env` at the repository root (it is not in git), with your own synthetic values:

| Setting | Value |
|---|---|
| `LOCAL_TENANT_ID`, `LOCAL_DEALER_ID` | a random version 4 UUID each |
| `LOCAL_DEALER_TOKEN` | the token the screen sends |
| `LOCAL_SMS_FILE` | `sms.local.log` (git-ignored; the one-time code is written there) |
| `LOCAL_KEY_SEED` | at least 32 random characters |
| `DATABASE_URL` | `postgresql://<DB_HOST>:<DB_PORT>/<DB_NAME>`, with the values your `.env` already has |

`CACHE_URL` needs no line unless you set `CACHE_PORT`. Then, in Git Bash:

1. In `source-code`: `docker compose --env-file ../.env -f docker/compose.dev.yaml up -d --wait`
2. In `source-code/backend`: `npm run db:migrate`, then `npm run db:seed:local`, then `npm run build:apps`
3. `PORT=3101 npm run start:app customer-api`
4. In a second terminal: `PORT=3102 npm run start:app background-worker`

Check: `http://127.0.0.1:3101/health/ready` answers 200.

These steps were run once as written on 29 Dec 2026. The first start failed, because `DATABASE_URL` and `CACHE_URL` did not match the compose database and cache; the settings above and the example file are the correction. After it, register, code, sign-in and session read all worked. PowerShell sets `PORT` differently and was not tried.

## The conditions of the task 7 gate

| Condition | Where it is shown |
|---|---|
| A changed, badly formed or platform tenant id in the refresh value gets 401 and writes nothing; reuse ends the session family | `backend/tests/integration/refresh.int.ts` |
| A cookie change from a disallowed origin, another subdomain included, is refused on a started application | `backend/tests/integration/sign-in-journey.int.ts` |
| The front-end `consent.service` change and its tests are in the tasks and PRD | task 21 |
| Semgrep and the dependency audit before any merge | `test-results/security/` |

No security test and no contract needed a further change.

## Checks

See `TASKS.md` for the closing numbers and `test-results/regression/2026-12-29_S20.2_close/` for the logs.

## Choices for the reviewer

`DECISIONS-LOG.md` lists each one. Three differ from what was approved or expected:

1. Each application is wired in one typed file of its own, not by providers inside the libraries as proposal B worded it.
2. Three stand-ins were added beyond the gate list: reply store, certificate file store and customer rights.
3. `tests/integration/refresh.int.ts` was written after its code, so it has no saved failing run.

## Also noticed, not changed

`source-code/.env.example` is not in git: the ignore rule `**/.env.*` matches it.
