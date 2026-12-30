# PRD · Sprint S20.7 · Release R10.5 (server data and client state)

30 Dec 2026. A defect sprint for DEF-CUS-036 (S3): the front end uses neither TanStack Query (rule F8) nor Zustand (rule F9). **Approved by the owner on 30 Dec 2026, with one addition: synthetic lessons in the local stand-ins.** Built, reviewed and merged (`WALKTHROUGH.md`). **Changed on 30 Dec 2026 by the owner:** forward moves stay full page loads; the router kept earlier screens hidden in the page.

[TOC]

## 1. Scope

| In | Out |
|---|---|
| Every built screen reads and saves through TanStack Query | Forms with react-hook-form and zod (S20.4) |
| Shared client state in Zustand stores | The offline answer queue and `proxy.ts` (S20.4) |
| Full page loads for every move (owner, 30 Dec; the router was planned) | Tailwind and accessibility (S20.5) |
| Data cache and stores cleared at every end of a session | Any back-end or contract change |
| Unit tests that fail on hand-made fetching or shared state | New screens; a changed look or wording |

Libraries added to the front end, exact versions: `@tanstack/react-query`, `zustand`.

## 2. What each screen keeps

"Zustand (shared)" is one store used by many screens. "Zustand (screen)" is the flow state of one screen, a new store each time the screen opens. The language store is used by every screen and is not repeated in each row.

| Screen (address) | TanStack Query | Zustand | Component state |
|---|---|---|---|
| Welcome `/` | Query: entry (dealer token, language) | Shared: tenant look | none |
| Register `/register` | Query: entry. Mutations: register, request code | Shared: tenant look, registration draft. Screen: form fields, errors, view, wait time | none |
| Consent `/consent` | Queries: consent notice (language, token), entry | Shared: tenant look, registration draft | Chosen boxes before Agree |
| Full text panel (on Register and Consent) | Query: consent notice, started on the tap | none | Open or closed |
| Code `/code` | Query: entry. Mutations: verify, send new code, save language | Shared: session, registration draft, tenant look. Screen: digits, message, tries left, locked or expired view | Resend countdown |
| Home `/home` | Queries: programme, progress (both by language) | Shared: session (name), guide card | Locked-stage notice; show done, show all |
| Lesson tip `/learn/[stage]/[lesson]` | Queries: lesson (lesson, model, language), vehicle models. Mutations: save tip, check the chosen model | Shared: guide card | Tip position and marks, chosen point, general tips, picker open, picture loading, double-tap guard |
| Stage complete `/learn/[stage]/complete` | Queries: stage completion, programme | none | none |
| Menu `/menu` | Query: progress (same key as Home). Mutations: save language, end session | Shared: session (name). Screen: exit question open, working | none |
| Session ended `/ended` | none: it only clears | Shared: session (read once, then cleared). Screen: seconds left to the kiosk return | Name and device kind, read before clearing |
| Idle notice (over every signed-in screen) | Query: session. Mutation: end session | Screen: idle phase and seconds left. Shared: session, connection status | none |
| Coming soon `/coming-soon` | none | none | none |
| State review `/review/states` (review build only) | none | none | Chosen state |

`/assessment` is an empty placeholder and is not a built screen.

## 3. How it behaves

| Point | Design |
|---|---|
| One data cache | One `QueryClient` for the browser, held in memory only. It is never written to device storage |
| No new retries or refreshes | No automatic retry, no re-read on window focus or reconnect, as today |
| After a save | A saved tip marks progress, lesson and stage completion as out of date. This matters once screens no longer reload |
| Language change | The language is part of the query key; `reloadOnLanguage` goes |
| Refused session (401, 404) | The same expired handler as today |
| Forward moves | Full page loads, as before (owner, 30 Dec 2026). The cache is not carried between screens |
| **End of a session** | **A full page load, as today**, after the clearing of section 4 |
| Stored values | The same cleaning and the same storage keys as today, so a signed-in tab stays signed in |
| Store methods | Names kept (`set`, `read`, `clear`, `save`), so callers and most store tests stand |

## 4. Clearing at sign-out, idle end and kiosk return

