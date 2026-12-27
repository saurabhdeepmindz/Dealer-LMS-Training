# Sub-tasks · US-PLT01-003 · Platform shows text as text and sends the project's browser protections with every response

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-003 · Platform shows text as text and sends the project's browser protections with every response |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 3; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 8 cards (2 BE, 6 FE) |
| Criteria | 4 (4 security) |
| Test closer | ST-PLT01-003-BE-02 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-003-01 | AC-SEC-PLT-15 | Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run. | - | `TC-PLT01-003-S01` (S01) | ST-PLT01-003-FE-01, ST-PLT01-003-FE-02 |
| AC-US-PLT01-003-02 | AC-SEC-PLT-27 | Given any response, when its headers are read, then the project's header set is present (content policy, no content-type guessing, frame protection, referrer policy, transport policy). | - | `TC-PLT01-003-S02` (S02) | ST-PLT01-003-FE-03, ST-PLT01-003-FE-04, ST-PLT01-003-BE-02 |
| AC-US-PLT01-003-03 | AC-SEC-PLT-28 | Given a request from an origin that is not on the allow-list, when it is made, then it is refused. | - | `TC-PLT01-003-S03` (S03) | ST-PLT01-003-FE-04, ST-PLT01-003-BE-01 |
| AC-US-PLT01-003-04 | AC-SEC-PLT-52 | Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a changed file is refused by the browser. | - | `TC-PLT01-003-S04` (S04) | ST-PLT01-003-FE-05, ST-PLT01-003-FE-06 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

No card of this story calls a class of another story of this epic.

## 4. Work order (test first)

Step 0: **ST-PLT01-003-BE-02** writes the placeholder for each security test of this story (TC-PLT01-003-S01, TC-PLT01-003-S02, TC-PLT01-003-S03, TC-PLT01-003-S04) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-003-FE-01 | TC-PLT01-003-S01 · `OutputEncoder.spec.tsx` | `OutputEncoder.tsx`: OutputEncoder |
| 2 | ST-PLT01-003-FE-02 | TC-PLT01-003-S01 | `eslint.config.mjs`: NoRawHtmlRule |
| 3 | ST-PLT01-003-FE-03 | TC-PLT01-003-S02 · `security-header-set.spec.ts` | `security-header-set.ts`: SecurityHeaderSet |
| 4 | ST-PLT01-003-FE-04 | TC-PLT01-003-S02, TC-PLT01-003-S03 · `proxy.spec.ts` | `proxy.ts`: ShellProxy |
| 5 | ST-PLT01-003-FE-05 | TC-PLT01-003-S04 · `sri-hashes.spec.ts` | `sri-hashes.ts`: SriHashes |
| 6 | ST-PLT01-003-FE-06 | TC-PLT01-003-S04 | `check-sri.cjs`: SriCheck |
| 7 | ST-PLT01-003-BE-01 | TC-PLT01-003-S03 · `cors-allow-list.service.spec.ts` | `cors-allow-list.service.ts`: CorsAllowList |
| 8 | ST-PLT01-003-BE-02 | TC-PLT01-003-S02 · `security-headers.interceptor.spec.ts` | `security-headers.interceptor.ts`: SecurityHeadersInterceptor |

## 5. The sub-tasks

