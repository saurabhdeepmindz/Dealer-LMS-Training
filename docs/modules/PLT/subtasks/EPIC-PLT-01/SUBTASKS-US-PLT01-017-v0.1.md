# Sub-tasks · US-PLT01-017 · Platform accepts calls from outside systems only when their signature is valid and fresh

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-017 · Platform accepts calls from outside systems only when their signature is valid and fresh |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 17; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 4 cards (4 BE) |
| Criteria | 1 (1 security) |
| Test closer | ST-PLT01-017-BE-04 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-017-01 | AC-SEC-PLT-54 | Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused. | - | `TC-PLT01-017-S01` (S01) | ST-PLT01-017-BE-01, ST-PLT01-017-BE-02, ST-PLT01-017-BE-03, ST-PLT01-017-BE-04 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-004-BE-06 | HmacSigner | ST-PLT01-017-BE-01 |

## 4. Work order (test first)

Step 0: **ST-PLT01-017-BE-04** writes the placeholder for each security test of this story (TC-PLT01-017-S01) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-017-BE-02 | TC-PLT01-017-S01 · `replay-guard.service.spec.ts` | `replay-guard.service.ts`: ReplayGuard |
| 2 | ST-PLT01-017-BE-01 | TC-PLT01-017-S01 · `signature-verifier.service.spec.ts` | `signature-verifier.service.ts`: SignatureVerifier |
| 3 | ST-PLT01-017-BE-03 | TC-PLT01-017-S01 · `signature.guard.spec.ts` | `signature.guard.ts`: SignatureGuard |
| 4 | ST-PLT01-017-BE-04 | TC-PLT01-017-S01 · `bad-signature.exception.spec.ts` | `bad-signature.exception.ts`: BadSignatureException |

## 5. The sub-tasks

### ST-PLT01-017-BE-01 · SignatureVerifier

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/security/src/services/signature-verifier.service.ts` (new file) |
| Classes and methods | SignatureVerifier: verify · story US-PLT01-017 · contract none (platform) |
| What to do | verify: 1) Read the timestamp and signature headers. 2) Recompute with HmacSigner.sign over timestamp and body. 3) Compare in constant time. 4) Refuse when the age is above the limit (config). 5) ReplayGuard.checkAndRemember(callId) refuses a repeat. |
| Depends on | ST-PLT01-004-BE-06 (HmacSigner.sign); ST-PLT01-017-BE-02 (ReplayGuard.checkAndRemember) |
| Test first | `TC-PLT01-017-S01`; unit test `signature-verifier.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/signature-verifier.service.ts` |
| OWASP | A08 · AC-SEC-PLT-54 · Signature and age of inbound calls checked; repeat refused |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-54), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-017-BE-02 · ReplayGuard

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/services/replay-guard.service.ts` (new file) |
| Classes and methods | ReplayGuard: checkAndRemember · story US-PLT01-017 · contract none (platform) |
| What to do | checkAndRemember: 1) Make AC-SEC-PLT-54 true: Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-017-S01`; unit test `replay-guard.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/replay-guard.service.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-017-S01 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-017-BE-03 · SignatureGuard

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/guards/signature.guard.ts` (new file) |
| Classes and methods | SignatureGuard: canActivate · story US-PLT01-017 · contract none (platform) |
| What to do | canActivate: 1) Make AC-SEC-PLT-54 true: Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-017-S01`; unit test `signature.guard.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/signature.guard.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-017-S01 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-017-BE-04 · BadSignatureException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/errors/bad-signature.exception.ts` (new file) |
| Classes and methods | BadSignatureException: (401) · story US-PLT01-017 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-54 true: Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-017-S01`; unit test `bad-signature.exception.spec.ts` beside the class; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/bad-signature.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-017-S01) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-017-BE-01 | AC-US-PLT01-017-01 (AC-SEC-PLT-54) | TC-PLT01-017-S01 | `backend/libs/security/src/services/signature-verifier.service.ts` | EPIC-PLT-01 section 6, slice 17, section 7a |
| ST-PLT01-017-BE-02 | AC-US-PLT01-017-01 (AC-SEC-PLT-54) | TC-PLT01-017-S01 | `backend/libs/security/src/services/replay-guard.service.ts` | EPIC-PLT-01 section 6, slice 17 |
| ST-PLT01-017-BE-03 | AC-US-PLT01-017-01 (AC-SEC-PLT-54) | TC-PLT01-017-S01 | `backend/libs/security/src/guards/signature.guard.ts` | EPIC-PLT-01 section 6, slice 17 |
| ST-PLT01-017-BE-04 | AC-US-PLT01-017-01 (AC-SEC-PLT-54) | TC-PLT01-017-S01 | `backend/libs/security/src/errors/bad-signature.exception.ts` | EPIC-PLT-01 section 6, slice 17 |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-017-BE-04 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
