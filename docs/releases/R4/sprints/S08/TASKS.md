# TASKS · Sprint S08 · Release R4 (customer epic EPIC-CUS-01: welcome, registration, consent and code screens; closes R4)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS01-007, 008, 009 and 010. The four stories call each other's cards (the welcome page needs the shared parts, the code page needs `useRequestCode` of the registration story, the feature door needs all four pages), so they cannot be split and are built whole (47 cards, oversize, accepted in the release plan). The cards are in one **build order**: the shared helpers and text of story 007 first, then the pieces of stories 008, 010 and 009 that the pages call, then the four pages (each page card holds the test pack of its story), then the four routes, and the feature door last. This differs from the order column of each sub-task document (which starts with the page card): the page card is built after the cards it calls, and its test pack is written, run red and then made green in its own task. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R4/sprints/S08/test-results/` (`jest/` holds the Vitest results of the front-end specs, `security/` the gate note of each task and the `S` test run, `regression/` the baseline and closing runs). Front-end specs live in `source-code/frontend/tests/unit/cus01/` and run with the vitest of the back-end install (`npm run test:unit`, no new package). S08 closes release R4, so the last task also runs the release gate.

Counts: 50 tasks = Task 0 baseline + Task 1 (HF stylesheet) + 47 card tasks (007: 22, 008: 10, 009: 6, 010: 9) + closing regression, release gate and close (Task 49).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` on the front end, `npm run lint:structure` in the back end and the front end, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes are reused (OutputEncoder of S04); the server is a port (a fetch function) with an in-memory fake. The chat is a separate code base and is not built here. Any text from the server or the address is shown through OutputEncoder.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S07: 2150 backend tests in 281 files, of which 94 are security `S` tests; `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end (72 tests in 7 files), plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 2150 backend tests and 72 front-end tests
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S08 holds no spec; the front-end `tsc` shows errors only in the copied skeletons (27 files).
  - Completed: 2026-12-27 - npm test 281 files / 2150 tests, npm run test:e2e 1 test, front end 7 files / 72 tests, lint:structure pass in back end and front end, audit 0 vulnerabilities, 0 skipped, back-end tsc 0 errors (front-end tsc 27 errors, all in the copied skeletons); equals the S07 closing run; saved in test-results/regression/2026-12-27_baseline/

