# Test results, Sprint S06 (release R3), closed 27 Dec 2026

Closing regression: `regression/2026-12-27_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`; `test-names.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-27_baseline/`.

## Closing figures

| Check | Baseline (before S06) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole backend) | 191 files, 1569 tests | 276 files, 2117 tests passed, 0 skipped, 0 failed | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the backend install) | 7 files, 72 tests | 7 files, 72 tests passed | pass |
| `npm run lint:structure` (back end) | pass, 5 listed (B5) | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit -p tsconfig.json` | 0 errors | 0 errors | pass |
| Semgrep, Docker, terraform validate and plan, Jenkins, a real database, cache, key service, mail or text message provider, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name, against `test-names.txt` of the baseline): all 1567 distinct baseline names are present and passed (the 1569 baseline tests use two names twice), missing 0, none skipped (`compare-with-baseline.txt`). 548 new backend tests in 85 new files and 3 files that gained tests; the 72 front-end tests are unchanged. Release figures: backend 1569 + 548 = 2117; front end 72; e2e 1. The one known flaky test of an earlier sprint (`SecureRandom > digits > spreads over all ten digits`, random by nature) passed in the closing run.

## Security (`S`) tests of the six stories: 31 of 31 real and green

| Story | Tests | Result |
|---|---|---|
| US-CUS01-001 | TC-CUS01-001-S01 to S03 (3) | pass |
| US-CUS01-002 | TC-CUS01-002-S01 to S06 (6) | pass |
| US-CUS01-003 | TC-CUS01-003-S01 to S05 (5) | pass |
| US-CUS01-004 | TC-CUS01-004-S01 to S05 (5) | pass |
| US-CUS01-005 | TC-CUS01-005-S01 to S09 (9) | pass |
| US-CUS01-011 | TC-CUS01-011-S01 to S03 (3), with P01 to P03 in the same file | pass |

Evidence: `security/cus01-S-tests-green.log` (the six security spec files run alone: 34 tests, the 31 `S` tests and 3 P tests). Each task has its own gate note `security/task<N>-security-gate.md` and its red run in `jest/task<N>-*-red.log`. With the 63 of R1 to S05 the project shows 94 `S` tests, all passing.

## New tests by story (all green)

| Story | New test files | New tests |
|---|---|---|
| US-CUS01-001 welcome entry (public route list, entry resolver, dealer token and kiosk ports, DTO, transformer, controller, `S` tests) | 13 | 69 |
| US-CUS01-002 consent (models, policy, repositories, cleaner, DTOs, transformers, service, seed, migration, controller, `S` tests) | 18 | 107 |
| US-CUS01-003 registration (customer, mobile policy, handle, resolver, hasher, cipher, service, DTO, transformer, controller, tenancy probe, `S` tests) | 20 | 136 |
| US-CUS01-004 one-time code (config, migration, model, rate limit, attempts policy, hasher, masker, service, controller, connector fake, threat note, alarm file, `S` tests) | 15 | 106 |
| US-CUS01-005 sign in (exceptions, session service, id generator, provisioner, verification, DTO, transformer, controller, journey e2e, `S` tests) | 12 | 80 |
| US-CUS01-011 text message delivery (template, send job, dead-letter step of the outbox, `S` and P tests) | 10 | 50 |
| Total | 88 | 548 |

(The 88 files are the 85 new files and 3 existing files that gained tests: the outbox dispatcher, the outbox processor and the code-rate-limited exception.)

## Ports and stand-ins used (no real part)

- Dealer token verifier, kiosk registration, tenant settings: `InMemoryDealerTokenVerifier`, `InMemoryKioskRegistration`, `InMemoryTenantSettings`.
- Repositories (consent notice and record, customer, registration, one-time code, session, outbox) as in-memory fakes plus SQL text through a recording runner; cache: memory fake; key service: fake; text message connector: `InMemoryTextMessage` behind `TextMessagePort`.
- The real tenant resolver, `HmacSigner`, `RateLimiter`, `AuditWriter`, `OutboxProcessor`, `SessionService` and the error filter are the real classes. The customer app module is still an empty module, so the public-route specs use a small stand-in interceptor for the tenant and the anonymous caller.

## Not done and why

- Semgrep is not run (decision L-38); the hand checks were run at every task and by the existing input-rule specs.
- No database, cache, key service, mail, text message provider, browser, Docker, Jenkins or terraform (the alarm file is checked as text; `terraform validate` and `plan` are not run). Row-level security and the migrations are tested as SQL text only.
- `next build` is not run; no screen is built in this sprint.
- The customer app module is not wired (controllers, guards, start order); the cookie-to-bearer request step is not built.
- The one-time code stays encrypted in the outbox payload after sending (the clear-payload method P-6 is not available yet).
- The threat note of US-CUS01-004 is written but its reviewer line is unsigned.
- The owner items are in `../DECISIONS-LOG.md`.
