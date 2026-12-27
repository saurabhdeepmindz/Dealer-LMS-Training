# Sub-tasks · US-PLT01-010 · Platform ends sessions on time, rotates refresh values and ends every session in one shared way

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-010 · Platform ends sessions on time, rotates refresh values and ends every session in one shared way |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 10; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 12 cards (12 BE) |
| Criteria | 4 (4 security) |
| Test closer | ST-PLT01-010-BE-12 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-010-01 | AC-SEC-PLT-41 | Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. | - | `TC-PLT01-010-S01` (S01) | ST-PLT01-010-BE-01, ST-PLT01-010-BE-02, ST-PLT01-010-BE-05, ST-PLT01-010-BE-08, ST-PLT01-010-BE-09, ST-PLT01-010-BE-10, ST-PLT01-010-BE-12 |
| AC-US-PLT01-010-02 | AC-SEC-PLT-43 | Given a cookie that holds a session value, when it is set, then it is not readable by page scripts, is sent only over secure transport and is not sent on cross-site requests; and given a sign-in, when it succeeds, then a new session value is issued and the old one is no longer valid. | - | `TC-PLT01-010-S02` (S02) | ST-PLT01-010-BE-02, ST-PLT01-010-BE-07 |
| AC-US-PLT01-010-03 | AC-SEC-PLT-46 | Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse. | - | `TC-PLT01-010-S03` (S03) | ST-PLT01-010-BE-03, ST-PLT01-010-BE-04, ST-PLT01-010-BE-11, ST-PLT01-010-BE-12 |
| AC-US-PLT01-010-04 | AC-SEC-PLT-47 | Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by one shared function. | - | `TC-PLT01-010-S04` (S04) | ST-PLT01-010-BE-04, ST-PLT01-010-BE-06, ST-PLT01-010-BE-09 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-001-BE-12 | TenantPolicyBuilder | ST-PLT01-010-BE-12 |
| ST-PLT01-006-BE-01 | TransactionHelper | ST-PLT01-010-BE-06 |
| ST-PLT01-008-BE-03 | TokenFactory | ST-PLT01-010-BE-03 |
| ST-PLT01-012-BE-01 | AuditWriter | ST-PLT01-010-BE-06 |
| ST-PLT01-014-BE-01 | SecurityConfig | ST-PLT01-010-BE-02 |

## 4. Work order (test first)

Step 0: **ST-PLT01-010-BE-12** writes the placeholder for each security test of this story (TC-PLT01-010-S01, TC-PLT01-010-S02, TC-PLT01-010-S03, TC-PLT01-010-S04) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-010-BE-01 | TC-PLT01-010-S01 · `access-token.service.spec.ts` | `access-token.service.ts`: AccessTokenService |
| 2 | ST-PLT01-010-BE-02 | TC-PLT01-010-S01, TC-PLT01-010-S02 · `session.service.spec.ts` | `session.service.ts`: SessionService |
| 3 | ST-PLT01-010-BE-04 | TC-PLT01-010-S03, TC-PLT01-010-S04 · `contract.spec.ts` | `contract.ts`: SessionRepository |
| 4 | ST-PLT01-010-BE-05 | TC-PLT01-010-S01 · `session.model.spec.ts` | `session.model.ts`: Session |
| 5 | ST-PLT01-010-BE-06 | TC-PLT01-010-S04 · `session-end.service.spec.ts` | `session-end.service.ts`: SessionEnd |
| 6 | ST-PLT01-010-BE-03 | TC-PLT01-010-S03 · `refresh-rotation.service.spec.ts` | `refresh-rotation.service.ts`: RefreshRotation |
| 7 | ST-PLT01-010-BE-07 | TC-PLT01-010-S02 · `session-cookie.service.spec.ts` | `session-cookie.service.ts`: SessionCookieWriter |
| 8 | ST-PLT01-010-BE-08 | TC-PLT01-010-S01 · `session.guard.spec.ts` | `session.guard.ts`: SessionGuard |
| 9 | ST-PLT01-010-BE-09 | TC-PLT01-010-S01, TC-PLT01-010-S04 · `session-cleanup.service.spec.ts` | `session-cleanup.service.ts`: SessionCleanup |
| 10 | ST-PLT01-010-BE-10 | TC-PLT01-010-S01 · `session-expired.exception.spec.ts` | `session-expired.exception.ts`: SessionExpiredException |
| 11 | ST-PLT01-010-BE-11 | TC-PLT01-010-S03 · `refresh-reuse.exception.spec.ts` | `refresh-reuse.exception.ts`: RefreshReuseException |
| 12 | ST-PLT01-010-BE-12 | TC-PLT01-010-S01, TC-PLT01-010-S03 · `YYYYMMDDHHmm_create_session.spec.ts` | `YYYYMMDDHHmm_create_session.ts`: CreateSessionMigration |