- [x] Task 1: Port the HF customer stylesheet into the front end (write the test first, then the file) (P0)  [UX base, no card]
  - Story / criterion: US-CUS01-007 to 010 / supporting (the module had no ported HF stylesheet yet)
  - Tests first: a spec (`frontend/tests/unit/cus01/hf-stylesheet.spec.ts`) that checks every `cx-*` class the four HF pages use is defined in the ported file and that the colours come from tokens
  - Files: source-code/frontend/src/styles/customer.css (the tokens, `customer.css` and `customer-b.css` of the HF page set, joined); source-code/frontend/src/app/globals.css (one import line)
  - Pseudo-code: none (non-code file written by hand from `docs/HF-Mockups/HighFidelity/05-Customer/assets/`)
  - Acceptance: the spec passes; no tenant name or colour is written in the sheet except through the token variables (the tenant look sets them, F19).
  - Completed: 2026-12-27 - HF customer stylesheet ported into src/styles/customer.css (tokens and the cx-* rules, no colour written into a rule) and loaded by globals.css, with its spec (4 tests green: every cx-* class of the four HF pages is defined); red run first in jest/task1-hf-stylesheet-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Build AuthTypes in auth.types.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-07]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test auth-types.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/features/auth/types/auth.types.ts; spec source-code/frontend/tests/unit/cus01/auth-types.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/types/auth.types.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AuthTypes built: language, entry state and code error names, the answer types of API-AUTH-01, 02, 03, 08 and 09 and three shape checks (3 tests green); @status built; red run first in jest/task2-auth-types-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build AuthTextEn in auth.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-09]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test auth-text.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/resources/en/auth.ts; spec source-code/frontend/tests/unit/cus01/auth-text.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/resources/en/auth.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AuthTextEn built: every English text of the four screens keyed auth.<screen>.<key> (78 keys), the HF texts as drawn, no tenant name (3 tests green); red run first in jest/task3-auth-text-en-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build AuthTextHi in auth.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-10]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test auth-text.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/resources/hi/auth.ts; spec source-code/frontend/tests/unit/cus01/auth-text.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/resources/hi/auth.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AuthTextHi built: the same 78 keys and placeholders in Hindi, nothing left in English except three technical values (8 tests green incl. the English ones); red run first in jest/task4-auth-text-hi-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build LanguageStore in language.store.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-21]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test language-store.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/store/language.store.ts; spec source-code/frontend/tests/unit/cus01/language-store.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/language.store.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - LanguageStore built: set (en or hi only), current (address, then device, then English), subscribe, kept on the device (7 tests green); red run first in jest/task5-language-store-red.log; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build UseText in use-text.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-11]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test use-text.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/lib/use-text.ts; spec source-code/frontend/tests/unit/cus01/use-text.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/use-text.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - UseText built: translate, makeText, useText and useLanguage hooks, splitSlot; Hindi falls back to English and a missing key is reported once without data (7 tests green); red run first in jest/task6-use-text-red.log; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build IdempotencyKey in idempotency-key.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-13]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test idempotency-key.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/lib/idempotency-key.ts; spec source-code/frontend/tests/unit/cus01/idempotency-key.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/idempotency-key.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - IdempotencyKey built: create (random, 16 to 64 plain characters, the same key while the action is open) and release (7 tests green); red run first in jest/task7-idempotency-key-red.log; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build ApiClient in api-client.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-12]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test api-client.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/lib/api-client.ts; spec source-code/frontend/tests/unit/cus01/api-client.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/api-client.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - ApiClient built: get, post, put, patch with cookies, one Idempotency-Key per action, the standard error as ApiError, one token renewal on a 401, the session-ended handler (13 tests green); red run first in jest/task8-api-client-red.log; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build AddressMap in addressMap.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-22]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test address-map.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/constants/addressMap.ts; spec source-code/frontend/tests/unit/cus01/address-map.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/constants/addressMap.ts (the scaffold file already exists, so the copy did not overwrite it: the card extends it by hand from this path)
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AddressMap extended by hand from its pseudo-code: ROUTES for welcome, register, consent, code, home, menu and ended, routeWith for the address with encoded parameters; the scaffold exports kept (6 tests green); red run first in jest/task9-address-map-red.log; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build TenantProvider in tenant.provider.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-14]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test tenant-provider.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/providers/tenant.provider.tsx; spec source-code/frontend/tests/unit/cus01/tenant-provider.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/providers/tenant.provider.tsx
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - TenantProvider built: setLook (cleaned look, unsafe logo address dropped, safe theme variables), look (neutral before the entry answer), TenantProvider and useLook (12 tests green); red run first in jest/task10-tenant-provider-red.log; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build EntryApi in entry.service.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-05]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test entry-service.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/features/auth/services/entry.service.ts; spec source-code/frontend/tests/unit/cus01/entry-service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/entry.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - EntryApi built: resolve asks API-AUTH-09 through ApiClient and returns state, language, cleaned look and dealer name; an answer of another shape is refused (7 tests green); red run first in jest/task11-entry-service-red.log; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build ProfileApi in profile.service.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-06]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test profile-service.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/features/auth/services/profile.service.ts; spec source-code/frontend/tests/unit/cus01/profile-service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/profile.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - ProfileApi built: saveLanguage sends PATCH API-AUTH-10 with en or hi only and checks the answer (4 tests green); red run first in jest/task12-profile-service-red.log; gate in test-results/security/task12-security-gate.md

- [x] Task 13: Build useEntry in useEntry.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-04]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test use-entry.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/features/auth/hooks/useEntry.ts; spec source-code/frontend/tests/unit/cus01/use-entry.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useEntry.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - useEntry built: EntryQuery.query gives loading, resolved, inactive, unavailable (no token asks nothing) and error; the hook ignores a late answer after the screen closes (8 tests green); red run first in jest/task13-use-entry-red.log; gate in test-results/security/task13-security-gate.md

- [x] Task 14: Build ActionBar in ActionBar.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-19]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test action-bar.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/components/ui/ActionBar/ActionBar.tsx; spec source-code/frontend/tests/unit/cus01/action-bar.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/ActionBar/ActionBar.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - ActionBar built: primary and secondary button as the HF page draws them (a link for another screen, a button otherwise, disabled cannot be tapped, labels as plain text) (5 tests green); red run first in jest/task14-action-bar-red.log; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Build AlertBanner in AlertBanner.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-20]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test alert-banner.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/components/ui/AlertBanner/AlertBanner.tsx; spec source-code/frontend/tests/unit/cus01/alert-banner.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/AlertBanner/AlertBanner.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AlertBanner built: kind decides the colour class and the role, bold title, text through OutputEncoder, children for a bold name, action buttons under the box (9 tests green); red run first in jest/task15-alert-banner-red.log; gate in test-results/security/task15-security-gate.md

