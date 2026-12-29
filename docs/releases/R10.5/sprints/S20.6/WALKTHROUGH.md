# WALKTHROUGH · Sprint S20.6 · Release R10.5 · Back-end libraries of the HLD

29 Dec 2026. DEF-PLT-003. Built as proposal D (accepted: `argon2`, decorated DTO classes). **Approved by the owner, merged into `main` and closed.** The full product image was **not built**: recorded as not checked, accepted by the owner.

[TOC]

## 1. The `await` changes in the security tests

Proposal D named two tests. Building showed that **five** need `await`; the proposal missed three. **You approved all five on 29 Dec 2026**, and `argon2` with them is merged into `sprint/S20.6`. Only `await` was added (and `async` where it needs it); no expected value changed.

| Test file | Change |
|---|---|
| `tests/integration/plt01-008-secrets-and-tokens.security.int.ts` | 4 lines |
| `libs/common/src/services/password-hasher.service.spec.ts` | each call; two "throws" become "rejects" |
| `libs/identity/src/models/credential.model.spec.ts` | 1 call |
| `libs/identity/src/services/password-policy.service.spec.ts` | 1 call, in the setup |
| `libs/identity/src/services/reset-link.service.spec.ts` | 1 check |

## 2. What was built

| Library | Where |
|---|---|
| `class-validator`, `class-transformer` | every value check of `StrictValidationPipe`; 16 request DTO files are decorated classes |
| `@nestjs/swagger` | `/api-docs` on the customer and admin APIs, showing the committed contract; `local` only |
| `@nestjs/jwt` | signing and signature check of access tokens |
| `nestjs-pino`, `pino` | every line of our logger, and now the framework's own messages |
| `argon2` | password hashing |

## 3. Your conditions

### 3.1 Every caller of hash, verify and verifyDummy

| Method | Caller | Test that a wrong or reused password is refused |
|---|---|---|
| `verify` | `PasswordPolicy.check` | every one of the three past passwords is refused |
| `hash` | `ResetLinkService.redeem` | the stored hash refuses a wrong password; a reused one is refused |
| `verifyDummy` | **none** (no staff sign-in service is built yet) | it refuses every password, its own dummy text included |

Tests: `backend/tests/api/password-callers.spec.ts`. Two of them were proved by breaking the product: verify always true, and the history check not awaited.

### 3.2 The lint rule

It is on: `typescript/no-misused-promises`, beside `no-floating-promises`, both errors. It catches a promise in `if`, `!`, `?:`, `&&`, `||`, `while`, and in `.some`, `.every`, `.filter`, `.find`. A test runs the lint on made-up mistakes (`tests/infra/lint-promises.spec.ts`).

Four places already broke the rule, none of them a fault: two database `where` callbacks and two job loops. They were rewritten; nothing was switched off.

**What it cannot catch:** a promise passed to a test's `expect(...)`. The rule covers the back end; the front end has no password code.

### 3.3 The changed checks fail when the expected result is wrong

24 broken variants, 24 failures, including line 63 of `plt01-008` both ways (expected result flipped; the same salt every time). Log: `test-results/unit/DEF-PLT-003-await-checks-fail-when-wrong.log`.

### 3.4 Hostile inputs, kept for good

`tests/api/validation-answers.spec.ts`: 5,600 inputs over 31 checks, with the answer for each. The answers were recorded from the old code before it was removed, and the new code gives the same ones.

### 3.5 Dependency audit and Alpine

| Check | Result |
|---|---|
| `npm audit --omit=dev` | 0 |
| `npm audit` | 5, development only, already DEF-PLT-004 |
| `argon2` in `node:24-alpine` (musl) | a hash made the old way verifies; a wrong password is refused; a new hash verifies |

The full product image was not built.

## 4. The five points of the proposal, as built

| Point | As built |
|---|---|
| Hashes and sessions | Old hashes verify; tokens are byte-identical. Nobody is signed out |
| Refusals | Same answers (3.4); no contract file changed |
| Documentation page | 200 in `local`; 404 in `test`, `staging`, `production` and with `DOCS_ENABLED=false` |
| Masking | Same masker; the framework's messages are now masked too |
| Security tests | Section 1 |

## 5. What differs from the proposal

| Difference | Why |
|---|---|
| The framework logger uses `nestjs-pino`'s classes without its module | the module adds request logging, which would carry headers and cookies |
| The request id is set once at the start-up gate | so the failure answer and the log lines share it |
| Framework messages are now JSON lines, not coloured text | one format |

## 6. See it yourself

In `source-code/backend`, with the database and cache up and your `.env` set as in the S20.2 walkthrough: `PORT=3101 npm run start:app customer-api`, then open `http://127.0.0.1:3101/api-docs`.

Run here on 29 Dec 2026 with a throwaway tenant: health 200, the page served 31 paths, a bad registration was refused naming each field.

## 7. Still open

- The HLD says the OpenAPI file is generated from the code. It stays hand-kept (proposal D, section 3).
- `swagger-ui-dist` carries an install reporter; it is switched off in `package.json`.

## 8. Closing checks

The full gate, twice, on the combined code (`argon2` included). Logs: `test-results/regression/2026-12-29_S20.6_close/`.

| Check | Run 1 | Run 2 |
|---|---|---|
| `check.sh` (includes the secret scan) | PASS | PASS |
| Back-end unit | 4,201 | 4,201 |
| Integration (PostgreSQL) | 252 | 252 |
| Front-end unit | 1,333 | 1,333 |
| Screen tests | 55 | 55 |
| End to end | 2 | 2 |
| HLD stack | 42 known, 0 new | 42 known, 0 new |

Front-end production build: passed once. semgrep: 0 findings on 59 files. gitleaks: no leaks. No file in `docs/openapi` changed.

**Not checked: the full product image was not built.** `argon2` was tried only in a plain `node:24-alpine` container.