`DeviceDataCleaner` already has a slot for the data cache that nothing fills. It will cancel running queries, clear queries and mutations (a mutation holds the name, mobile number and code that were sent), and reset the session, draft, guide card and screen stores. Today the guide card store is not cleared by it; page reloads have hidden that.

| End | Test |
|---|---|
| Sign-out from Menu (online and offline) | Cache and mutation cache empty, stores at their start |
| Idle end (online and offline) | The same |
| Kiosk return from Session ended | The same, and nothing is left when Welcome opens |
| Server refuses the session | The same |
| A new sign-in on the same device | Cleared before the first read |
| An answer that arrives after the clearing | It does not enter the cache |

In the browser: customer A signs in, leaves by each of the three ways, customer B signs in, and no name or progress of A is ever drawn, also with Back.

## 5. Unit tests that fail on work done by hand

The lists of old files in `tests/unit/structure/state-libraries.spec.ts` are emptied and removed. No exception list remains.

| Rule | Fails when |
|---|---|
| Services only through queries | A component, page or provider imports a service as a value, or a hook imports one without TanStack Query |
| One way to the server | `fetch` or `ApiClient` is used outside `lib/api-client.ts` and `services/` |
| No hand-made store | `useSyncExternalStore`, or a set of listeners with `subscribe`, appears in `src` |
| Stores are Zustand | A store file does not import `zustand` |
| One place for full page loads | `window.location.assign` or `replace` appears outside the navigation file |
| Behaviour, per screen | A screen is drawn with a recording `fetch`, and a request is made that no query or mutation in the cache accounts for |

Each rule has a sample that breaks it, to show that the check fails. Limit: a text check cannot recognise every way of sharing state by hand (a changeable module variable, for example); review covers that.

## 6. Front-end lint errors removed

Today 71 known errors (`scripts/lint-baseline.json`). This sprint removes 57 and leaves 14. The baseline is lowered with `--lower`.

| File (errors removed) | Rule |
|---|---|
| `useIdleTimer` (9), `CodePage` (6), `MenuPage` (6), `useSession` (5), `useKioskReturn` (5), `useProgramme` (5), `useProgress` (5), `useCountdown` (4), `RegisterPage` (4), `useSaveTip` (3), `SessionEndedPage` (2), `useExitSession` (1), `HomePage` (1) | `react-hooks/refs` |
| `useConsentNotice` (1) | `react-hooks/set-state-in-effect` |

| Left (14) | Errors |
|---|---|
| Nine story files, `react/display-name` | 9 |
| `check-sri.cjs`, `no-require-imports` | 2 |
| `TipActions`, `react-hooks/refs` | 2 |
| `picture-status`, `set-state-in-effect` | 1 |

The 14 stay for S20.4, whose aim is lint with no errors.

## 7. Browser check on a running app

| Check | How |
|---|---|
| Real stack | PostgreSQL, the customer API and `npm run dev:local`, in Edge: entry, register, consent, code, sign-in, home, menu, sign-out, session ended, idle end, kiosk return. Screenshots and a result table |
| All screens | `npm run test:ux` on the running front end with answered API calls: screen comparison, earlier defect checks, and the A-then-B check of section 4 |

**Added by the owner (30 Dec 2026):** a small set of synthetic lessons in the local stand-ins, so that Home, Lesson tip and Stage complete are checked on the real stack. It is local only and refused outside local. No contract change and no security test change without asking first. The walkthrough gives the steps to try the screens and the screen table as built.

## 8. Tests that change

About 70 test and story files use the classes this sprint reshapes. A test of a replaced class is rewritten, not deleted, and keeps its expected values. Any changed expected value, and any change to a security test, is shown to the owner first. Stories get a query provider.

## 9. Risks

| Risk | Handling |
|---|---|
| Data kept in memory could show old data | Invalidation after saves; clearing at every end; full page loads |
| A rewritten flow behaves differently (idle, countdown, kiosk) | Existing timing tests kept with the same expectations |
| A large change in one branch | One area per task; the unit tests run after each |

## 10. Review and done

One approval now (this PRD and the task list), which also stands as the fix proposal; then one stop at the close, before any merge. **Done when:** section 5 passes with no exception list, sections 4 and 7 are shown, all earlier tests pass, and the stack and lint gates show no new failure.