- [x] Task 16: Build AssistantGreeting in AssistantGreeting.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-18]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test assistant-greeting.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx; spec source-code/frontend/tests/unit/cus01/assistant-greeting.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AssistantGreeting built: full and compact form, assistant name and tenant label from the look, greeting through OutputEncoder, neutral name before the entry answer (5 tests green); red run first in jest/task16-assistant-greeting-red.log; gate in test-results/security/task16-security-gate.md

- [x] Task 17: Build LanguageSwitch in LanguageSwitch.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-17]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test language-switch.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx; spec source-code/frontend/tests/unit/cus01/language-switch.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - LanguageSwitch built: EN and Hindi buttons as the HF page draws them, chooseLanguage sets the LanguageStore (every text changes at once, no reload, no link) and tells the screen, which saves it with ProfileApi after sign-in (5 tests green; the English text table was re-written with the correct Hindi button text, with a test in auth-text.spec.ts); red run first in jest/task17-language-switch-red.log; gate in test-results/security/task17-security-gate.md

- [x] Task 18: Build CustomerHeader in CustomerHeader.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-16]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test customer-header.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx; spec source-code/frontend/tests/unit/cus01/customer-header.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - CustomerHeader built: tenant logo (safe address only) and programme name through OutputEncoder, LanguageSwitch and menu button on the right, back arrow when asked (6 tests green); red run first in jest/task18-customer-header-red.log; gate in test-results/security/task18-security-gate.md

- [x] Task 19: Build CustomerShell in CustomerShell.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-15]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test customer-shell.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/components/layout/CustomerShell/CustomerShell.tsx; spec source-code/frontend/tests/unit/cus01/customer-shell.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/layout/CustomerShell/CustomerShell.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - CustomerShell built: cx-app frame with CustomerHeader, the body and the idle-notice slot, the tenant look applied as variables, no tenant name in code (5 tests green); red run first in jest/task19-customer-shell-red.log; gate in test-results/security/task19-security-gate.md

- [x] Task 20: Build DealerLine in DealerLine.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-03]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test dealer-line.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx; spec source-code/frontend/tests/unit/cus01/dealer-line.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - DealerLine built: the dealer name from the entry shown as bold plain text in a read-only line (register and kiosk forms, English and Hindi); no input (6 tests green); red run first in jest/task20-dealer-line-red.log; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build RegistrationDraftStore in registration-draft.store.ts (write the test first, then the code) (P0)  [ST-CUS01-008-FE-10]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test registration-draft-store.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/store/registration-draft.store.ts; spec source-code/frontend/tests/unit/cus01/registration-draft-store.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/registration-draft.store.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - RegistrationDraftStore built: save (merge, known fields only), read (a copy), clear; kept for this tab only, damaged value ignored, memory fallback (10 tests green); red run first in jest/task21-registration-draft-store-red.log; gate in test-results/security/task21-security-gate.md

- [x] Task 22: Build RegisterSchema in registerSchema.ts (write the test first, then the code) (P0)  [ST-CUS01-008-FE-09]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test register-schema.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/features/auth/schemas/registerSchema.ts; spec source-code/frontend/tests/unit/cus01/register-schema.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/schemas/registerSchema.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - RegisterSchema built: parse checks name (2 to 80, letters only), number (ten digits, optional +91, sent as +91 and ten digits) and the agreement box, with the exact field messages and text keys; a wrong form returns no value (26 tests green); red run first in jest/task22-register-schema-red.log; gate in test-results/security/task22-security-gate.md

- [x] Task 23: Build RegistrationApi in registration.service.ts (write the test first, then the code) (P0)  [ST-CUS01-008-FE-07]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test registration-service.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/features/auth/services/registration.service.ts; spec source-code/frontend/tests/unit/cus01/registration-service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/registration.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - RegistrationApi built: register posts API-AUTH-01 through ApiClient (action register, learning record always true) and returns registrationId and alreadyRegistered (5 tests green); red run first in jest/task23-registration-service-red.log; gate in test-results/security/task23-security-gate.md

- [x] Task 24: Build CodeRequestApi in code-request.service.ts (write the test first, then the code) (P0)  [ST-CUS01-008-FE-08]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test code-request-service.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/features/auth/services/code-request.service.ts; spec source-code/frontend/tests/unit/cus01/code-request-service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/code-request.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - CodeRequestApi built: request posts API-AUTH-02 through ApiClient (action requestCode) and returns resendAfterSeconds and maskedMobile; an empty handle sends nothing (5 tests green); red run first in jest/task24-code-request-service-red.log; gate in test-results/security/task24-security-gate.md