### ST-PLT01-003-FE-01 · OutputEncoder

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx` (new file) |
| Classes and methods | OutputEncoder: render · story US-PLT01-003 · contract none (platform) |
| What to do | render: 1) Make the control true (A03 AC-SEC-PLT-15): Markup or script shown as text |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-003-S01`; unit test `OutputEncoder.spec.tsx` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx` |
| OWASP | A03 · AC-SEC-PLT-15 · Markup or script shown as text |
| HF reference | HF file: none (shell file, no screen); states: none; UX tests: none (shell file: the LLD lists no HF screen for it) |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-15), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-003-FE-02 · NoRawHtmlRule

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `frontend/eslint.config.mjs` (extend the existing file) |
| Classes and methods | NoRawHtmlRule: configure · story US-PLT01-003 · contract none (platform) |
| What to do | configure: 1) Make AC-SEC-PLT-15 true: Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-003-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/eslint.config.mjs` |
| HF reference | HF file: none (shell file, no screen); states: none; UX tests: none (shell file: the LLD lists no HF screen for it) |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-003-FE-03 · SecurityHeaderSet

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `frontend/src/lib/security/security-header-set.ts` (new file) |
| Classes and methods | SecurityHeaderSet: build · story US-PLT01-003 · contract none (platform) |
| What to do | build: 1) Make the control true (A05 AC-SEC-PLT-27): Header set on every response |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-003-S02`; unit test `security-header-set.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/lib/security/security-header-set.ts` |
| OWASP | A05 · AC-SEC-PLT-27 · Header set on every response |
| HF reference | HF file: none (shell file, no screen); states: none; UX tests: none (shell file: the LLD lists no HF screen for it) |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-27), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-003-FE-04 · ShellProxy

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/proxy.ts` (extend the existing file) |
| Classes and methods | ShellProxy: applyHeaders, checkOrigin · story US-PLT01-003 · contract none (platform) |
| What to do | applyHeaders: 1) Make a nonce per response. 2) Build the header set with SecurityHeaderSet.build. 3) Add it to the response.<br>checkOrigin: 1) Compare the Origin header of every state-changing request with CorsAllowList (same list as the API, from configuration); refuse with the standard error when it is not listed. |
| Depends on | ST-PLT01-003-FE-03 (SecurityHeaderSet.build) |
| Test first | `TC-PLT01-003-S02`, `TC-PLT01-003-S03`; unit test `proxy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/proxy.ts` |
| OWASP | A05 · AC-SEC-PLT-28 · Origin not on the list is refused |
| HF reference | HF file: none (shell file, no screen); states: none; UX tests: none (shell file: the LLD lists no HF screen for it) |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-003-S02, TC-PLT01-003-S03 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-28), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-003-FE-05 · SriHashes

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `frontend/src/lib/security/sri-hashes.ts` (new file) |
| Classes and methods | SriHashes: forUrl · story US-PLT01-003 · contract none (platform) |
| What to do | forUrl: 1) Make the control true (A08 AC-SEC-PLT-52): Cross-origin script and style carry a hash |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-003-S04`; unit test `sri-hashes.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/lib/security/sri-hashes.ts` |
| OWASP | A08 · AC-SEC-PLT-52 · Cross-origin script and style carry a hash |
| HF reference | HF file: none (shell file, no screen); states: none; UX tests: none (shell file: the LLD lists no HF screen for it) |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-52), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-003-FE-06 · SriCheck

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `frontend/scripts/check-sri.cjs` (new file) |
| Classes and methods | SriCheck: run · story US-PLT01-003 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-52 true: Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a changed file is refused by the browser. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-003-S04`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/scripts/check-sri.cjs` |
| HF reference | HF file: none (shell file, no screen); states: none; UX tests: none (shell file: the LLD lists no HF screen for it) |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-003-BE-01 · CorsAllowList

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/services/cors-allow-list.service.ts` (new file) |
| Classes and methods | CorsAllowList: isAllowed · story US-PLT01-003 · contract none (platform) |
| What to do | isAllowed: 1) Make AC-SEC-PLT-28 true: Given a request from an origin that is not on the allow-list, when it is made, then it is refused. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-003-S03`; unit test `cors-allow-list.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/cors-allow-list.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-003-BE-02 · SecurityHeadersInterceptor

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/interceptors/security-headers.interceptor.ts` (new file) |
| Classes and methods | SecurityHeadersInterceptor: intercept · story US-PLT01-003 · contract none (platform) |
| What to do | intercept: 1) Make AC-SEC-PLT-27 true: Given any response, when its headers are read, then the project's header set is present (content policy, no content-type guessing, frame protection, referrer policy, transport policy). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-003-S02`; unit test `security-headers.interceptor.spec.ts` beside the class; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/security-headers.interceptor.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-003-S02 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-003-S01, TC-PLT01-003-S02, TC-PLT01-003-S03, TC-PLT01-003-S04) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-003-FE-01 | AC-US-PLT01-003-01 (AC-SEC-PLT-15) | TC-PLT01-003-S01 | `frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx` | EPIC-PLT-01 section 6, slice 3, section 7a |
| ST-PLT01-003-FE-02 | AC-US-PLT01-003-01 (AC-SEC-PLT-15) | TC-PLT01-003-S01 | `frontend/eslint.config.mjs` | EPIC-PLT-01 section 6, slice 3 |
| ST-PLT01-003-FE-03 | AC-US-PLT01-003-02 (AC-SEC-PLT-27) | TC-PLT01-003-S02 | `frontend/src/lib/security/security-header-set.ts` | EPIC-PLT-01 section 6, slice 3, section 7a |
| ST-PLT01-003-FE-04 | AC-US-PLT01-003-02, AC-US-PLT01-003-03 (AC-SEC-PLT-27, AC-SEC-PLT-28) | TC-PLT01-003-S02, TC-PLT01-003-S03 | `frontend/src/proxy.ts` | EPIC-PLT-01 section 6, slice 3, section 7a |
| ST-PLT01-003-FE-05 | AC-US-PLT01-003-04 (AC-SEC-PLT-52) | TC-PLT01-003-S04 | `frontend/src/lib/security/sri-hashes.ts` | EPIC-PLT-01 section 6, slice 3, section 7a |
| ST-PLT01-003-FE-06 | AC-US-PLT01-003-04 (AC-SEC-PLT-52) | TC-PLT01-003-S04 | `frontend/scripts/check-sri.cjs` | EPIC-PLT-01 section 6, slice 3 |
| ST-PLT01-003-BE-01 | AC-US-PLT01-003-03 (AC-SEC-PLT-28) | TC-PLT01-003-S03 | `backend/libs/security/src/services/cors-allow-list.service.ts` | EPIC-PLT-01 section 6, slice 3 |
| ST-PLT01-003-BE-02 | AC-US-PLT01-003-02 (AC-SEC-PLT-27) | TC-PLT01-003-S02 | `backend/libs/security/src/interceptors/security-headers.interceptor.ts` | EPIC-PLT-01 section 6, slice 3 |

## 7. Rules for the developer

1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).
2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.
3. Keep each class within 250 lines and each method within 30 lines.
4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.
5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.
6. No secret, token, password or personal value in a log line, a test file or a message.
7. Call a platform class instead of writing the check again; settings come from `config/` only.

## 8. Open points

| Point | Suggested answer | Decision made |
|---|---|---|
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-003-BE-02 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
