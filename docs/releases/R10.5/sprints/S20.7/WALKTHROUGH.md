# WALKTHROUGH · Sprint S20.7 · Release R10.5 · Server data and client state

30 Dec 2026. DEF-CUS-036: every built screen reads and saves through TanStack Query and keeps shared state in Zustand. Built on branch `sprint/S20.7`. **Reviewed by you on 30 Dec 2026: merge approved, `jsdom` and the two test changes accepted. Merged into `main` and closed.**

[TOC]

## 1. Please check these

| Point | What it means |
|---|---|
| Two defects in `main`, fixed here | Opening any lesson on a started application answered 500 (DEF-CUS-045). A saved tip answered "saved" but was never recorded, so progress stayed at 0% and no stage could be completed (DEF-CUS-046). Both were one line in the application wiring. The new lessons exposed them |
| **The production build runs no script (DEF-PLT-017, S1, not fixed)** | The security policy blocks all 10 scripts on every screen opened. `main` does the same. No screen works outside the development server. It needs your decision on the policy or on how pages are built |
| Phone, Back after sign-out (DEF-CUS-047, S3, not fixed) | An empty Menu screen shows instead of Session ended. No name or progress is shown |
| Full page loads kept | You chose this on 30 Dec 2026. The approved PRD said the Next.js router: the router kept earlier screens hidden in the page. The data cache is therefore not carried between screens |
| One library you did not approve by name | `jsdom` 31.3.0, a development dependency, so that a test can draw each screen and watch its requests |
| Changed test expectations | Listed in section 5. No security test changed |

## 2. What was built

| Item | Where (in `source-code/frontend/src`) |
|---|---|
| One data cache, in memory only; no retry and no re-read by itself | `lib/query-client.ts`, `providers/query.provider.tsx` |
| Shared state in Zustand, same storage keys and cleaning as before | `store/`, `providers/tenant.provider.tsx` |
| Every end of a session empties the cache, the sent saves and the stores | `features/auth/utils/device-data-cleaner.ts`, `features/auth/hooks/useExitSession.ts` |
| One place for full page loads | `lib/navigation.ts` |
| Rules that fail a build on hand-made fetching or shared state | `tests/unit/structure/` |
| Synthetic lessons, local only, refused elsewhere: 2 stages, 3 lessons, 2 vehicle models | `source-code/backend/libs/local-stand-ins/src/synthetic-lessons.ts` |

## 3. Screen table as built, for the code reviewers

"Query" and "Mutation" are TanStack Query. "Zustand (shared)" is used by many screens; "Zustand (screen)" is new each time the screen opens. The language store (`store/language.store.ts`) is used by every screen.

| Screen | TanStack Query | Zustand | Component state |
|---|---|---|---|
| Welcome `/` | Query: entry (`useEntry`) | Shared: tenant look | none |
| Register `/register` | Query: entry. Mutations: register (`useRegister`), request code (`useRequestCode`) | Shared: tenant look, registration draft. Screen: `RegisterPage` | none |
| Consent `/consent` | Queries: consent notice (`useConsentNotice`), entry | Shared: tenant look, registration draft | Chosen boxes |
| Full text panel | Query: consent full text, on the tap | none | Open or closed |
| Code `/code` | Query: entry. Mutations: verify (`useVerifyCode`), new code (`useRequestCode`), language (`useAuthCalls`) | Shared: session, draft, tenant look. Screen: `CodePage`, countdown (`useCountdown`) | none |
| Home `/home` | Queries: programme (`useProgramme`), progress (`useProgress`) | Shared: session, guide card | Locked-stage notice; show done, show all |
| Lesson tip | Queries: lesson (`useLesson`), models (`useVehicleModels`). Mutations: save tip (`useSaveTip`), check model | Shared: guide card. Screen: saving (`useSaveTip`) | Tip position and marks, chosen point, picker open, picture loading |
| Stage complete | Queries: completion (`useStageCompletion`), programme | Shared: session | none |
| Menu `/menu` | Query: progress. Mutations: language, end session | Shared: session. Screen: `MenuPage`, exit (`useExitSession`) | none |
| Session ended `/ended` | none: it only clears | Shared: session. Screen: countdown to the kiosk return (`useKioskReturn`) | Name and device kind |
| Idle notice | Query: session (`useSession`). Mutation: end session | Screen: `useIdleTimer`. Shared: connection status | none |
| Coming soon, state review | none | none | Chosen state (review only) |