- [x] Task 25: Build useRegister in useRegister.ts (write the test first, then the code) (P0)  [ST-CUS01-008-FE-05]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test use-register.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/features/auth/hooks/useRegister.ts; spec source-code/frontend/tests/unit/cus01/use-register.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useRegister.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - useRegister built: RegisterAction.submit sends one call for a double tap and returns the handle, the already-registered flag or the error; hook with busy (6 tests green); red run first in jest/task25-use-register-red.log; gate in test-results/security/task25-security-gate.md

- [x] Task 26: Build useRequestCode in useRequestCode.ts (write the test first, then the code) (P0)  [ST-CUS01-008-FE-06]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test use-request-code.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/features/auth/hooks/useRequestCode.ts; spec source-code/frontend/tests/unit/cus01/use-request-code.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useRequestCode.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - useRequestCode built: CodeSendAction.send returns sent, wait (429 with the seconds), send-failed (502, 503, 504, no network) or error, one call for a double tap; hook with busy (8 tests green); red run first in jest/task26-use-request-code-red.log; gate in test-results/security/task26-security-gate.md

- [x] Task 27: Build FormField in FormField.tsx (write the test first, then the code) (P0)  [ST-CUS01-008-FE-04]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test form-field.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/components/ui/FormField/FormField.tsx; spec source-code/frontend/tests/unit/cus01/form-field.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/FormField/FormField.tsx
  - HF reference: HF-CUS-02-registration-name-and-mobile-number.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - FormField built: label above the input, +91 prefix inside the box, hint or error with an id the input points at (role alert), read-only form, all text through React or OutputEncoder (6 tests green); red run first in jest/task27-form-field-red.log; gate in test-results/security/task27-security-gate.md

- [x] Task 28: Build AgreeCheck in AgreeCheck.tsx (write the test first, then the code) (P0)  [ST-CUS01-008-FE-03]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: unit test agree-check.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx; spec source-code/frontend/tests/unit/cus01/agree-check.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx
  - HF reference: HF-CUS-02-registration-name-and-mobile-number.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AgreeCheck built: the agreement box with its sentence and the link Read what you agree to, the tick and the link save the draft first, the error Please agree to continue in English and Hindi (7 tests green); red run first in jest/task28-agree-check-red.log; gate in test-results/security/task28-security-gate.md

- [x] Task 29: Build SessionStore in session.store.ts (write the test first, then the code) (P0)  [ST-CUS01-010-FE-09]
  - Story / criterion: US-CUS01-010 / supporting (no criterion of its own)
  - Tests first: unit test session-store.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-010)
  - Files: source-code/frontend/src/store/session.store.ts; spec source-code/frontend/tests/unit/cus01/session-store.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/session.store.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - SessionStore built: set keeps name, language, device kind and idle times only (no token, no id), clear forgets everything, a late answer after the end of the session sets nothing, kept for the tab only (9 tests green); red run first in jest/task29-session-store-red.log; gate in test-results/security/task29-security-gate.md

- [x] Task 30: Build CodeSchema in codeSchema.ts (write the test first, then the code) (P0)  [ST-CUS01-010-FE-08]
  - Story / criterion: US-CUS01-010 / AC-US-CUS01-010-11 (AC-SEC-CUS-04-08)
  - Tests first: TC-CUS01-010-S02; unit test code-schema.spec.ts
  - Files: source-code/frontend/src/features/auth/schemas/codeSchema.ts; spec source-code/frontend/tests/unit/cus01/code-schema.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/schemas/codeSchema.ts
  - Security: A03 · AC-SEC-CUS-04-08 · new · test TC-CUS01-010-S02
  - Acceptance: the security test of each criterion named in the Security line passes, and `@owasp <code> <criterion>` is in the class block; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - CodeSchema built: parse drops every non-digit and accepts exactly six ASCII digits (TC-CUS01-010-S02 passes: letters, markup, query text, other-script digits are refused and never sent) (24 tests green); @owasp A03 AC-SEC-CUS-04-08; red run first in jest/task30-code-schema-red.log; gate in test-results/security/task30-security-gate.md

- [x] Task 31: Build SignInApi in sign-in.service.ts (write the test first, then the code) (P0)  [ST-CUS01-010-FE-07]
  - Story / criterion: US-CUS01-010 / supporting (no criterion of its own)
  - Tests first: unit test sign-in-service.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-010)
  - Files: source-code/frontend/src/features/auth/services/sign-in.service.ts; spec source-code/frontend/tests/unit/cus01/sign-in-service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/sign-in.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - SignInApi built: verify posts API-AUTH-03 through ApiClient with six digits only and maps CODE_WRONG (tries left), CODE_EXPIRED, CODE_LOCKED (seconds left) and CODE_RATE_LIMITED to states; signed-in answer checked (10 tests green); red run first in jest/task31-sign-in-service-red.log; gate in test-results/security/task31-security-gate.md

