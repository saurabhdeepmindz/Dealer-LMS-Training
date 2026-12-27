# Security test cases - EPIC-PLT-01 Security Baseline (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-PLT-01 Security Baseline |
| Security cases (S) | 62 in 17 stories |
| Cases by OWASP tag | A01 5, A02 7, A03 7, A04 7, A05 7, A06 5, A07 9, A08 7, A09 5, A10 3 |
| Cases by layer | Configuration check 8, Jest unit 4, Pipeline scan 10, Playwright 2, Review record 3, pytest API 35 |
| Cases that need the real environment or the pipeline | 18 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 1 (reasons in section 3) |
| Routes in the sweep | 0 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-PLT01-001 Platform refuses callers without the right, and keeps every tenant's records apart

Type BE | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-001-S01 | AC-SEC-PLT-01 (AC-US-PLT01-001-01): Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. | `@owasp A01 AC-SEC-PLT-01  (Refuse any protected route when the caller lacks the right)` | 1. Call it as hero-admin instead of pipeline or tool run (no user session); call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-001-S02 | AC-SEC-PLT-02 (AC-US-PLT01-001-02): Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed. | `@owasp A01 AC-SEC-PLT-02  (Another user's or unit's record is never returned or changed (tenant and unit filter plus)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. send a body or query field that names another tenant or dealer. | 401 UNAUTHORIZED and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-001-S03 | AC-SEC-PLT-03 (AC-US-PLT01-001-03): Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | `@owasp A01 AC-SEC-PLT-03  (Same permission check on the API as on the screen)` | 1. Call it as hero-admin instead of pipeline or tool run (no user session); call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-001-S04 | AC-SEC-PLT-04 (AC-US-PLT01-001-04): Given an item that waits for a named holder, when someone else tries to act on it, then it is refused and logged. | `@owasp A01 AC-SEC-PLT-04  (Item waiting for a named holder: others refused and logged)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-001-S05 | AC-SEC-PLT-05 (AC-US-PLT01-001-05): Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when. | `@owasp A01 AC-SEC-PLT-05  (New rights apply on the next request)` | 1. Call it as hero-admin instead of pipeline or tool run (no user session); call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-001-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session); wrong role: hero-admin | ST-PLT01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-001-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-001-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session); wrong role: hero-admin | ST-PLT01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-001-S04 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-001-S05 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session); wrong role: hero-admin | ST-PLT01-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Refuse any protected route when the caller lacks the right; written public list; refusal logged | RouteGuard.canActivate | ST-PLT01-001-BE-01 | AC-SEC-PLT-01 | TC-PLT01-001-S01 |
| A01 | Another user's or unit's record is never returned or changed (tenant and unit filter plus row-level security) | BaseModel.forTenant | ST-PLT01-001-BE-10 | AC-SEC-PLT-02 | TC-PLT01-001-S02 |
| A01 | Same permission check on the API as on the screen; hidden button does not protect | RouteGuard.canActivate | ST-PLT01-001-BE-01 | AC-SEC-PLT-03 | TC-PLT01-001-S03 |
| A01 | Item waiting for a named holder: others refused and logged | HolderPolicy.assertHolder | ST-PLT01-001-BE-05 | AC-SEC-PLT-04 | TC-PLT01-001-S04 |
| A01 | New rights apply on the next request; change written to the audit log | PermissionResolver.resolve | ST-PLT01-001-BE-04 | AC-SEC-PLT-05 | TC-PLT01-001-S05 |

### US-PLT01-002 Platform accepts only well-formed input and treats hostile text as plain text