All hooks are under `features/auth/hooks` or `features/programme/hooks`.

## 4. Try the screens yourself

Use Git Bash. Add these to the `.env` at the repository root (not in git), with your own synthetic values:

| Setting | Value |
|---|---|
| `LOCAL_TENANT_ID`, `LOCAL_DEALER_ID` | a random version 4 UUID each |
| `LOCAL_DEALER_TOKEN` | any word of 8 or more letters |
| `LOCAL_SMS_FILE` | `sms.local.log` |
| `LOCAL_KEY_SEED` | at least 32 random characters |
| `DATABASE_URL` | `postgresql://<DB_HOST>:<DB_PORT>/<DB_NAME>`, with the values already in `.env` |
| `ALLOWED_ORIGINS` | `https://localhost:3000` |

1. In `source-code`: `docker compose --env-file ../.env -f docker/compose.dev.yaml up -d --wait`
2. In `source-code/backend`: `npm ci`, `npm run db:migrate`, `npm run db:seed:local`, `npm run build:apps`
3. In the same folder: `PORT=3101 npm run start:app customer-api`
4. In a second terminal, same folder: `PORT=3102 npm run start:app background-worker`
5. In `source-code/frontend`: `npm ci`, then `npm run dev:local`
6. Open `https://localhost:3000/?dealerToken=<your LOCAL_DEALER_TOKEN>` and accept the certificate warning.

| Try | What you should see |
|---|---|
| Get started, any name and 10-digit number, Send code | The 6-digit code is the last one in `source-code/backend/sms.local.log` |
| Verify | Home, with Awareness open and Education locked |
| Finish both lessons of Awareness | Stage 1 complete, 3 of 3 tips; Education opens |
| The Education lesson | The vehicle choice with two sample models |
| Menu, Exit session | Session ended. A phone stays there |
| Wait 90 seconds on a signed-in screen | A 20 second notice, then Session ended |

A kiosk returns to Welcome by itself; the local stand-ins register no kiosk, so you will see the phone behaviour. The browser check added `device: kiosk` to the entry answer to test it. Marks at the top left of a screen are the Next.js development overlay.

## 5. Tests that changed

| Test | Change |
|---|---|
| 14 front-end tests of EPIC-CUS-03 | New imports and prop names; same expected values, except the next three rows |
| `home-page` J11, change of language | Checks that the query keys differ by language, in place of counting reload calls |
| `use-programme`, "tells every reader when the state changes" | **Removed**: the class it tested no longer exists |
| `use-programme`, group name | "ReadLoader states" is now "the states of a server read" |
| `state-libraries` | Rewritten: no list of old files remains |

## 6. Checks

| Check | Baseline | Close |
|---|---|---|
| Back-end unit | 4,210 | 4,217 |
| Integration (PostgreSQL) | 318 | 319 |
| Front-end unit | 1,333, one timed out | 1,362 |
| Screen checks (`test:ux`) | 55 | 55 twice, none changed |
| End to end | 2 | 2 |
| `check.sh`, twice | FAIL (the timeout) | PASS both times; 835 commits scanned, no leaks |
| Front-end lint errors | 71 | 14, as planned; the other 57 are gone |
| HLD stack failures (`check_stack.py --manifests`) | 42 | 5, all known: form libraries and Tailwind (S20.4, S20.5) |
| Browser check on the real stack | not possible: no lessons | every check passed (`test-results/browser/`) |
| Storybook and production build | | both build; the production build has DEF-PLT-017 |
| semgrep, dependency audit, gitleaks | | 0 semgrep findings; no leaks; front-end audit 0; back-end audit 0 at runtime, and findings in development tools only (packages as on `main`) |

The baseline failure was `no-raw-html.eslint.spec.ts`: 31.3 s against a limit of 30 s on a loaded machine. It is a security lint test, so its limit was not raised.

## 7. Not done or limits

| Point | Detail |
|---|---|
| Base LLDs | EPIC-CUS-01, 02 and 03 are updated after your approval, archive first |
| Text rules | They cannot see every way of sharing state by hand; review covers that |
| Synthetic lessons | Text only: no picture or clip, since the content part is not built |
| 14 lint errors | For S20.4 |
