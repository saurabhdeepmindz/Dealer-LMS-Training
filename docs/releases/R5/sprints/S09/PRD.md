# PRD · Sprint S09 · Release R5

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S09 is the first sprint of release R5 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds the first four back-end stories of EPIC-CUS-02 (session, menu and system states): the platform tells the screen who is signed in and the idle times (US-CUS02-001, API-AUTH-06), ends a quiet session on its own and renews the token (US-CUS02-003, API-AUTH-04), ends the session at the customer's request (US-CUS02-002, API-AUTH-05) and returns the customer's progress, scores and rewards on any device (US-CUS02-004, API-PRG-02). Stories 001 and 003 call each other's cards (the plan marks them "same sprint, built first"), and 004 needs the idle guard of 003; 002 stands on the session classes of S03. The sprint has 27 cards, all back end, under the 32 cards of a normal sprint. It reuses the platform classes of S01 to S05 as built and the customer classes of S06 and S07. The screens of the epic (the menu, the session-ended page, the idle notice) are stories of S10 and S12 and are not built here; the chat is a separate code base and is not built.

| Item | Value |
|---|---|
| Release | R5 (S09, S10) |
| Epic | EPIC-CUS-02 Session, menu and system states |
| Stories | US-CUS02-001, US-CUS02-002, US-CUS02-003, US-CUS02-004 |
| Cards | 27 (all back end): 001: 6, 002: 2, 003: 6, 004: 13 |
| New test cases | 44 (001: 10, 002: 15, 003: 8, 004: 11); 14 are security `S` tests (001: S01 to S03, 002: S01 to S04, 003: S01 to S03, 004: S01 to S04) |
| Tests carried forward | 2150 backend tests (281 files), 1 e2e test and 568 front-end tests (51 files) of S01 to S08; 100 of them `S` tests |
| Screens | none (the screens of the epic are in S10 and S12) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-02/SUBTASKS-US-CUS02-001` to `004`), shortened to their number. {blue}Which card makes a plain criterion pass is a suggestion of those documents.{/blue}

### US-CUS02-001 · Platform tells the screen who is signed in and the idle times

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-001-01 | AC-CUS-21-07 | Given the tenant has set an idle time and a notice time, when the session is read (API-AUTH-06), then the kiosk uses those values; given the tenant has set none, then it uses 90 seconds and 20 seconds. | TC-CUS02-001-J01 | TC-CUS02-001-P01 | BE-01, BE-03 |
| AC-US-CUS02-001-02 | AC-CUS-21-08 | Given a customer on a phone, when the tenant has set no different time, then the same idle time and notice time as on the kiosk apply; given the tenant has set a different time for phones, then that time applies on phones only. | TC-CUS02-001-J02 | TC-CUS02-001-P02 | BE-01, BE-03 |
| AC-US-CUS02-001-03 | AC-CUS-02-X-04 | Given the tenant changes the idle time or notice time, when a customer's next session is read (API-AUTH-06), then the new values are returned. | TC-CUS02-001-J03 | TC-CUS02-001-P03 | BE-01, BE-03 |
| AC-US-CUS02-001-04 | AC-SEC-CUS-21-03 | Given the idle time and notice time, when code needs them, then they are read from typed central configuration per tenant and not from a number written in the code or sent by the browser. | TC-CUS02-001-S01 (security) | - | BE-05 |
| AC-US-CUS02-001-05 | AC-SEC-CUS-02-X-01 | Given the session is read without a valid session, when the request is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-001-S02 (security) | - | BE-01 |
| AC-US-CUS02-001-06 | AC-SEC-CUS-20-04 | Given the session answer, when it is returned, then it carries the name but no mobile number, and it is marked as not to be stored by browsers or proxies. | TC-CUS02-001-S03 (security) | - | BE-02 |

Contract check: API-AUTH-06 by TC-CUS02-001-C06 on card ST-CUS02-001-BE-01.

### US-CUS02-002 · Platform ends the session and saves progress first

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-002-01 | AC-CUS-20-06 | Given the customer confirmed Exit session, when the end call arrives, then the session is ended on the server in the same way as the idle time-out and the access and refresh values stop working; the screen has already saved the progress (AC-CUS-02-X-06). | TC-CUS02-002-J01 | TC-CUS02-002-P01 | BE-01 |
| AC-US-CUS02-002-02 | AC-CUS-21-04 | Given the customer tapped Exit session in the notice, when the end call arrives, then the session ends at once on the server. | TC-CUS02-002-J02 | TC-CUS02-002-P02 | BE-01 |
| AC-US-CUS02-002-03 | AC-CUS-21-05 | Given the counter reached zero with no answer, when the end call arrives, then the session ends on the server in the same way. | TC-CUS02-002-J03 | TC-CUS02-002-P03 | BE-01 |
| AC-US-CUS02-002-04 | AC-CUS-21-10 | Given the server could not be reached when the counter reached zero, when the connection works again, then the end call is made again and succeeds once; a repeat has no second effect. | TC-CUS02-002-J04 | TC-CUS02-002-P04 | BE-01 |
| AC-US-CUS02-002-05 | AC-CUS-02-X-06 | Given a customer exits from the menu, from the notice or by the counter, when the session closes, then the end of the session is only accepted after the screen has saved the progress; nothing saved is removed by the end. | TC-CUS02-002-J05 | TC-CUS02-002-P05 | BE-01 |
| AC-US-CUS02-002-06 | AC-SEC-CUS-20-01 | Given a customer who ends the session from the menu, when the same access token or refresh value is used afterwards, then the server refuses it with the standard error and an audit entry for the session end exists. | TC-CUS02-002-S01 (security) | - | BE-01 |
| AC-US-CUS02-002-07 | AC-SEC-CUS-20-03 | Given Exit session is sent twice (double tap or retry with the same idempotency key), when the second request arrives, then it has no second effect and the customer still sees the session-ended result. | TC-CUS02-002-S02 (security) | - | BE-01 |
| AC-US-CUS02-002-08 | AC-SEC-CUS-22-02 | Given a session that has ended on one device, when the revoked token is used from another device, then it is refused; signing in again issues a new session value. | TC-CUS02-002-S03 (security) | - | BE-01 |
| AC-US-CUS02-002-09 | AC-SEC-CUS-22-03 | Given the end of a session is logged, when the log of the test run is scanned, then no mobile number or name appears in clear text. | TC-CUS02-002-S04 (security) | - | BE-02 |

Contract check: API-AUTH-05 by TC-CUS02-002-C05 on card ST-CUS02-002-BE-01.

### US-CUS02-003 · Platform ends a quiet session on its own and renews the token

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-003-01 | AC-CUS-02-X-05 | Given the session-cleanup job runs every 15 minutes, when it finds a session beyond the idle limit, then it ends it in the same way as the idle timeout. | TC-CUS02-003-J01 | TC-CUS02-003-P01 | BE-01, BE-02 |
| AC-US-CUS02-003-02 | AC-SEC-CUS-21-01 | Given a session that has been idle longer than the limit, when any request arrives with its token (even if the kiosk timer did not run), then the server refuses it with the standard error; the limit does not depend on the browser timer. | TC-CUS02-003-S01 (security) | - | BE-02 |
| AC-US-CUS02-003-03 | AC-SEC-CUS-21-02 | Given a session that ends by idle time-out, when it ends, then it is revoked, removed from the customer's active sessions and an audit entry with who, what, when and result is written. | TC-CUS02-003-S02 (security) | - | BE-06 |
| AC-US-CUS02-003-04 | AC-SEC-CUS-21-04 | Given the session service fails when the idle check is made, when the request is handled, then it is refused with the standard error and never allowed. | TC-CUS02-003-S03 (security) | - | BE-02 |
| {blue}AC-US-CUS02-003-05{/blue} | AC-CUS-21-01 | {blue}Given a signed-in customer on a kiosk, when 90 seconds pass without touch or voice, then the server side of the notice holds: the session is still valid for the notice time and is ended when that time has passed (the notice itself is shown by US-CUS02-008).{/blue} | TC-CUS02-003-J02 | TC-CUS02-003-P02 | BE-01, BE-02 |

Contract check: API-AUTH-04 by TC-CUS02-003-C04 on card ST-CUS02-003-BE-01.

### US-CUS02-004 · Platform returns my progress, scores and rewards on any device

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-004-01 | AC-CUS-02-X-02 | Given a customer's progress, scores and rewards, when they are stored, then each is held against the Customer ID inside the tenant and is not readable by another tenant. | TC-CUS02-004-J01 | TC-CUS02-004-P01 | BE-01, BE-03 |
| AC-US-CUS02-004-02 | AC-CUS-20-09 | Given the customer signs in on a second device, when My progress is asked for, then the same progress, scores and rewards as on the first device are returned. | TC-CUS02-004-J02 | TC-CUS02-004-P02 | BE-01, BE-03 |
| AC-US-CUS02-004-03 | AC-CUS-22-06 | Given the customer ended the session on a kiosk, when the same customer signs in on a phone, then the progress saved before the exit is returned and the next step is named. | TC-CUS02-004-J03 | TC-CUS02-004-P03 | BE-01, BE-03 |
| AC-US-CUS02-004-04 | AC-SEC-CUS-02-X-01 | Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-004-S01 (security) | - | BE-01 |
| AC-US-CUS02-004-05 | AC-SEC-CUS-02-X-02 | Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | TC-CUS02-004-S02 (security) | - | BE-03 |
| AC-US-CUS02-004-06 | AC-SEC-CUS-20-02 | Given a customer who changes the customer or tenant identifier in a progress or session request, when the request is sent, then only the signed-in customer's own record is returned or changed. | TC-CUS02-004-S03 (security) | - | BE-03 |
| AC-US-CUS02-004-07 | AC-SEC-CUS-02-X-05 | Given progress is read, when the data is stored and returned, then it is encrypted at rest and the read response marks it as not to be stored by browsers. | TC-CUS02-004-S04 (security) | - | BE-02 |

Contract check: API-PRG-02 by TC-CUS02-004-C02 on card ST-CUS02-004-BE-01.
## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md` (v0.1), slices 1 to 4. The sub-task documents are `docs/modules/CUS/subtasks/EPIC-CUS-02/SUBTASKS-US-CUS02-001-v0.1.md` to `-004-v0.1.md`.