- [x] Task 32: Build useVerifyCode in useVerifyCode.ts (write the test first, then the code) (P0)  [ST-CUS01-010-FE-05]
  - Story / criterion: US-CUS01-010 / supporting (no criterion of its own)
  - Tests first: unit test use-verify-code.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-010)
  - Files: source-code/frontend/src/features/auth/hooks/useVerifyCode.ts; spec source-code/frontend/tests/unit/cus01/use-verify-code.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useVerifyCode.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - useVerifyCode built: VerifyAction.submit sends one call for a double tap and returns the state of SignInApi or an error state without server text; hook with busy (8 tests green); red run first in jest/task32-use-verify-code-red.log; gate in test-results/security/task32-security-gate.md

- [x] Task 33: Build useCountdown in useCountdown.ts (write the test first, then the code) (P0)  [ST-CUS01-010-FE-06]
  - Story / criterion: US-CUS01-010 / supporting (no criterion of its own)
  - Tests first: unit test use-countdown.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-010)
  - Files: source-code/frontend/src/features/auth/hooks/useCountdown.ts; spec source-code/frontend/tests/unit/cus01/use-countdown.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useCountdown.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - useCountdown built: Countdown starts from the seconds given, counts by the clock (a slow timer is not late), stops at zero, cleans up its timer; exact at the limit; hook with restart (9 tests green); red run first in jest/task33-use-countdown-red.log; gate in test-results/security/task33-security-gate.md

- [x] Task 34: Build OtpBoxes in OtpBoxes.tsx (write the test first, then the code) (P0)  [ST-CUS01-010-FE-03]
  - Story / criterion: US-CUS01-010 / supporting (no criterion of its own)
  - Tests first: unit test otp-boxes.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-010)
  - Files: source-code/frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx; spec source-code/frontend/tests/unit/cus01/otp-boxes.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx
  - HF reference: HF-CUS-04-enter-the-code.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - OtpBoxes built: six numeric boxes as in HF-CUS-04 (main, expired, too many wrong); typing moves on, backspace goes back, paste keeps digits and fills; Hindi labels (21 tests green); red run first in jest/task34-otp-boxes-red.log; gate in test-results/security/task34-security-gate.md

- [x] Task 35: Build ResendLink in ResendLink.tsx (write the test first, then the code) (P0)  [ST-CUS01-010-FE-04]
  - Story / criterion: US-CUS01-010 / supporting (no criterion of its own)
  - Tests first: unit test resend-link.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-010)
  - Files: source-code/frontend/src/features/auth/components/ResendLink/ResendLink.tsx; spec source-code/frontend/tests/unit/cus01/resend-link.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ResendLink/ResendLink.tsx
  - HF reference: HF-CUS-04-enter-the-code.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - ResendLink built: countdown from resendAfterSeconds, not tappable until zero, one call per tap, restart on sent, hourly wait message in minutes; useCountdown no longer starts a timer while drawing on the server (20 tests green); red run first in jest/task35-resend-link-red.log; gate in test-results/security/task35-security-gate.md

- [x] Task 36: Build ConsentApi in consent.service.ts (write the test first, then the code) (P0)  [ST-CUS01-009-FE-06]
  - Story / criterion: US-CUS01-009 / supporting (no criterion of its own)
  - Tests first: unit test consent-service.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-009)
  - Files: source-code/frontend/src/features/auth/services/consent.service.ts; spec source-code/frontend/tests/unit/cus01/consent-service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/consent.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - ConsentApi built: notice GET API-AUTH-08 checked and cleaned, withdraw POST API-AUTH-07 with the two booleans (13 tests green); red run first in jest/task36-consent-service-red.log; gate in test-results/security/task36-security-gate.md

- [x] Task 37: Build useConsentNotice in useConsentNotice.ts (write the test first, then the code) (P0)  [ST-CUS01-009-FE-05]
  - Story / criterion: US-CUS01-009 / supporting (no criterion of its own)
  - Tests first: unit test use-consent-notice.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-009)
  - Files: source-code/frontend/src/features/auth/hooks/useConsentNotice.ts; spec source-code/frontend/tests/unit/cus01/use-consent-notice.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useConsentNotice.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - useConsentNotice built: ConsentNoticeQuery gives loaded or failed without server text; hook with reload (19 tests green); stray duplicate class note removed from consent.service; red run first in jest/task37-use-consent-notice-red.log; gate in test-results/security/task37-security-gate.md

