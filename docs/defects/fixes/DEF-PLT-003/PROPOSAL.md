# Fix proposal D · DEF-PLT-003: the back end does not use the libraries of the HLD

29 Dec 2026, sprint S20.6, release R10.5. **Waiting for the owner's review. Nothing is built.**

[TOC]

## 1. The fault

The HLD names libraries for validation, password hashing, tokens, logging and API documentation. None is installed; the back end has its own code for each, or (API documentation) nothing. The failing test `backend/tests/infra/backend-libraries.spec.ts` fails 12 times: six libraries not installed, six not used (`sprints/S20.6/test-results/unit/DEF-PLT-003-red.log`). It asks for use in the code, because the stack check reads only `package.json` and would pass on an install alone.

## 2. The five points you asked for

| # | Point | Answer |
|---|---|---|
| 1 | Existing password hashes and sessions | **Nobody is signed out and no password is reset.** The `argon2` library reads today's hash format and writes the same one, with the same cost (19 MiB, 2 passes, 1 lane), set explicitly because the library's defaults differ. Today's code also reads the library's hashes, so going back is safe. `@nestjs/jwt` accepts tokens issued today and, for the same claims, produces the same bytes. Session rows and refresh values do not change. Today there is nothing to move: the local database holds 0 password hashes, nothing is deployed, and no app offers staff password sign-in yet |
| 2 | Refused requests stay refused | Same status, code, message and field list. **No contract change.** The checks of section 4 are what make this true |
| 3 | API documentation page only in `local` | Mounted only when `APP_ENV` is `local` **and** `DOCS_ENABLED` is true. Stricter than today's start-up code, which would mount it anywhere but production. Production still refuses to start with `DOCS_ENABLED=true` |
| 4 | Logging masks at least what it masks today | The same masker (`LogMasker`) runs on the context and again on the whole finished line, and now also on the framework's own start-up and error messages, which are not masked today. pino's own `redact` is **not** used in its place: in the trial it leaked a nested password, a `Password` key and a token inside a message |
| 5 | No security test changes without your approval | One change is needed and it is **not made**: section 6 |

## 3. What replaces what

| Library | Replaces | Stays as it is |
|---|---|---|
| `class-validator`, `class-transformer` | The value checks inside `StrictValidationPipe`; the plain classes in the DTO files become decorated classes | The pipe's name and use in the controllers, its messages, its checks on the raw object |
| `argon2` | `crypto.argon2Sync` inside `PasswordHasher` | The hash format, cost and the dummy check for unknown accounts. `hash`, `verify` and `verifyDummy` become asynchronous, so hashing no longer blocks the process |
| `@nestjs/jwt` | The signing and signature check inside `AccessTokenService` | The service's interface; its exact-header, length, issued-at and claim checks. Refresh values stay random and stored as keyed hashes (they are not JWTs) |
| `nestjs-pino` (on `pino`) | The writing of lines inside `MaskedLogger`; the framework's default logger | `log`, `warn`, `error` and the line shape (`level`, `time`, `message`, `context`). Added: tenant id and request id when known. **pino's automatic request logging is off**, so headers and cookies are never logged |
| `@nestjs/swagger` | Nothing (there is no page today) | The page shows the committed contract files `docs/openapi/customer.v1.json` and `admin.v1.json`, on the customer and admin APIs. Nothing is generated from the code, so no contract can change |

Versions, exact: `class-validator` 0.15.1, `class-transformer` 0.5.1, `argon2` 0.45.3, `@nestjs/jwt` 12.0.6, `nestjs-pino` 5.3.2 (with `pino` 10.4.0, `pino-http` 11.0.0), `@nestjs/swagger` 12.2.0.

**Departure that stays:** the HLD says the OpenAPI file is "generated and committed". The files stay hand-kept contracts. Generating them from code would change them; that needs its own change request.

## 4. Two traps found in the trial, and how the design avoids them

Used in the ordinary way, `class-validator` would have **accepted two requests that are refused today**:

| Request | Today | class-validator alone | In the design |
|---|---|---|---|
| A 4-character field given 4 emoji (8 UTF-16 units) | refused, "Too long." | accepted | length is checked with our own decorator, on the same count as today |
| An extra field named `__proto__` or `constructor` | refused, "Unknown field." | accepted, field dropped | unknown fields are looked for on the raw object, before `class-transformer` sees it |

The same applies to formats: e-mail, UUID and date keep today's patterns, not the library's. Before the old checks are removed, a comparison test runs old and new over every DTO with the same hostile inputs and requires identical answers.

For tokens, the library alone would accept a different header and an issued-at time in the future. Our checks for both stay.

Guard tests are already written and pass today (`tests/api/backend-libraries-behaviour.spec.ts`, 15 tests): an old hash, an old token, seven refused tokens and six refused bodies. They must pass unchanged after the build.

## 5. What was tried

In a scratch folder, not in the project (deleted after):

| Trial | Result |
|---|---|
| Library verifies a hash made as today; today's pattern reads a library hash | both yes |
| Library verifies a token made as today; same claims give the same bytes | both yes |
| pino `redact` against three secrets | all three leaked |
| Swagger page serving `customer.v1.json` | 200, 31 paths |
| `npm audit --omit=dev` of the new packages | 0 findings |
| `argon2` ready-built for Alpine Linux (our image base) | present (`musl`); not run in a container |

**Not tried:** the decorated DTO classes end to end, and the logger inside a started app.

Also: `swagger-ui-dist` pulls `@scarf/scarf`, which reports installs to its maker. It will be switched off (`scarfSettings.enabled: false` in `package.json`).

## 6. Contracts and security tests

No contract change.

**Needs your approval.** The `argon2` library has no synchronous call, so tests that call the hasher must wait for it. Only `await` is added; every expected value stays the same.

| Test | Change |
|---|---|
| `tests/integration/plt01-008-secrets-and-tokens.security.int.ts` | 4 lines (44, 63, 64, 65): `await hasher.hash(...)`, `await hasher.verify(...)`. Without it, line 63 would pass without checking anything |
| `libs/common/src/services/password-hasher.service.spec.ts` (carries TC-PLT01-008-S01) | `await` on each call; the two "throws" checks become "rejects" |

No other security test changes. `plt01-002-input-checks` keeps using the pipe's rule form, which stays and is checked by the same new decorators.

One code risk that comes with this: `PasswordPolicy` checks password history with `.some(...)`. With an asynchronous check that would be always true. It will be rewritten as a loop; the existing history test in `plt01-009` catches it if not.

## 7. Choices for you

**Q1. Password hashing.**

| Choice | Effect |
|---|---|
| **A. Use `argon2` (proposed)** | Follows the HLD; non-blocking; needs the test change of section 6 |
| B. Keep Node's built-in argon2id and record a departure | No test change, no native package. The algorithm is already argon2id. Hashing keeps blocking the process, and Node marks the function as a release candidate |

**Q2. Validation.**

| Choice | Effect |
|---|---|
| **A. Decorated DTO classes (proposed)** | Follows the HLD ("class-validator DTOs"); about 26 DTO files change; needs the comparison test of section 4 |
| B. Keep our pipe and record a departure | No risk to what is refused. The HLD library stays unused |

## 8. Order of building, after your answer

1. Validation and API documentation (task 5).
2. Password hashing and tokens (task 6).
3. Logging (task 7).
4. Retest, then remove the six DEF-PLT-003 lines from `scripts/stack-known-failures.txt` (tasks 8 and 9).