## 5. The sub-tasks

### ST-PLT01-010-BE-01 · AccessTokenService

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/services/access-token.service.ts` (new file) |
| Classes and methods | AccessTokenService: issue, verify · story US-PLT01-010 · contract none (platform) |
| What to do | issue: 1) Make the control true (A07 AC-SEC-PLT-41): Idle and absolute limits; sign-out ends the session on the server; refresh rotated<br>verify: 1) Helper of AccessTokenService.issue: do the part of the work its name says, as the steps of those methods need it (LLD slice 10). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S01`; unit test `access-token.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/access-token.service.ts` |
| OWASP | A07 · AC-SEC-PLT-41 · Idle and absolute limits; sign-out ends the session on the server; refresh rotated |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S01 |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-41), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-010-BE-02 · SessionService

| Row | Content |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/session.service.ts` (new file) |
| Classes and methods | SessionService: issue, validate, touch, listActive · story US-PLT01-010 · contract none (platform) |
| What to do | issue: 1) Make the control true (A07 AC-SEC-PLT-43): Cookie flags (http-only, secure, same-site); new session value at sign-in<br>validate: 1) Refuse when the idle time or the absolute time has passed (limits from SecurityConfig); otherwise touch the last-seen time.<br>touch: 1) Make AC-SEC-PLT-41 true: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.<br>listActive: 1) Helper of SessionService.issue, SessionService.validate, SessionService.touch: do the part of the work its name says, as the steps of those methods need it (LLD slice 10). |
| Depends on | ST-PLT01-014-BE-01 (SecurityConfig.session) |
| Test first | `TC-PLT01-010-S01`, `TC-PLT01-010-S02`; unit test `session.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/session.service.ts` |
| OWASP | A07 · AC-SEC-PLT-43 · Cookie flags (http-only, secure, same-site); new session value at sign-in |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S01, TC-PLT01-010-S02 |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-43), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-010-BE-03 · RefreshRotation

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/refresh-rotation.service.ts` (new file) |
| Classes and methods | RefreshRotation: rotate · story US-PLT01-010 · contract none (platform) |
| What to do | rotate: 1) Hash the presented refresh value. 2) In one transaction lock the row (SessionRepository.lockByRefreshHash). 3) If it is already used, end the whole family (SessionEnd.end, reason reuse) and throw RefreshReuseException. 4) Otherwise mark it used, create the next value and a new access token. Two requests with the same value: the second waits on the lock, then sees used and is refused. |
| Depends on | ST-PLT01-010-BE-04 (SessionRepository.lockByRefreshHash); ST-PLT01-008-BE-03 (TokenFactory.create); ST-PLT01-010-BE-01 (AccessTokenService.issue); ST-PLT01-010-BE-06 (SessionEnd.end) |
| Test first | `TC-PLT01-010-S03`; unit test `refresh-rotation.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/refresh-rotation.service.ts` |
| OWASP | A07 · AC-SEC-PLT-46 · Same refresh value used twice: one wins, the other treated as reuse |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S03 |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-46), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-010-BE-04 · SessionRepository