- [x] Task 38: Build ConsentChoices in ConsentChoices.tsx (write the test first, then the code) (P0)  [ST-CUS01-009-FE-03]
  - Story / criterion: US-CUS01-009 / supporting (no criterion of its own)
  - Tests first: unit test consent-choices.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-009)
  - Files: source-code/frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx; spec source-code/frontend/tests/unit/cus01/consent-choices.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx
  - HF reference: HF-CUS-03-consent.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - ConsentChoices built: learning record ticked and locked, Messages and Improve the lessons toggled and kept in the draft, server texts as plain text (10 tests green); red run first in jest/task38-consent-choices-red.log; gate in test-results/security/task38-security-gate.md

- [x] Task 39: Build FullTextPanel in FullTextPanel.tsx (write the test first, then the code) (P0)  [ST-CUS01-009-FE-04]
  - Story / criterion: US-CUS01-009 / supporting (no criterion of its own)
  - Tests first: unit test full-text-panel.spec.tsx in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-009)
  - Files: source-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx; spec source-code/frontend/tests/unit/cus01/full-text-panel.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx
  - HF reference: HF-CUS-03-consent.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - FullTextPanel built: full text loaded on tap, one call for a double tap, failed state with Try again and Back to registration, plain-text paragraphs (10 tests green); red run first in jest/task39-full-text-panel-red.log; gate in test-results/security/task39-security-gate.md

- [x] Task 40: Build WelcomePage in WelcomePage.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-02]
  - Story / criterion: US-CUS01-007 / AC-US-CUS01-007-01 to AC-US-CUS01-007-07 (AC-SEC-CUS-01-03)
  - Tests first: TC-CUS01-007-J01 to J06, TC-CUS01-007-E01 to E06, TC-CUS01-007-S01, TC-CUS01-007-C09, TC-CUS01-007-C10; the test pack of the story in welcome-page.spec.tsx (J: markup of every state with English and Hindi text; E: the whole journey through the real hooks and services with an in-memory server; S and C as named; UX: the markup of each state against the HF page)
  - Files: source-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx; spec source-code/frontend/tests/unit/cus01/welcome-page.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx
  - Security: A03 · AC-SEC-CUS-01-03 · reuse OutputEncoder (ST-PLT01-003-FE-01) · test TC-CUS01-007-S01
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: the security test of each criterion named in the Security line passes, and `@owasp <code> <criterion>` is in the class block; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - UX: the UX cases of the screen (one per state, English and Hindi) are checked at markup level in this task; the pixel comparison at 390 px and 1440 px needs a browser and is not run (DECISIONS-LOG).
  - Completed: 2026-12-27 - WelcomePage built: view and screen, entry look applied, kiosk dealer box, inactive link without Get started, Hindi at once, plain-text rule for token, language and names, logo only from the cleaned look (29 tests green: J01-J06, E01-E06, S01, C09, C10, UX markup against HF); the entry call sends only dealerToken as the contract lists; red run first in jest/task40-welcome-page-red.log; gate in test-results/security/task40-security-gate.md

- [x] Task 41: Build RegisterPage in RegisterPage.tsx (write the test first, then the code) (P0)  [ST-CUS01-008-FE-02]
  - Story / criterion: US-CUS01-008 / AC-US-CUS01-008-01 to AC-US-CUS01-008-14 (AC-SEC-CUS-02-01, AC-SEC-CUS-02-04)
  - Tests first: TC-CUS01-008-J01 to J12, TC-CUS01-008-E01 to E12, TC-CUS01-008-S01, TC-CUS01-008-S02, TC-CUS01-008-C01, TC-CUS01-008-C02; the test pack of the story in register-page.spec.tsx (J: markup of every state with English and Hindi text; E: the whole journey through the real hooks and services with an in-memory server; S and C as named; UX: the markup of each state against the HF page)
  - Files: source-code/frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx; spec source-code/frontend/tests/unit/cus01/register-page.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx
  - Security: A03, A04 · AC-SEC-CUS-02-01, AC-SEC-CUS-02-04 · reuse OutputEncoder (A03), new (A04) · tests TC-CUS01-008-S01, TC-CUS01-008-S02
  - HF reference: HF-CUS-02-registration-name-and-mobile-number.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: the security test of each criterion named in the Security line passes, and `@owasp <code> <criterion>` is in the class block; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - UX: the UX cases of the screen (one per state, English and Hindi) are checked at markup level in this task; the pixel comparison at 390 px and 1440 px needs a browser and is not run (DECISIONS-LOG).
  - Completed: 2026-12-27 - RegisterPage built: RegisterFlow (fields, schema, register then code request, already-registered, text-message-failed, wait and failure states), RegisterView and screen; double tap sends one registration and one text message; draft kept for the consent round trip (46 tests green: J01-J12, E01-E12, S01, S02, C01, C02, UX markup against HF); red run first in jest/task41-register-page-red.log; gate in test-results/security/task41-security-gate.md

