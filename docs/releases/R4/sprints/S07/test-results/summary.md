# Test results, Sprint S07 (release R4), closed 27 Dec 2026

Closing regression: `regression/2026-12-27_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`; `test-names.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-27_baseline/`.

## Closing figures

| Check | Baseline (before S07) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole backend) | 276 files, 2117 tests | 281 files, 2150 tests passed, 0 skipped, 0 failed | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the backend install) | 7 files, 72 tests | 7 files, 72 tests passed | pass |
| `npm run lint:structure` (back end) | pass, allow-list empty | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit -p tsconfig.json` | 0 errors | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, cache, key service, mail or text message provider, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name): all 2115 distinct baseline names (2117 tests; two names are used twice) are present and passed, missing 0, none skipped (`compare-with-baseline.txt`). 33 new backend tests in 5 new spec files; the 72 front-end tests are unchanged.

## New tests of US-CUS01-006 (all green)

| Card | Spec | Tests | Cases |
|---|---|---|---|
| ST-CUS01-006-BE-05 ProfileNotFoundException | `libs/identity/src/errors/profile-not-found.exception.spec.ts` | 3 | supporting |
| ST-CUS01-006-BE-04 CustomerProfileService | `libs/identity/src/services/customer-profile.service.spec.ts` | 9 | TC-CUS01-006-J01 |
| ST-CUS01-006-BE-02 ProfileLanguageDto | `apps/customer-api/src/dtos/identity/profile-language.dto.spec.ts` | 5 | supporting |
| ST-CUS01-006-BE-03 ProfileLanguageTransformer | `apps/customer-api/src/transformer/profile-language.transformer.spec.ts` | 3 | supporting |
| ST-CUS01-006-BE-01 ProfileController | `apps/customer-api/src/controllers/identity/profile.controller.spec.ts` | 13 | TC-CUS01-006-P01, TC-CUS01-006-C10 |
| Total | 5 files | 33 | J01, P01, C10 |

Security: the story has no `S` test (`sec_none`); the project still shows 94 `S` tests, all passing. Each task has its own gate note `security/task<N>-security-gate.md` and its red run in `jest/task<N>-*-red.log`.

## Ports and stand-ins used (no real part)

- Repository: `InMemoryCustomerRepository` (the SQL text of `setLanguage` was tested in S06); cache: memory fake; permission reader and token check: in-memory stand-ins inside the controller spec; the real route guard, idempotency interceptor, strict validation pipe, response mapper, tenant context interceptor, error filter and rate limit guard are used as built.

## Not done

- Semgrep (decision L-38), a real database, cache, key service, a browser, Docker, `next build`. The Nest module that wires the controller and the sign-in step that gives a customer session its permissions are not built (see the DECISIONS-LOG). No release gate: S07 does not close R4.
- Open owner items: the permission name `customer.profile.language`, the optional Idempotency-Key (see the DECISIONS-LOG).