| Row | Content |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/repositories/session/contract.ts` (new file) |
| Classes and methods | SessionRepository: insert, lockByRefreshHash, markUsed, revokeFamily, listActive · story US-PLT01-010 · contract none (platform) |
| What to do | insert: 1) Make AC-SEC-PLT-46 true: Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse. 2) Make AC-SEC-PLT-47 true: Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by ...<br>lockByRefreshHash: 1) Helper of SessionRepository.insert, SessionRepository.markUsed, SessionRepository.revokeFamily, SessionRepository.listActive: do the part of the work its name says, as the steps of those methods need it (LLD slice 10).<br>markUsed: 1) Helper of SessionRepository.insert, SessionRepository.lockByRefreshHash, SessionRepository.revokeFamily, SessionRepository.listActive: do the part of the work its name says, as the steps of those methods need it (LLD slice 10).<br>revokeFamily: 1) Helper of SessionRepository.insert, SessionRepository.lockByRefreshHash, SessionRepository.markUsed, SessionRepository.listActive: do the part of the work its name says, as the steps of those methods need it (LLD slice 10).<br>listActive: 1) Helper of SessionRepository.insert, SessionRepository.lockByRefreshHash, SessionRepository.markUsed, SessionRepository.revokeFamily: do the part of the work its name says, as the steps of those methods need it (LLD slice 10). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S03`, `TC-PLT01-010-S04`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/session/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S03, TC-PLT01-010-S04 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-010-BE-05 · Session

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/models/session.model.ts` (new file) |
| Classes and methods | Session: (model) · story US-PLT01-010 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-41 true: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S01`; unit test `session.model.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/session.model.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S01 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-010-BE-06 · SessionEnd

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/services/session-end.service.ts` (new file) |
| Classes and methods | SessionEnd: end · story US-PLT01-010 · contract none (platform) |
| What to do | end: 1) Revoke the session or family. 2) Remove it from the user's list. 3) Write the audit entry with the reason. 4) Clear the cookie on the next response. All three steps in one transaction through TransactionHelper.run. |
| Depends on | ST-PLT01-010-BE-04 (SessionRepository.revokeFamily); ST-PLT01-012-BE-01 (AuditWriter.record); ST-PLT01-006-BE-01 (TransactionHelper.run) |
| Test first | `TC-PLT01-010-S04`; unit test `session-end.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/session-end.service.ts` |
| OWASP | A07 · AC-SEC-PLT-47 · Every session end is revoked, listed out and audited through one function |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S04 |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-47), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-010-BE-07 · SessionCookieWriter

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/security/src/services/session-cookie.service.ts` (new file) |
| Classes and methods | SessionCookieWriter: write, clear · story US-PLT01-010 · contract none (platform) |
| What to do | write: 1) Make AC-SEC-PLT-43 true: Given a cookie that holds a session value, when it is set, then it is not readable by page scripts, is sent only over secure transport and is not sent on cross-site requests ...<br>clear: 1) Helper of SessionCookieWriter.write: do the part of the work its name says, as the steps of those methods need it (LLD slice 10). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S02`; unit test `session-cookie.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/session-cookie.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-010-BE-08 · SessionGuard

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/guards/session.guard.ts` (new file) |
| Classes and methods | SessionGuard: canActivate · story US-PLT01-010 · contract none (platform) |
| What to do | canActivate: 1) Make AC-SEC-PLT-41 true: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S01`; unit test `session.guard.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/session.guard.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-010-S01 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S01 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-010-BE-09 · SessionCleanup

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/apps/scheduler-job/src/services/session-cleanup.service.ts` (new file) |
| Classes and methods | SessionCleanup: run · story US-PLT01-010 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-41 true: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. 2) Make AC-SEC-PLT-47 true: Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by ... |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S01`, `TC-PLT01-010-S04`; unit test `session-cleanup.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/scheduler-job/src/services/session-cleanup.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S01, TC-PLT01-010-S04 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-010-BE-10 · SessionExpiredException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/session-expired.exception.ts` (new file) |
| Classes and methods | SessionExpiredException: (401) · story US-PLT01-010 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-41 true: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S01`; unit test `session-expired.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/session-expired.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S01 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-010-BE-11 · RefreshReuseException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/refresh-reuse.exception.ts` (new file) |
| Classes and methods | RefreshReuseException: (401) · story US-PLT01-010 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-46 true: Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-010-S03`; unit test `refresh-reuse.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/refresh-reuse.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-010-BE-12 · CreateSessionMigration

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_session.ts` (new file) |
| Classes and methods | CreateSessionMigration: up, down · story US-PLT01-010 · contract none (platform) |
| What to do | up: 1) Create table session (owner libs/identity): id, tenant_id, owner_id, family_id, refresh_hash, status (active, used, revoked), issued_at, last_seen_at, absolute_expires_at, ended_reason. Rule: One row per refresh value; the family is the sign-in 2) Add the tenant row-level policy with TenantPolicyBuilder.apply for session when it has a tenant column. 3) Make AC-SEC-PLT-41 true: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. 4) Make AC-SEC-PLT-46 true: Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse.<br>down: 1) Drop table session (the reverse of up, in the reverse order). |
| Depends on | ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply) |
| Test first | `TC-PLT01-010-S01`, `TC-PLT01-010-S03`; unit test `YYYYMMDDHHmm_create_session.spec.ts` beside the class; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_session.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-010-S01, TC-PLT01-010-S03 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-010-S01, TC-PLT01-010-S02, TC-PLT01-010-S03, TC-PLT01-010-S04) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-010-BE-01 | AC-US-PLT01-010-01 (AC-SEC-PLT-41) | TC-PLT01-010-S01 | `backend/libs/core/src/services/access-token.service.ts` | EPIC-PLT-01 section 6, slice 10, section 7a |
| ST-PLT01-010-BE-02 | AC-US-PLT01-010-01, AC-US-PLT01-010-02 (AC-SEC-PLT-41, AC-SEC-PLT-43) | TC-PLT01-010-S01, TC-PLT01-010-S02 | `backend/libs/identity/src/services/session.service.ts` | EPIC-PLT-01 section 6, slice 10, section 7a |
| ST-PLT01-010-BE-03 | AC-US-PLT01-010-03 (AC-SEC-PLT-46) | TC-PLT01-010-S03 | `backend/libs/identity/src/services/refresh-rotation.service.ts` | EPIC-PLT-01 section 6, slice 10, section 7a |
| ST-PLT01-010-BE-04 | AC-US-PLT01-010-03, AC-US-PLT01-010-04 (AC-SEC-PLT-46, AC-SEC-PLT-47) | TC-PLT01-010-S03, TC-PLT01-010-S04 | `backend/libs/identity/src/repositories/session/contract.ts` | EPIC-PLT-01 section 6, slice 10 |
| ST-PLT01-010-BE-05 | AC-US-PLT01-010-01 (AC-SEC-PLT-41) | TC-PLT01-010-S01 | `backend/libs/identity/src/models/session.model.ts` | EPIC-PLT-01 section 6, slice 10 |
| ST-PLT01-010-BE-06 | AC-US-PLT01-010-04 (AC-SEC-PLT-47) | TC-PLT01-010-S04 | `backend/libs/core/src/services/session-end.service.ts` | EPIC-PLT-01 section 6, slice 10, section 7a |
| ST-PLT01-010-BE-07 | AC-US-PLT01-010-02 (AC-SEC-PLT-43) | TC-PLT01-010-S02 | `backend/libs/security/src/services/session-cookie.service.ts` | EPIC-PLT-01 section 6, slice 10 |
| ST-PLT01-010-BE-08 | AC-US-PLT01-010-01 (AC-SEC-PLT-41) | TC-PLT01-010-S01 | `backend/libs/security/src/guards/session.guard.ts` | EPIC-PLT-01 section 6, slice 10 |
| ST-PLT01-010-BE-09 | AC-US-PLT01-010-01, AC-US-PLT01-010-04 (AC-SEC-PLT-41, AC-SEC-PLT-47) | TC-PLT01-010-S01, TC-PLT01-010-S04 | `backend/apps/scheduler-job/src/services/session-cleanup.service.ts` | EPIC-PLT-01 section 6, slice 10 |
| ST-PLT01-010-BE-10 | AC-US-PLT01-010-01 (AC-SEC-PLT-41) | TC-PLT01-010-S01 | `backend/libs/identity/src/errors/session-expired.exception.ts` | EPIC-PLT-01 section 6, slice 10 |
| ST-PLT01-010-BE-11 | AC-US-PLT01-010-03 (AC-SEC-PLT-46) | TC-PLT01-010-S03 | `backend/libs/identity/src/errors/refresh-reuse.exception.ts` | EPIC-PLT-01 section 6, slice 10 |
| ST-PLT01-010-BE-12 | AC-US-PLT01-010-01, AC-US-PLT01-010-03 (AC-SEC-PLT-41, AC-SEC-PLT-46) | TC-PLT01-010-S01, TC-PLT01-010-S03 | `backend/migrations/YYYYMMDDHHmm_create_session.ts` | EPIC-PLT-01 section 6, slice 10 |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-010-BE-12 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