Pseudo-code copied into `source-code/backend` by this `/prd` run (`copy_pseudo.py --target source-code --only backend/` once per story, default flat layout as in S03 to S08; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 25 copied files and for the 62 pseudo-code files of the LLD; `check_owasp.py --require` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS02-001 | 6 | none | none |
| US-CUS02-002 | 2 | none | none |
| US-CUS02-003 | 5 | none | 1: the session repository `contract.ts` of S03 (the card ST-CUS02-003-BE-05 adds `listIdleBefore` to it by hand) |
| US-CUS02-004 | 12 | none (no non-code file in the four stories) | 1: `tests/tenancy/tenancy-probe.ts` of S06 (the card ST-CUS02-004-BE-13 extends it by hand) |

The two "not overwritten" files gave the copy result REVIEW, as expected: the files exist and hold built code. The copied progress repository folder holds `contract.ts` only; its `database.ts` and `index.ts` come with card ST-CUS02-004-BE-05 (one B5 entry in `structure-allowlist.json` until then).

Flow of the stories, in one line each: a signed-in call passes RouteGuard, SessionGuard and the new CustomerIdleGuard (the idle limit is checked on every request on the server, never from the browser timer; the session service failing means refused); API-AUTH-06 reads the session with the tenant's idle and notice times (typed configuration, defaults 90 and 20 seconds); API-AUTH-04 renews the token pair by refresh rotation (a refresh value used twice ends the whole session); the idle sweep every 15 minutes ends sessions past the limit with an audit entry; API-AUTH-05 ends the session (revoked, cookies cleared, 204, a repeat has no second effect) and never touches saved progress; API-PRG-02 returns progress, scores, rewards and the certificate flag of the signed-in customer only, not cacheable, from a tenant-scoped table, with the stage, result and certificate systems of other epics behind ports.

## 4. Out of scope

- Every other story of the release plan, in particular US-CUS02-005 and 006 (progress saving and removal) and the three screen stories US-CUS02-009, 010 and 011 (S10), the menu and idle-notice screens (S12), and the stage, result and certificate systems that the ports of US-CUS02-004 stand in for (EPIC-CUS-03, EPIC-CUS-06, EPIC-CUS-07).
- The chat: a separate code base.
- Wiring: the Nest module that binds the controllers, the real database repositories and the permission names that a customer session carries; the names used by the routes are suggestions (see the DECISIONS-LOG).
- Real outside systems: no real database (repositories are the in-memory fakes plus the SQL text tested against a recording runner, as in S03 to S07), no cache, no key service. Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-02 (story number 000) | none exist | none needed |
| Platform classes: SessionGuard, RouteGuard, NoStoreInterceptor, ResponseMapper, SessionService, SessionEnd, SessionCookieWriter, RefreshRotation, AccessTokenService, IdempotencyInterceptor, FailClosedRunner, SecurityConfig, SessionExpiredException, RefreshReuseException, TransactionHelper, TenantContext, BaseModel, TenantPolicyBuilder, LogMasker | built (S01 to S05) | reused as built |
| Customer classes: CustomerSessionService (the end of a session, reason idle or exit), CustomerRepository, TenantSettingsPort and its fake | built (S06) | reused; the idle and exit calls go through the real service |
| Cards across the stories: CustomerIdleGuard (003-BE-02) for the controllers of 001 and 004; SessionSettingsProvider (001-BE-04) for IdleSessionPolicy (003-BE-04) | same sprint | built first, see the order of TASKS.md |
| Stage state, results (scores, rewards) and certificate state of US-CUS02-004 | TBD-Future (EPIC-CUS-03, 06, 07 not built) | three ports (StageStatePort, ResultsPort, CertificateStatePort) with in-memory fakes, as the cards say |
| Real database, cache, key service, Semgrep | no servers here | ports with in-memory fakes; hand checks |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 2150 backend tests of S01 to S08 (281 files), the 1 e2e test and the 568 front-end tests (51 files) must stay green (baseline of S09, Task 0); 100 of them are `S` tests (94 back end, 6 front end). Sources: `docs/releases/R4/sprints/S08/test-results/summary.md` (closing run `regression/2026-12-27_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S05 (R1 to R3) | the platform security classes and the staff and tenant stories | 191 | 1569 (63 `S`) | `source-code/backend`, `npm test` |
| S06, S07 (R3, R4) | US-CUS01-001 to 006 and 011 | 90 | 581 (31 `S`) | `source-code/backend`, `npm test` |
| S04 (R2) | US-PLT01-003 (front end part) | 7 | 72 (4 `S`, counted in the 63) | `source-code/frontend`, `npm run test:unit` |
| S08 (R4) | US-CUS01-007 to 010 | 44 | 496 (6 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **281 + 51** | **2150 + 568** (+1 e2e) | |

The release plan's "259 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. After S09 the back end shows 2150 plus the new tests of the 27 cards.

## 7. Test results folders

`docs/releases/R5/sprints/S09/test-results/` with `jest/` (the Vitest results of the back end: a red and a green run for each task), `security/` (the gate note of every task and the run of the 14 `S` tests) and `regression/` (baseline and closing). No screen, so no `e2e/` browser folder and no UX fidelity task. S09 does not close R5, so there is no release gate here; it is run by S10.

## 8. Tasks

See `TASKS.md` in this folder: 29 tasks (Task 0 baseline, 27 card tasks, closing regression and close).