- [x] Task 42: Build ConsentPage in ConsentPage.tsx (write the test first, then the code) (P0)  [ST-CUS01-009-FE-02]
  - Story / criterion: US-CUS01-009 / AC-US-CUS01-009-01 to AC-US-CUS01-009-09 (AC-SEC-CUS-03-06)
  - Tests first: TC-CUS01-009-J01 to J08, TC-CUS01-009-E01 to E08, TC-CUS01-009-S01, TC-CUS01-009-C08; the test pack of the story in consent-page.spec.tsx (J: markup of every state with English and Hindi text; E: the whole journey through the real hooks and services with an in-memory server; S and C as named; UX: the markup of each state against the HF page)
  - Files: source-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx; spec source-code/frontend/tests/unit/cus01/consent-page.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx
  - Security: A03 · AC-SEC-CUS-03-06 · reuse OutputEncoder (ST-PLT01-003-FE-01) · test TC-CUS01-009-S01
  - HF reference: HF-CUS-03-consent.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: the security test of each criterion named in the Security line passes, and `@owasp <code> <criterion>` is in the class block; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - UX: the UX cases of the screen (one per state, English and Hindi) are checked at markup level in this task; the pixel comparison at 390 px and 1440 px needs a browser and is not run (DECISIONS-LOG).
  - Completed: 2026-12-27 - ConsentPage built: ConsentView and screen over useConsentNotice, ConsentChoices and FullTextPanel; choices kept in the draft and sent with the registration; notice text shown as plain text; FullTextPanel back link optional and expanded in the failed state; Hindi note aligned with the HF page (47 tests green: J01-J08, E01-E08, S01, C08, UX markup against HF); red run first in jest/task42-consent-page-red.log; gate in test-results/security/task42-security-gate.md

- [x] Task 43: Build CodePage in CodePage.tsx (write the test first, then the code) (P0)  [ST-CUS01-010-FE-02]
  - Story / criterion: US-CUS01-010 / AC-US-CUS01-010-01 to AC-US-CUS01-010-10 (AC-SEC-CUS-04-03)
  - Tests first: TC-CUS01-010-J01 to J09, TC-CUS01-010-E01 to E09, TC-CUS01-010-S01, TC-CUS01-010-C02, TC-CUS01-010-C03; the test pack of the story in code-page.spec.tsx (J: markup of every state with English and Hindi text; E: the whole journey through the real hooks and services with an in-memory server; S and C as named; UX: the markup of each state against the HF page)
  - Files: source-code/frontend/src/features/auth/components/CodePage/CodePage.tsx; spec source-code/frontend/tests/unit/cus01/code-page.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/CodePage/CodePage.tsx
  - Security: A07 · AC-SEC-CUS-04-03 · new · test TC-CUS01-010-S01
  - HF reference: HF-CUS-04-enter-the-code.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: the security test of each criterion named in the Security line passes, and `@owasp <code> <criterion>` is in the class block; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - UX: the UX cases of the screen (one per state, English and Hindi) are checked at markup level in this task; the pixel comparison at 390 px and 1440 px needs a browser and is not run (DECISIONS-LOG).
  - Completed: 2026-12-27 - CodePage built: CodeFlow (verify, wrong, expired, locked, new code, change number, session start, language saved after sign-in) with CodeView and screen; fixed text per code state; a customer without a registration is taken to registration (36 tests green: J01-J09, E01-E09, S01, C02, C03, UX markup against HF); red run first in jest/task43-code-page-red.log; gate in test-results/security/task43-security-gate.md