Type BE | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-002-S01 | AC-SEC-PLT-13 (AC-US-PLT01-002-01): Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | `@owasp A03 AC-SEC-PLT-13  (Wrong type, length, format or range refused naming the field)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-002-S02 | AC-SEC-PLT-14 (AC-US-PLT01-002-02): Given hostile strings (quote, comment, statement separator) in any field or search, when they are sent, then they are treated as plain text and no query is altered. | `@owasp A03 AC-SEC-PLT-14  (Hostile strings stay plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-002-S03 | AC-SEC-PLT-17 (AC-US-PLT01-002-03): Given a sort or filter name that is not on the list, when it is sent, then it is refused. | `@owasp A03 AC-SEC-PLT-17  (Sort or filter name not on the list is refused)` | 1. Send a sort or filter name that is not on the list, and a page size over the limit.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming the field, nothing returned; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-002-S04 | AC-SEC-PLT-18 (AC-US-PLT01-002-04): Given a value with line-break characters in any field that is written to a response header, a log line or an e-mail header, when it is used, then the line breaks are removed or encoded and no extra header, log entry or e-mail recipient appears. | `@owasp A03 AC-SEC-PLT-18  (Line breaks removed from values going to headers, logs and e-mail headers)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-002-S05 | AC-SEC-PLT-19 (AC-US-PLT01-002-05): Given the code, when it is scanned, then no operating-system command is started from input and no shell is used; where a command is unavoidable, the arguments are fixed or whitelisted. | `@owasp A03 AC-SEC-PLT-19  (No operating-system command from input)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-002-S06 | AC-SEC-PLT-53 (AC-US-PLT01-002-06): Given input that is turned back into objects (files, messages, queue jobs), when it is read, then only plain data formats are accepted, with a schema, and no code or object type comes from the input. | `@owasp A08 AC-SEC-PLT-53  (Only plain data formats with a schema read back into objects)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-002-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-002-S02 | pytest API | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-002-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-002-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-002-S04 | pytest API | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-002-S05 | Pipeline scan | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-002-IN-01 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |
| TC-PLT01-002-S06 | Pipeline scan | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-002-BE-04 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |

Controls the LLD lists for US-PLT01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Wrong type, length, format or range refused naming the field; nothing saved | StrictValidationPipe.transform | ST-PLT01-002-BE-01 | AC-SEC-PLT-13 | TC-PLT01-002-S01 |
| A03 | Hostile strings stay plain text; bound values, no built queries | SemgrepInputRules.noBuiltQuery | ST-PLT01-002-IN-01 | AC-SEC-PLT-14 | TC-PLT01-002-S02 |
| A03 | Sort or filter name not on the list is refused | SortFilterWhitelist.assertSort | ST-PLT01-002-BE-02 | AC-SEC-PLT-17 | TC-PLT01-002-S03 |
| A03 | Line breaks removed from values going to headers, logs and e-mail headers | SafeHeaderValue.clean | ST-PLT01-002-BE-03 | AC-SEC-PLT-18 | TC-PLT01-002-S04 |
| A03 | No operating-system command from input; fixed or listed arguments only | SemgrepInputRules.noShellCall | ST-PLT01-002-IN-01 | AC-SEC-PLT-19 | TC-PLT01-002-S05 |
| A08 | Only plain data formats with a schema read back into objects | PlainDataReader.parse | ST-PLT01-002-BE-04 | AC-SEC-PLT-53 | TC-PLT01-002-S06 |

### US-PLT01-003 Platform shows text as text and sends the project's browser protections with every response

Type BE | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-003-S01 | AC-SEC-PLT-15 (AC-US-PLT01-003-01): Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run. | `@owasp A03 AC-SEC-PLT-15  (Markup or script shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-003-S02 | AC-SEC-PLT-27 (AC-US-PLT01-003-02): Given any response, when its headers are read, then the project's header set is present (content policy, no content-type guessing, frame protection, referrer policy, transport policy). | `@owasp A05 AC-SEC-PLT-27  (Header set on every response)` | 1. Read the response headers of a good call and of an error on a sample of routes. | the project's header set is present on every answer; sensitive answers carry no-store; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-003-S03 | AC-SEC-PLT-28 (AC-US-PLT01-003-03): Given a request from an origin that is not on the allow-list, when it is made, then it is refused. | `@owasp A05 AC-SEC-PLT-28  (Origin not on the list is refused)` | 1. Send a request from an origin that is not on the allow-list, and a pre-flight call. | no allow header for the unknown origin; the call is refused; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-003-S04 | AC-SEC-PLT-52 (AC-US-PLT01-003-04): Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a changed file is refused by the browser. | `@owasp A08 AC-SEC-PLT-52  (Cross-origin script and style carry a hash)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-003-S01 | Playwright | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-003-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-003-S02 | pytest API | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-003-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-003-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-003-FE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-003-S04 | Playwright | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-003-FE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Markup or script shown as text | OutputEncoder.render | ST-PLT01-003-FE-01 | AC-SEC-PLT-15 | TC-PLT01-003-S01 |
| A05 | Header set on every response | SecurityHeaderSet.build | ST-PLT01-003-FE-03 | AC-SEC-PLT-27 | TC-PLT01-003-S02 |
| A05 | Origin not on the list is refused | ShellProxy.applyHeaders | ST-PLT01-003-FE-04 | AC-SEC-PLT-28 | TC-PLT01-003-S03 |
| A08 | Cross-origin script and style carry a hash | SriHashes.forUrl | ST-PLT01-003-FE-05 | AC-SEC-PLT-52 | TC-PLT01-003-S04 |

### US-PLT01-004 Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature

Type BE | actor Content owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-004-S01 | AC-SEC-PLT-16 (AC-US-PLT01-004-01): Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. | `@owasp A03 AC-SEC-PLT-16  (Upload checked by content, size, name)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-004-S02 | AC-SEC-PLT-49 (AC-US-PLT01-004-02): Given a stored file, when it is read, then its checksum is checked and a changed file is refused. | `@owasp A08 AC-SEC-PLT-49  (Stored file checksum checked on read)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-004-S03 | AC-SEC-PLT-51 (AC-US-PLT01-004-03): Given a signed document, when it is changed after signing, then the signature check fails. | `@owasp A08 AC-SEC-PLT-51  (Signed document changed after signing fails the check)` | 1. Change one character of the signed value or payload; send a valid one a second time. | the signature check fails: 401 or 403 with the standard error; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-004-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-PLT01-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-004-S02 | Jest unit | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-PLT01-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-004-S03 | Jest unit | D3 Staff accounts, D8 Question-bank import files, D4 Programme content | own: hero-content | ST-PLT01-004-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Upload checked by content, size, name; stored outside the web path; served after permission check | FileChecker.check | ST-PLT01-004-BE-01 | AC-SEC-PLT-16 | TC-PLT01-004-S01 |
| A08 | Stored file checksum checked on read | FileStore.put | ST-PLT01-004-BE-04 | AC-SEC-PLT-49 | TC-PLT01-004-S02 |
| A08 | Signed document changed after signing fails the check | HmacSigner.sign | ST-PLT01-004-BE-06 | AC-SEC-PLT-51 | TC-PLT01-004-S03 |

### US-PLT01-005 Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow

Type BE | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-005-S01 | AC-SEC-PLT-20 (AC-US-PLT01-005-01): Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged. | `@owasp A04 AC-SEC-PLT-20  (Status changes only by an allowed step)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-005-S02 | AC-SEC-PLT-21 (AC-US-PLT01-005-02): Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-PLT-21  (Repeated action has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-005-S03 | AC-SEC-PLT-23 (AC-US-PLT01-005-03): Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them. | `@owasp A04 AC-SEC-PLT-23  (Threat note exists for each sensitive flow)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-005-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-005-S02 | pytest API | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-005-S03 | Review record | D3 Staff accounts, D2 Tenants, D4 Programme content | own: pipeline or tool run (no user session) | ST-PLT01-005-IN-01 | Review record in the release folder (no automated run); skip: none |

Controls the LLD lists for US-PLT01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | Status changes only by an allowed step | StatusTransitionPolicy.assertAllowed | ST-PLT01-005-BE-01 | AC-SEC-PLT-20 | TC-PLT01-005-S01 |
| A04 | Repeated action has no second effect | IdempotencyInterceptor.intercept | ST-PLT01-005-BE-03 | AC-SEC-PLT-21 | TC-PLT01-005-S02 |
| A04 | Threat note exists for each sensitive flow | ThreatNoteTemplate.copyFor | ST-PLT01-005-IN-01 | AC-SEC-PLT-23 | TC-PLT01-005-S03 |

### US-PLT01-006 Platform keeps a multi-step action all-or-nothing and releases side effects only after commit

Type BE | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-006-S01 | AC-SEC-PLT-25 (AC-US-PLT01-006-01): Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error. | `@owasp A04 AC-SEC-PLT-25  (Multi-step action all-or-nothing)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-006-S02 | AC-SEC-PLT-26 (AC-US-PLT01-006-02): Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost. A read between the write and the commit cannot refill the cache with the old value. | `@owasp A04 AC-SEC-PLT-26  (Side effects only after commit, through the outbox)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-006-S01 | pytest API | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | own: pipeline or tool run (no user session) | ST-PLT01-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-006-S02 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: pipeline or tool run (no user session) | ST-PLT01-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | Multi-step action all-or-nothing | TransactionHelper.run | ST-PLT01-006-BE-01 | AC-SEC-PLT-25 | TC-PLT01-006-S01 |
| A04 | Side effects only after commit, through the outbox | TransactionHelper.afterCommit | ST-PLT01-006-BE-01 | AC-SEC-PLT-26 | TC-PLT01-006-S02 |

### US-PLT01-007 Platform limits oversized and too frequent requests and refuses when a security check fails

Type BE | actor Platform administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-007-S01 | AC-SEC-PLT-22 (AC-US-PLT01-007-01): Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. | `@owasp A04 AC-SEC-PLT-22  (Size, page-size and rate limits with the standard error)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Send a request over the stated size, page size or rate, then one just inside it. | 409 CONFLICT, nothing changed; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-007-S02 | AC-SEC-PLT-24 (AC-US-PLT01-007-02): Given an error inside a security check (permission lookup, token check, outside identity service), when the request is handled, then it is refused with the standard error, never allowed. | `@owasp A04 AC-SEC-PLT-24  (Error inside a security check means refuse)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-007-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-PLT01-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-007-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-PLT01-007-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | Size, page-size and rate limits with the standard error | RateLimiter.hit | ST-PLT01-007-BE-01 | AC-SEC-PLT-22 | TC-PLT01-007-S01 |
| A04 | Error inside a security check means refuse | FailClosedRunner.run | ST-PLT01-007-BE-04 | AC-SEC-PLT-24 | TC-PLT01-007-S02 |

### US-PLT01-008 Platform stores secrets as salted hashes and makes every token from a secure random source

Type BE | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-008-S01 | AC-SEC-PLT-08 (AC-US-PLT01-008-01): Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. | `@owasp A02 AC-SEC-PLT-08  (Passwords and tokens stored only as salted hashes)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-008-S02 | AC-SEC-PLT-12 (AC-US-PLT01-008-02): Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance; a non-secure random call in security code is refused by the static rule. | `@owasp A02 AC-SEC-PLT-12  (All tokens from the secure random source)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Create 1,000 values; check their length and characters and that none repeats. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; values come from the secure random source, with the stated length; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-008-S01 | Jest unit | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-008-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-008-S02 | Pipeline scan | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: pipeline or tool run (no user session) | ST-PLT01-008-BE-03 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |

Controls the LLD lists for US-PLT01-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Passwords and tokens stored only as salted hashes | PasswordHasher.hash | ST-PLT01-008-BE-02 | AC-SEC-PLT-08 | TC-PLT01-008-S01 |
| A02 | All tokens from the secure random source; weak random fails the build | TokenFactory.create | ST-PLT01-008-BE-03 | AC-SEC-PLT-12 | TC-PLT01-008-S02 |

### US-PLT01-009 Platform locks an account after repeated failures and keeps staff passwords and the second step strong

Type BE | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-009-S01 | AC-SEC-PLT-39 (AC-US-PLT01-009-01): Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. | `@owasp A07 AC-SEC-PLT-39  (Account locked after the stated failures)` | 1. Fail the step the stated number of times, then use the right value; repeat the request past the limit. | 423 or 429 with the wait left (`lockedUntil`), even for the right value; one neutral answer that does not say whether the account exists; the lock ends by itself; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-009-S02 | AC-SEC-PLT-40 (AC-US-PLT01-009-02): Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires. | `@owasp A07 AC-SEC-PLT-40  (Policy-breaking or recent password refused)` | 1. Set a password that is too short, on the common list and equal to a recent one; set a good one.<br>2. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 422 with the rule stated for the bad ones; the good one is stored as a salted hash only; 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-009-S03 | AC-SEC-PLT-42 (AC-US-PLT01-009-03): Given repeated sign-in or reset requests, when the limit is passed, then they are limited; the answer does not say whether the account exists. | `@owasp A07 AC-SEC-PLT-42  (Sign-in and reset requests limited)` | 1. Fail the step the stated number of times, then use the right value; repeat the request past the limit. | 423 or 429 with the wait left (`lockedUntil`), even for the right value; one neutral answer that does not say whether the account exists; the lock ends by itself; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-009-S04 | AC-SEC-PLT-44 (AC-US-PLT01-009-04): Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. | `@owasp A07 AC-SEC-PLT-44  (Common or breached password refused with the rule stated)` | 1. Set a password that is too short, on the common list and equal to a recent one; set a good one. | 422 with the rule stated for the bad ones; the good one is stored as a salted hash only; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-009-S05 | AC-SEC-PLT-45 (AC-US-PLT01-009-05): Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not). | `@owasp A07 AC-SEC-PLT-45  (Second proof for the most privileged roles)` | 1. Sign in with a wrong value, an unknown user and an inactive user, and compare the answers and the time taken. | one neutral answer with the same delay; a try is counted; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-009-S01 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-PLT01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-009-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-PLT01-009-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-009-S03 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin | ST-PLT01-009-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-009-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-PLT01-009-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-009-S05 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-PLT01-009-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A07 | Account locked after the stated failures; way to unlock | LockoutPolicy.recordFailure | ST-PLT01-009-BE-01 | AC-SEC-PLT-39 | TC-PLT01-009-S01 |
| A07 | Policy-breaking or recent password refused; reset link once and expiring | ResetLinkService.redeem | ST-PLT01-009-BE-07 | AC-SEC-PLT-40 | TC-PLT01-009-S02 |
| A07 | Sign-in and reset requests limited; answer never says whether the account exists | NeutralAnswerPolicy.respond | ST-PLT01-009-BE-11 | AC-SEC-PLT-42 | TC-PLT01-009-S03 |
| A07 | Common or breached password refused with the rule stated | PasswordPolicy.check | ST-PLT01-009-BE-04 | AC-SEC-PLT-44 | TC-PLT01-009-S04 |
| A07 | Second proof for the most privileged roles | SecondStepCheck.isRequired | ST-PLT01-009-BE-09 | AC-SEC-PLT-45 | TC-PLT01-009-S05 |

### US-PLT01-010 Platform ends sessions on time, rotates refresh values and ends every session in one shared way

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-010-S01 | AC-SEC-PLT-41 (AC-US-PLT01-010-01): Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. | `@owasp A07 AC-SEC-PLT-41  (Idle and absolute limits)` | 1. Fail the step the stated number of times, then use the right value; repeat the request past the limit.<br>2. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 423 or 429 with the wait left (`lockedUntil`), even for the right value; one neutral answer that does not say whether the account exists; the lock ends by itself; 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-010-S02 | AC-SEC-PLT-43 (AC-US-PLT01-010-02): Given a cookie that holds a session value, when it is set, then it is not readable by page scripts, is sent only over secure transport and is not sent on cross-site requests; and given a sign-in, when it succeeds, then a new session value is issued and the old one is no longer valid. | `@owasp A07 AC-SEC-PLT-43  (Cookie flags (http-only, secure, same-site))` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-010-S03 | AC-SEC-PLT-46 (AC-US-PLT01-010-03): Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse. | `@owasp A07 AC-SEC-PLT-46  (Same refresh value used twice: one wins, the other treated as reuse)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-010-S04 | AC-SEC-PLT-47 (AC-US-PLT01-010-04): Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by one shared function. | `@owasp A07 AC-SEC-PLT-47  (Every session end is revoked, listed out and audited through one function)` | 1. Fail the step the stated number of times, then use the right value; repeat the request past the limit.<br>2. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 423 or 429 with the wait left (`lockedUntil`), even for the right value; one neutral answer that does not say whether the account exists; the lock ends by itself; 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-010-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: a D6 customer in tenant Hero (own session) | ST-PLT01-010-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-010-S02 | pytest API | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-PLT01-010-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-010-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases | own: a D6 customer in tenant Hero (own session) | ST-PLT01-010-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-010-S04 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D3 Staff accounts | own: a D6 customer in tenant Hero (own session) | ST-PLT01-010-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A07 | Idle and absolute limits; sign-out ends the session on the server; refresh rotated | AccessTokenService.issue | ST-PLT01-010-BE-01 | AC-SEC-PLT-41 | TC-PLT01-010-S01 |
| A07 | Cookie flags (http-only, secure, same-site); new session value at sign-in | SessionService.issue | ST-PLT01-010-BE-02 | AC-SEC-PLT-43 | TC-PLT01-010-S02 |
| A07 | Same refresh value used twice: one wins, the other treated as reuse | RefreshRotation.rotate | ST-PLT01-010-BE-03 | AC-SEC-PLT-46 | TC-PLT01-010-S03 |
| A07 | Every session end is revoked, listed out and audited through one function | SessionEnd.end | ST-PLT01-010-BE-06 | AC-SEC-PLT-47 | TC-PLT01-010-S04 |

### US-PLT01-011 Platform keeps sensitive values out of responses and logs and never leaks failure detail

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-011-S01 | AC-SEC-PLT-10 (AC-US-PLT01-011-01): Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. | `@owasp A02 AC-SEC-PLT-10  (Sensitive fields masked or left out of responses and logs)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-011-S02 | AC-SEC-PLT-11 (AC-US-PLT01-011-02): Given a response that carries sensitive data (sign-in, personal data, documents, tokens), when it is returned, then it tells browsers and proxies not to store it. | `@owasp A02 AC-SEC-PLT-11  (No-store header on responses that carry tokens, personal data or documents)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the headers of the answer that carries the sensitive value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; the answer tells browsers and proxies not to store it; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-011-S03 | AC-SEC-PLT-30 (AC-US-PLT01-011-03): Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names. | `@owasp A05 AC-SEC-PLT-30  (Failure answer is the standard body without detail)` | 1. Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page. | the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-011-S04 | AC-SEC-PLT-56 (AC-US-PLT01-011-04): Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present. | `@owasp A09 AC-SEC-PLT-56  (Test-run logs scanned for secrets and unmasked values)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Scan the logs of the test run for secrets and unmasked personal values. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; none found; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-011-S01 | Jest unit | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-PLT01-011-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-011-S02 | pytest API | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-PLT01-011-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-011-S03 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-PLT01-011-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-011-S04 | Pipeline scan | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-PLT01-011-BE-02 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |

Controls the LLD lists for US-PLT01-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Sensitive fields masked or left out of responses and logs | ResponseMapper.map | ST-PLT01-011-BE-04 | AC-SEC-PLT-10 | TC-PLT01-011-S01 |
| A02 | No-store header on responses that carry tokens, personal data or documents | NoStoreInterceptor.intercept | ST-PLT01-011-BE-05 | AC-SEC-PLT-11 | TC-PLT01-011-S02 |
| A05 | Failure answer is the standard body without detail | StandardErrorFilter.catch | ST-PLT01-011-BE-06 | AC-SEC-PLT-30 | TC-PLT01-011-S03 |
| A09 | Test-run logs scanned for secrets and unmasked values | LogMasker.mask | ST-PLT01-011-BE-02 | AC-SEC-PLT-56 | TC-PLT01-011-S04 |

### US-PLT01-012 Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change

Type BE | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-012-S01 | AC-SEC-PLT-50 (AC-US-PLT01-012-01): Given the audit log, when a past entry is changed or removed, then the change is detected. | `@owasp A08 AC-SEC-PLT-50  (Change or removal of an audit entry is detected)` | 1. Change and remove a past audit entry directly in the store, then run the chain check. | the change is detected and reported; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-012-S02 | AC-SEC-PLT-55 (AC-US-PLT01-012-02): Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written. | `@owasp A09 AC-SEC-PLT-55  (Entry written for sign-in, refusal, administrator action, privilege change)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-012-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-PLT01-012-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-012-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-PLT01-012-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-012 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | Change or removal of an audit entry is detected | AuditChainVerifier.verify | ST-PLT01-012-BE-05 | AC-SEC-PLT-50 | TC-PLT01-012-S01 |
| A09 | Entry written for sign-in, refusal, administrator action, privilege change | AuditWriter.record | ST-PLT01-012-BE-01 | AC-SEC-PLT-55 | TC-PLT01-012-S02 |

### US-PLT01-013 Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan

Type INT | actor Delivery lead | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-013-S01 | AC-SEC-PLT-57 (AC-US-PLT01-013-01): Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner. | `@owasp A09 AC-SEC-PLT-57  (Alert when failures pass the threshold)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Repeat failures past the threshold. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; an alarm reaches the named channel; audit record: the event of the control (who, what, when, tenant). |
| TC-PLT01-013-S02 | AC-SEC-PLT-58 (AC-US-PLT01-013-02): Given the logs of every service, when the settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated number of days. | `@owasp A09 AC-SEC-PLT-58  (All logs to one store, write-only for services, kept for the stated days)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-PLT01-013-S03 | AC-SEC-PLT-59 (AC-US-PLT01-013-03): Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once. | `@owasp A09 AC-SEC-PLT-59  (Written incident plan, walked through once)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-013-S01 | Configuration check | D3 Staff accounts | own: pipeline or tool run (no user session) | ST-PLT01-013-BE-01 | Real environment (test or staging) only. Outside it: named skip `needs-alarms-log-store-and-retention`, owner Delivery lead |
| TC-PLT01-013-S02 | Configuration check | D3 Staff accounts | own: pipeline or tool run (no user session) | ST-PLT01-013-IN-01 | Real environment (test or staging) only. Outside it: named skip `needs-environment-configuration-check`, owner Delivery lead |
| TC-PLT01-013-S03 | Review record | D3 Staff accounts | own: pipeline or tool run (no user session) | ST-PLT01-013-IN-04 | Review record in the release folder (no automated run); skip: none |

Controls the LLD lists for US-PLT01-013 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A09 | Alert when failures pass the threshold | SecurityEventEmitter.emit | ST-PLT01-013-BE-01 | AC-SEC-PLT-57 | TC-PLT01-013-S01 |
| A09 | All logs to one store, write-only for services, kept for the stated days | LogStoreConfig.applyRetention | ST-PLT01-013-IN-01 | AC-SEC-PLT-58 | TC-PLT01-013-S02 |
| A09 | Written incident plan, walked through once | IncidentPlan.walkThrough | ST-PLT01-013-IN-04 | AC-SEC-PLT-59 | TC-PLT01-013-S03 |

### US-PLT01-014 Platform starts only with valid secure settings and runs with encryption and least rights

Type INT | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-014-S01 | AC-SEC-PLT-06 (AC-US-PLT01-014-01): Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls. | `@owasp A02 AC-SEC-PLT-06  (Plain HTTP refused or redirected)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the headers of the answer that carries the sensitive value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; the answer tells browsers and proxies not to store it; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-014-S02 | AC-SEC-PLT-07 (AC-US-PLT01-014-02): Given stored business data, files and backups, when the storage settings are read, then encryption at rest is on and keys are held in a key service. | `@owasp A02 AC-SEC-PLT-07  (Encryption at rest on storage and backups)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-014-S03 | AC-SEC-PLT-29 (AC-US-PLT01-014-03): Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints. | `@owasp A05 AC-SEC-PLT-29  (No default credential, no debug or documentation endpoint in production)` | 1. Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page. | the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-014-S04 | AC-SEC-PLT-31 (AC-US-PLT01-014-04): Given the repository, when it is searched, then no production value is stored; each environment reads its own settings. | `@owasp A05 AC-SEC-PLT-31  (No production value in the repository)` | 1. Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page. | the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-014-S05 | AC-SEC-PLT-32 (AC-US-PLT01-014-05): Given a running service or container, when its settings are read, then it does not run as the administrator user and holds only the cloud permissions it needs (no wildcard permissions). | `@owasp A05 AC-SEC-PLT-32  (Services do not run as administrator)` | 1. Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page. | the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-014-S06 | AC-SEC-PLT-33 (AC-US-PLT01-014-06): Given a service or command-line tool started with a required setting missing or invalid, when it starts, then it refuses to start and names the setting; and given a security duration, threshold or cookie flag, when code needs it, then it reads it from typed central configuration, never from a number or flag written in the code. | `@owasp A05 AC-SEC-PLT-33  (Start refused when a setting is missing or invalid)` | 1. Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page.<br>2. Read the response headers of a good call and of an error on a sample of routes. | the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment; the project's header set is present on every answer; sensitive answers carry no-store; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-014-S01 | Configuration check | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-014-BE-05 | Real environment (test or staging) only. Outside it: named skip `needs-transport-security-and-headers-behind-the-load-balancer`, owner Delivery lead |
| TC-PLT01-014-S02 | Configuration check | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-014-IN-02 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |
| TC-PLT01-014-S03 | Configuration check | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-014-BE-04 | Real environment (test or staging) only. Outside it: named skip `needs-environment-configuration-check`, owner Delivery lead |
| TC-PLT01-014-S04 | Pipeline scan | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-014-BE-02 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |
| TC-PLT01-014-S05 | Configuration check | D3 Staff accounts, D2 Tenants | own: pipeline or tool run (no user session) | ST-PLT01-014-IN-03 | Real environment (test or staging) only. Outside it: named skip `needs-container-user-and-service-permissions`, owner Delivery lead |
| TC-PLT01-014-S06 | Configuration check | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: pipeline or tool run (no user session) | ST-PLT01-014-BE-01 | Real environment (test or staging) only. Outside it: named skip `needs-environment-configuration-check`, owner Delivery lead |

Controls the LLD lists for US-PLT01-014 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Plain HTTP refused or redirected; secure transport to database, cache and outside calls | SecureBootstrap.apply | ST-PLT01-014-BE-05 | AC-SEC-PLT-06 | TC-PLT01-014-S01 |
| A02 | Encryption at rest on storage and backups; keys in the key service | EncryptionBaseline.encryptAtRest | ST-PLT01-014-IN-02 | AC-SEC-PLT-07 | TC-PLT01-014-S02 |
| A05 | No default credential, no debug or documentation endpoint in production | StartupCheck.run | ST-PLT01-014-BE-04 | AC-SEC-PLT-29 | TC-PLT01-014-S03 |
| A05 | No production value in the repository; each environment reads its own settings | EnvSchema.parse | ST-PLT01-014-BE-02 | AC-SEC-PLT-31 | TC-PLT01-014-S04 |
| A05 | Services do not run as administrator; cloud rights limited, no wildcard | LeastPrivilegeRoles.limitRights | ST-PLT01-014-IN-03 | AC-SEC-PLT-32 | TC-PLT01-014-S05 |
| A05 | Start refused when a setting is missing or invalid; durations and flags from one place | SecurityConfig.session | ST-PLT01-014-BE-01 | AC-SEC-PLT-33 | TC-PLT01-014-S06 |

### US-PLT01-015 The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases

Type INT | actor Delivery lead | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-015-S01 | AC-SEC-PLT-09 (AC-US-PLT01-015-01): Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found. | `@owasp A02 AC-SEC-PLT-09  (Secret scan of repository, images, fixtures and logs in the build)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-015-S02 | AC-SEC-PLT-34 (AC-US-PLT01-015-02): Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason. | `@owasp A06 AC-SEC-PLT-34  (Dependency audit stops the build on critical and high with a fix)` | 1. Run the dependency audit, the lock-file check and the component-list step on a build with a planted known-vulnerable version. | the build fails on a critical or high finding; the lock file and the component list are complete; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-015-S03 | AC-SEC-PLT-35 (AC-US-PLT01-015-03): Given the dependency files, when they are read, then versions are locked and updates are done on a schedule. | `@owasp A06 AC-SEC-PLT-35  (Versions locked; updates on a schedule)` | 1. Run the dependency audit, the lock-file check and the component-list step on a build with a planted known-vulnerable version. | the build fails on a critical or high finding; the lock file and the component list are complete; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-015-S04 | AC-SEC-PLT-36 (AC-US-PLT01-015-04): Given a release, when asked, then the list of all components, direct and indirect, with versions is available for that exact release. | `@owasp A06 AC-SEC-PLT-36  (Component list available for each release)` | 1. Run the dependency audit, the lock-file check and the component-list step on a build with a planted known-vulnerable version. | the build fails on a critical or high finding; the lock file and the component list are complete; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-015-S05 | AC-SEC-PLT-37 (AC-US-PLT01-015-05): Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build. | `@owasp A06 AC-SEC-PLT-37  (Install only from the approved registry and lock file)` | 1. Run the dependency audit, the lock-file check and the component-list step on a build with a planted known-vulnerable version. | the build fails on a critical or high finding; the lock file and the component list are complete; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-015-S06 | AC-SEC-PLT-38 (AC-US-PLT01-015-06): Given the pipeline, when its settings are read, then the main line is protected, the person who writes a change is not the only one who can release it, build runners are isolated, and pipeline secrets are held in the secret service. | `@owasp A06 AC-SEC-PLT-38  (Protected main line, second reviewer, isolated runners, secrets in the secret service)` | 1. Run the dependency audit, the lock-file check and the component-list step on a build with a planted known-vulnerable version. | the build fails on a critical or high finding; the lock file and the component list are complete; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-PLT01-015-S07 | AC-SEC-PLT-48 (AC-US-PLT01-015-07): Given a change to the main line, when it is merged, then it was reviewed and the release image was built by the pipeline. | `@owasp A08 AC-SEC-PLT-48  (Reviewed change; release image built by the pipeline)` | 1. Change one character of the signed value or payload; send a valid one a second time. | the signature check fails: 401 or 403 with the standard error; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-015-S01 | Pipeline scan | D3 Staff accounts, D7 Limits and sign-in states | own: pipeline or tool run (no user session) | ST-PLT01-015-IN-01 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |
| TC-PLT01-015-S02 | Pipeline scan | D3 Staff accounts, D7 Limits and sign-in states | own: pipeline or tool run (no user session) | ST-PLT01-015-IN-01 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |
| TC-PLT01-015-S03 | Pipeline scan | D3 Staff accounts, D7 Limits and sign-in states | own: pipeline or tool run (no user session) | ST-PLT01-015-IN-06 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |
| TC-PLT01-015-S04 | Pipeline scan | D3 Staff accounts, D7 Limits and sign-in states | own: pipeline or tool run (no user session) | ST-PLT01-015-IN-08 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |
| TC-PLT01-015-S05 | Pipeline scan | D3 Staff accounts, D7 Limits and sign-in states | own: pipeline or tool run (no user session) | ST-PLT01-015-IN-06 | Pipeline step on every build. Outside the pipeline: named skip `needs-pipeline-and-repository-settings`, owner Platform developer |
| TC-PLT01-015-S06 | Configuration check | D3 Staff accounts, D7 Limits and sign-in states | own: pipeline or tool run (no user session) | ST-PLT01-015-IN-09 | Real environment (test or staging) only. Outside it: named skip `needs-environment-configuration-check`, owner Delivery lead |
| TC-PLT01-015-S07 | Review record | D3 Staff accounts, D7 Limits and sign-in states | own: pipeline or tool run (no user session) | ST-PLT01-015-IN-01 | Review record in the release folder (no automated run); skip: none |

Controls the LLD lists for US-PLT01-015 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Secret scan of repository, images, fixtures and logs in the build | PipelineGates.secretScan | ST-PLT01-015-IN-01 | AC-SEC-PLT-09 | TC-PLT01-015-S01 |
| A06 | Dependency audit stops the build on critical and high with a fix | PipelineGates.dependencyAudit | ST-PLT01-015-IN-01 | AC-SEC-PLT-34 | TC-PLT01-015-S02 |
| A06 | Versions locked; updates on a schedule | RegistryPolicy.installFrom | ST-PLT01-015-IN-06 | AC-SEC-PLT-35 | TC-PLT01-015-S03 |
| A06 | Component list available for each release | SbomWriter.write | ST-PLT01-015-IN-08 | AC-SEC-PLT-36 | TC-PLT01-015-S04 |
| A06 | Install only from the approved registry and lock file; hash mismatch stops the build | RegistryPolicy.installFrom | ST-PLT01-015-IN-06 | AC-SEC-PLT-37 | TC-PLT01-015-S05 |
| A06 | Protected main line, second reviewer, isolated runners, secrets in the secret service | BranchRulesCheck.run | ST-PLT01-015-IN-09 | AC-SEC-PLT-38 | TC-PLT01-015-S06 |
| A08 | Reviewed change; release image built by the pipeline | PipelineGates.branchRules | ST-PLT01-015-IN-01 | AC-SEC-PLT-48 | TC-PLT01-015-S07 |

### US-PLT01-016 Platform calls outside systems only at configured addresses and fails safely when they are slow

Type INT | actor Platform developer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-016-S01 | AC-SEC-PLT-60 (AC-US-PLT01-016-01): Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration. | `@owasp A10 AC-SEC-PLT-60  (Server fetches only addresses in its configuration)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address. | 422 VALIDATION_FAILED, no outgoing call is made; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-016-S02 | AC-SEC-PLT-61 (AC-US-PLT01-016-02): Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled and no internal detail is returned. | `@owasp A10 AC-SEC-PLT-61  (Outside call times out and fails without internal detail)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address.<br>2. Stub a slow and a failing outside system and call repeatedly. | 422 VALIDATION_FAILED, no outgoing call is made; the call times out in the stated time with a clear error; the breaker opens; no hang; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-PLT01-016-S03 | AC-SEC-PLT-62 (AC-US-PLT01-016-03): Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls at once is capped. | `@owasp A10 AC-SEC-PLT-62  (Retries wait longer and stop)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address.<br>2. Stub a slow and a failing outside system and call repeatedly. | 422 VALIDATION_FAILED, no outgoing call is made; the call times out in the stated time with a clear error; the breaker opens; no hang; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-016-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: pipeline or tool run (no user session) | ST-PLT01-016-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-016-S02 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters | own: pipeline or tool run (no user session) | ST-PLT01-016-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT01-016-S03 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters | own: pipeline or tool run (no user session) | ST-PLT01-016-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-016 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A10 | Server fetches only addresses in its configuration | SemgrepOutsideCallRules.noUserUrlFetch | ST-PLT01-016-IN-01 | AC-SEC-PLT-60 | TC-PLT01-016-S01 |
| A10 | Outside call times out and fails without internal detail | OutsideCallClient.call | ST-PLT01-016-BE-01 | AC-SEC-PLT-61 | TC-PLT01-016-S02 |
| A10 | Retries wait longer and stop; breaker; cap on calls at once | CircuitBreaker.allow | ST-PLT01-016-BE-05 | AC-SEC-PLT-62 | TC-PLT01-016-S03 |

### US-PLT01-017 Platform accepts calls from outside systems only when their signature is valid and fresh

Type INT | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT01-017-S01 | AC-SEC-PLT-54 (AC-US-PLT01-017-01): Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused. | `@owasp A08 AC-SEC-PLT-54  (Signature and age of inbound calls checked)` | 1. Send a call with a bad signature, an old time stamp and a replayed one. | 401 or 403 refused, logged; the replay is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT01-017-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin | ST-PLT01-017-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT01-017 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | Signature and age of inbound calls checked; repeat refused | SignatureVerifier.verify | ST-PLT01-017-BE-01 | AC-SEC-PLT-54 | TC-PLT01-017-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A07 | LLD EPIC-PLT-01 | Single sign-on (catalogue control SC-A07-05) | this project has local sign-in only and no single sign-on (decision HQ-05); revisit if the customer asks |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A06, A07, A08, A09, A10. Codes marked N/A: A07.

## 4. Sweep: hostile strings over every route

One test reads the route list of the contract files and sends the same hostile strings in the **path**, the **query** and the **body** of every route. No route may answer 5xx or show a stack, a query, a path or a library name; a value that is not valid plain text is refused with 400, 404, 413 or 422 and the standard error body, and a header never carries a line break from input. A new route is covered by adding it to the list.

| Id | Hostile string | Examples |
|---|---|---|
| H1 | NUL and control characters | `%00`, `\x00`, `\x07\x1b`, a tab and a form feed |
| H2 | Header break | `x\r\nX-Injected: 1`, `x%0d%0aSet-Cookie: a=b` |
| H3 | Markup | `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>` |
| H4 | SQL quote | `' OR '1'='1' --`, `'; DROP TABLE t; --` |
| H5 | Very long | 10,000 characters in a field or segment, 1,000,000 bytes in a body |
| H6 | Template syntax | `{{7*7}}`, `${7*7}`, `<%= 7*7 %>`, `#{7*7}` |

Routes of the epic: 0 HTTP routes owned. The epic owns and uses no HTTP route (its stories are internal, run through an adapter or are checks of the build); the platform route inventory test (every route has a guard or is on the public list) covers new routes.

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| (none) | - | no route of the epic has an identifier in the path | - |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-pipeline-and-repository-settings` | Pipeline and repository settings | Platform developer | TC-PLT01-002-S05, TC-PLT01-002-S06, TC-PLT01-008-S02, TC-PLT01-011-S04, TC-PLT01-014-S04, TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S03, TC-PLT01-015-S04, TC-PLT01-015-S05 |
| `needs-alarms-log-store-and-retention` | Alarms, log store and retention | Delivery lead | TC-PLT01-013-S01 |
| `needs-environment-configuration-check` | Environment configuration check | Delivery lead | TC-PLT01-013-S02, TC-PLT01-014-S03, TC-PLT01-014-S06, TC-PLT01-015-S06 |
| `needs-transport-security-and-headers-behind-the-load-balancer` | Transport security and headers behind the load balancer | Delivery lead | TC-PLT01-014-S01 |
| `needs-storage-encryption-backups-and-key-service` | Storage encryption, backups and key service | Delivery lead | TC-PLT01-014-S02 |
| `needs-container-user-and-service-permissions` | Container user and service permissions | Delivery lead | TC-PLT01-014-S05 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
