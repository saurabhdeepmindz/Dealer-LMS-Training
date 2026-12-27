# Sub-tasks · US-PLT01-002 · Platform accepts only well-formed input and treats hostile text as plain text

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-002 · Platform accepts only well-formed input and treats hostile text as plain text |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 2; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 8 cards (7 BE, 1 IN) |
| Criteria | 6 (6 security) |
| Test closer | ST-PLT01-002-IN-01 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-002-01 | AC-SEC-PLT-13 | Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | - | `TC-PLT01-002-S01` (S01) | ST-PLT01-002-BE-01, ST-PLT01-002-BE-07 |
| AC-US-PLT01-002-02 | AC-SEC-PLT-14 | Given hostile strings (quote, comment, statement separator) in any field or search, when they are sent, then they are treated as plain text and no query is altered. | - | `TC-PLT01-002-S02` (S02) | ST-PLT01-002-BE-05, ST-PLT01-002-IN-01 |
| AC-US-PLT01-002-03 | AC-SEC-PLT-17 | Given a sort or filter name that is not on the list, when it is sent, then it is refused. | - | `TC-PLT01-002-S03` (S03) | ST-PLT01-002-BE-02 |
| AC-US-PLT01-002-04 | AC-SEC-PLT-18 | Given a value with line-break characters in any field that is written to a response header, a log line or an e-mail header, when it is used, then the line breaks are removed or encoded and no extra header, log entry or e-mail recipient appears. | - | `TC-PLT01-002-S04` (S04) | ST-PLT01-002-BE-03 |
| AC-US-PLT01-002-05 | AC-SEC-PLT-19 | Given the code, when it is scanned, then no operating-system command is started from input and no shell is used; where a command is unavoidable, the arguments are fixed or whitelisted. | - | `TC-PLT01-002-S05` (S05) | ST-PLT01-002-BE-06, ST-PLT01-002-IN-01 |
| AC-US-PLT01-002-06 | AC-SEC-PLT-53 | Given input that is turned back into objects (files, messages, queue jobs), when it is read, then only plain data formats are accepted, with a schema, and no code or object type comes from the input. | - | `TC-PLT01-002-S06` (S06) | ST-PLT01-002-BE-04 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

No card of this story calls a class of another story of this epic.

## 4. Work order (test first)

Step 0: **ST-PLT01-002-IN-01** writes the placeholder for each security test of this story (TC-PLT01-002-S01, TC-PLT01-002-S02, TC-PLT01-002-S03, TC-PLT01-002-S04, TC-PLT01-002-S05, TC-PLT01-002-S06) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-002-BE-02 | TC-PLT01-002-S03 · `sort-filter-whitelist.service.spec.ts` | `sort-filter-whitelist.service.ts`: SortFilterWhitelist |
| 2 | ST-PLT01-002-BE-03 | TC-PLT01-002-S04 · `safe-header-value.service.spec.ts` | `safe-header-value.service.ts`: SafeHeaderValue |
| 3 | ST-PLT01-002-BE-01 | TC-PLT01-002-S01 · `strict-validation.pipe.spec.ts` | `strict-validation.pipe.ts`: StrictValidationPipe |
| 4 | ST-PLT01-002-BE-04 | TC-PLT01-002-S06 · `plain-data-reader.service.spec.ts` | `plain-data-reader.service.ts`: PlainDataReader |
| 5 | ST-PLT01-002-BE-05 | TC-PLT01-002-S02 · `search-term.util.spec.ts` | `search-term.util.ts`: SearchTerm |
| 6 | ST-PLT01-002-BE-06 | TC-PLT01-002-S05 · `safe-command.service.spec.ts` | `safe-command.service.ts`: SafeCommand |
| 7 | ST-PLT01-002-BE-07 | TC-PLT01-002-S01 · `validation-failed.exception.spec.ts` | `validation-failed.exception.ts`: ValidationFailedException |
| 8 | ST-PLT01-002-IN-01 | TC-PLT01-002-S02, TC-PLT01-002-S05 | `input-rules.yml`: SemgrepInputRules |