- [x] Task 44: Build WelcomeRoute in page.tsx (write the test first, then the code) (P0)  [ST-CUS01-007-FE-01]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: route test in routes.spec.tsx (the route renders its feature component inside CustomerShell and holds no logic; no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/app/(public)/page.tsx; spec source-code/frontend/tests/unit/cus01/routes.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/page.tsx
  - HF reference: HF-CUS-01-welcome.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - WelcomeRoute built: a server component that reads dealerToken and lang from the address and renders WelcomePage inside CustomerShell; the default scaffold page at the same address is removed; helper one() takes the first value of a repeated name (7 tests green); red run first in jest/task44-welcome-route-red.log; gate in test-results/security/task44-security-gate.md

- [x] Task 45: Build RegisterRoute in page.tsx (write the test first, then the code) (P0)  [ST-CUS01-008-FE-01]
  - Story / criterion: US-CUS01-008 / supporting (no criterion of its own)
  - Tests first: route test in routes.spec.tsx (the route renders its feature component inside CustomerShell and holds no logic; no case id of its own: it carries US-CUS01-008)
  - Files: source-code/frontend/src/app/(public)/register/page.tsx; spec source-code/frontend/tests/unit/cus01/routes.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/register/page.tsx
  - HF reference: HF-CUS-02-registration-name-and-mobile-number.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - RegisterRoute built: server component that reads dealerToken and lang from the address and renders RegisterPage inside CustomerShell with the welcome screen as the back link (12 tests green); red run first in jest/task45-register-route-red.log; gate in test-results/security/task45-security-gate.md

- [x] Task 46: Build ConsentRoute in page.tsx (write the test first, then the code) (P0)  [ST-CUS01-009-FE-01]
  - Story / criterion: US-CUS01-009 / supporting (no criterion of its own)
  - Tests first: route test in routes.spec.tsx (the route renders its feature component inside CustomerShell and holds no logic; no case id of its own: it carries US-CUS01-009)
  - Files: source-code/frontend/src/app/(public)/consent/page.tsx; spec source-code/frontend/tests/unit/cus01/routes.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/consent/page.tsx
  - HF reference: HF-CUS-03-consent.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - ConsentRoute built: server component that renders ConsentPage inside CustomerShell with registration as the back link (22 tests green); red run first in jest/task46-consent-route-red.log; gate in test-results/security/task46-security-gate.md

- [x] Task 47: Build CodeRoute in page.tsx (write the test first, then the code) (P0)  [ST-CUS01-010-FE-01]
  - Story / criterion: US-CUS01-010 / supporting (no criterion of its own)
  - Tests first: route test in routes.spec.tsx (the route renders its feature component inside CustomerShell and holds no logic; no case id of its own: it carries US-CUS01-010)
  - Files: source-code/frontend/src/app/(public)/code/page.tsx; spec source-code/frontend/tests/unit/cus01/routes.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/code/page.tsx
  - HF reference: HF-CUS-04-enter-the-code.html; the markup, class names (cx-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - CodeRoute built: server component that renders CodePage inside CustomerShell with registration as the back link (its file was committed with Task 46; the red run was taken against the skeleton of the PRD commit) (22 tests green); red run first in jest/task47-code-route-red.log; gate in test-results/security/task47-security-gate.md

- [x] Task 48: Build AuthFeatureDoor in index.ts (write the test first, then the code) (P0)  [ST-CUS01-007-FE-08]
  - Story / criterion: US-CUS01-007 / supporting (no criterion of its own)
  - Tests first: unit test auth-feature-door.spec.ts in frontend/tests/unit/cus01 (no case id of its own: it carries US-CUS01-007)
  - Files: source-code/frontend/src/features/auth/index.ts; spec source-code/frontend/tests/unit/cus01/auth-feature-door.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/index.ts (the scaffold file already exists, so the copy did not overwrite it: the card extends it by hand from this path)
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code `@status` goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-27 - AuthFeatureDoor built: the door exports the four screens, ConsentApi, ProfileApi and the answer types, and nothing from the inside (3 tests green); built before the four routes, which import through it (rule F7); red run first in jest/task48-auth-feature-door-red.log; gate in test-results/security/task48-security-gate.md

## Closing

- [x] Task 49: Regression, release gate and close: re-run the baseline set plus the new tests (the 83 new test cases of the four stories and the unit tests of the 47 cards), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; run the release gate of R4 (all earlier releases and the sprints of R4) and save it to `docs/releases/R4/test-results/regression/<date>_release/`; write `test-results/summary.md`, sections 4 and 5 of `docs/releases/R4/RELEASE.md` (result proposed: go, owner decides), the module test-results index and the rendered pages (P0)  [CLOSE]
  - Story / criterion: US-CUS01-007, 008, 009, 010
  - Tests first: none; the run is the test
  - Files: `docs/releases/R4/sprints/S08/test-results/summary.md`, `docs/releases/R4/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`
  - Acceptance: every baseline test (the 2150 backend and the 72 front-end tests of S01 to S07) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the project shows 100 `S` tests (94 plus 6); the release gate and the UX markup comparison are written into RELEASE.md and summary.md. The go / no-go is written as proposed: go, and the owner decides. Pipeline steps are not marked done.
  - Completed: 2026-12-27 - closing regression run (back end 281 files, 2150 tests; front end 51 files, 568 tests; names compared with the baseline, none missing), release gate of R4 written, summary, RELEASE.md sections 4 and 5 (proposed: go, owner decides), the test results index and the delivery status updated; logs in test-results/regression/2026-12-27_closing/ and docs/releases/R4/test-results/regression/2026-12-27_release/