## 5. The sub-tasks

### ST-PLT01-002-BE-01 · StrictValidationPipe

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/pipes/strict-validation.pipe.ts` (new file) |
| Classes and methods | StrictValidationPipe: transform · story US-PLT01-002 · contract none (platform) |
| What to do | transform: 1) Parse the body, query and path as plain data against the DTO schema. 2) Refuse unknown fields and wrong type, length, format or range. 3) Collect every broken field into ValidationFailedException with the field names; save nothing. |
| Depends on | ST-PLT01-002-BE-03 (SafeHeaderValue.clean) |
| Test first | `TC-PLT01-002-S01`; unit test `strict-validation.pipe.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/pipes/strict-validation.pipe.ts` |
| OWASP | A03 · AC-SEC-PLT-13 · Wrong type, length, format or range refused naming the field; nothing saved |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-002-S01 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-13), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-002-BE-02 · SortFilterWhitelist

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/services/sort-filter-whitelist.service.ts` (new file) |
| Classes and methods | SortFilterWhitelist: assertSort, assertFilter · story US-PLT01-002 · contract none (platform) |
| What to do | assertSort: 1) Make the control true (A03 AC-SEC-PLT-17): Sort or filter name not on the list is refused<br>assertFilter: 1) Helper of SortFilterWhitelist.assertSort: do the part of the work its name says, as the steps of those methods need it (LLD slice 2). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-002-S03`; unit test `sort-filter-whitelist.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/sort-filter-whitelist.service.ts` |
| OWASP | A03 · AC-SEC-PLT-17 · Sort or filter name not on the list is refused |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-17), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-002-BE-03 · SafeHeaderValue

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/common/src/services/safe-header-value.service.ts` (new file) |
| Classes and methods | SafeHeaderValue: clean · story US-PLT01-002 · contract none (platform) |
| What to do | clean: 1) Make the control true (A03 AC-SEC-PLT-18): Line breaks removed from values going to headers, logs and e-mail headers |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-002-S04`; unit test `safe-header-value.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/safe-header-value.service.ts` |
| OWASP | A03 · AC-SEC-PLT-18 · Line breaks removed from values going to headers, logs and e-mail headers |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-18), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-002-BE-04 · PlainDataReader

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/services/plain-data-reader.service.ts` (new file) |
| Classes and methods | PlainDataReader: parse · story US-PLT01-002 · contract none (platform) |
| What to do | parse: 1) Accept only the plain formats (JSON, comma-separated, spreadsheet cells as text). 2) Refuse keys that name a type or code (for example prototype keys). 3) Check against the schema. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-002-S06`; unit test `plain-data-reader.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/plain-data-reader.service.ts` |
| OWASP | A08 · AC-SEC-PLT-53 · Only plain data formats with a schema read back into objects |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-53), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-002-BE-05 · SearchTerm

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/database/src/utils/search-term.util.ts` (new file) |
| Classes and methods | SearchTerm: toLikePattern · story US-PLT01-002 · contract none (platform) |
| What to do | toLikePattern: 1) Make AC-SEC-PLT-14 true: Given hostile strings (quote, comment, statement separator) in any field or search, when they are sent, then they are treated as plain text and no query is altered. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-002-S02`; unit test `search-term.util.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/utils/search-term.util.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-002-BE-06 · SafeCommand

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/common/src/services/safe-command.service.ts` (new file) |
| Classes and methods | SafeCommand: run · story US-PLT01-002 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-19 true: Given the code, when it is scanned, then no operating-system command is started from input and no shell is used; where a command is unavoidable, the arguments are fixed or whitelisted. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-002-S05`; unit test `safe-command.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/safe-command.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-002-BE-07 · ValidationFailedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/errors/validation-failed.exception.ts` (new file) |
| Classes and methods | ValidationFailedException: fields) · story US-PLT01-002 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-13 true: Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-002-S01`; unit test `validation-failed.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/validation-failed.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-002-IN-01 · SemgrepInputRules

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `infra/semgrep/input-rules.yml` (new file) |
| Classes and methods | SemgrepInputRules: noBuiltQuery, noShellCall, noUnsafeParse · story US-PLT01-002 · contract none (platform) |
| What to do | noBuiltQuery: 1) Make the control true (A03 AC-SEC-PLT-14): Hostile strings stay plain text; bound values, no built queries<br>noShellCall: 1) Make the control true (A03 AC-SEC-PLT-19): No operating-system command from input; fixed or listed arguments only<br>noUnsafeParse: 1) Helper of SemgrepInputRules.noBuiltQuery, SemgrepInputRules.noShellCall: do the part of the work its name says, as the steps of those methods need it (LLD slice 2). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-002-S02`, `TC-PLT01-002-S05`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/semgrep/input-rules.yml` |
| OWASP | A03 · AC-SEC-PLT-14 · Hostile strings stay plain text; bound values, no built queries<br>A03 · AC-SEC-PLT-19 · No operating-system command from input; fixed or listed arguments only |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-14; `S` test of AC-SEC-PLT-19), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. All security tests of the story (TC-PLT01-002-S01, TC-PLT01-002-S02, TC-PLT01-002-S03, TC-PLT01-002-S04, TC-PLT01-002-S05, TC-PLT01-002-S06) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-002-BE-01 | AC-US-PLT01-002-01 (AC-SEC-PLT-13) | TC-PLT01-002-S01 | `backend/libs/core/src/pipes/strict-validation.pipe.ts` | EPIC-PLT-01 section 6, slice 2, section 7a |
| ST-PLT01-002-BE-02 | AC-US-PLT01-002-03 (AC-SEC-PLT-17) | TC-PLT01-002-S03 | `backend/libs/core/src/services/sort-filter-whitelist.service.ts` | EPIC-PLT-01 section 6, slice 2, section 7a |
| ST-PLT01-002-BE-03 | AC-US-PLT01-002-04 (AC-SEC-PLT-18) | TC-PLT01-002-S04 | `backend/libs/common/src/services/safe-header-value.service.ts` | EPIC-PLT-01 section 6, slice 2, section 7a |
| ST-PLT01-002-BE-04 | AC-US-PLT01-002-06 (AC-SEC-PLT-53) | TC-PLT01-002-S06 | `backend/libs/core/src/services/plain-data-reader.service.ts` | EPIC-PLT-01 section 6, slice 2, section 7a |
| ST-PLT01-002-BE-05 | AC-US-PLT01-002-02 (AC-SEC-PLT-14) | TC-PLT01-002-S02 | `backend/libs/database/src/utils/search-term.util.ts` | EPIC-PLT-01 section 6, slice 2 |
| ST-PLT01-002-BE-06 | AC-US-PLT01-002-05 (AC-SEC-PLT-19) | TC-PLT01-002-S05 | `backend/libs/common/src/services/safe-command.service.ts` | EPIC-PLT-01 section 6, slice 2 |
| ST-PLT01-002-BE-07 | AC-US-PLT01-002-01 (AC-SEC-PLT-13) | TC-PLT01-002-S01 | `backend/libs/core/src/errors/validation-failed.exception.ts` | EPIC-PLT-01 section 6, slice 2 |
| ST-PLT01-002-IN-01 | AC-US-PLT01-002-02, AC-US-PLT01-002-05 (AC-SEC-PLT-14, AC-SEC-PLT-19) | TC-PLT01-002-S02, TC-PLT01-002-S05 | `infra/semgrep/input-rules.yml` | EPIC-PLT-01 section 6, slice 2, section 7a |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-002-IN-01 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
