# Security test cases - EPIC-CUS-07 Safety Ready certificate, sharing and public check page (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CUS-07 Safety Ready certificate, sharing and public check page |
| Security cases (S) | 42 in 10 stories |
| Cases by OWASP tag | A01 9, A02 4, A03 5, A04 14, A05 2, A07 1, A08 3, A09 4 |
| Cases by layer | Jest unit 2, Playwright 3, Vitest component 3, pytest API 34 |
| Cases that need the real environment or the pipeline | 2 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 2 (reasons in section 3) |
| Routes in the sweep | 4 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CUS07-001 Platform issues the Safety Ready certificate once, with a serial number and a signed code

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-001-S01 | AC-SEC-CUS-07-X-01 (AC-US-CUS07-001-08): Given two pass results for the same customer arrive at the same moment, when both are handled, then only one certificate is created. | `@owasp A04 AC-SEC-CUS-07-X-01  (Two pass results for the same customer arrive at the same moment)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-001-S02 | AC-SEC-CUS-07-X-02 (AC-US-CUS07-001-09): Given a certificate status, when a change that is not an allowed step is requested (for example issued back to not earned), then it is refused and the status stays. | `@owasp A04 AC-SEC-CUS-07-X-02  (A certificate status)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-001-S03 | AC-SEC-CUS-07-X-03 (AC-US-CUS07-001-10): Given the issue of a certificate fails after a step, when the failure happens, then the pass result and the certificate are either both saved or both not saved. | `@owasp A04 AC-SEC-CUS-07-X-03  (The issue of a certificate fails after a step)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-001-S04 | AC-SEC-CUS-07-X-04 (AC-US-CUS07-001-11): Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | `@owasp A09 AC-SEC-CUS-07-X-04  (A certificate is issued, shown for download or shared)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS07-001-S05 | AC-SEC-CUS-07-X-05 (AC-US-CUS07-001-12): Given the signing key, when the repository, images and logs are scanned, then the key is not found; it is read only from the key service. | `@owasp A02 AC-SEC-CUS-07-X-05  (The signing key - when the repository, images and logs are scanned : the key is not)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-001-S01 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-001-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-001-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-001-S03 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-001-S04 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-001-S05 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-001-BE-13 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |

Controls the LLD lists for US-CUS07-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The signing key - when the repository, images and logs are scanned : the key is not found; it is read only from the key service. | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-05 | TC-CUS07-001-S05 |
| A04 | Two pass results for the same customer arrive at the same moment - when both are handled : only one certificate is created. | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-01 | TC-CUS07-001-S01 |
| A04 | A certificate status - when a change that is not an allowed step is requested (for example issued back to not earned) : it is refused and the status stays. | CertificateTransitions.table | ST-CUS07-001-BE-11 | AC-SEC-CUS-07-X-02 | TC-CUS07-001-S02 |
| A04 | The issue of a certificate fails after a step - when the failure happens : the pass result and the certificate are either both saved or both not saved. | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-03 | TC-CUS07-001-S03 |
| A09 | A certificate is issued, shown for download or shared - when it happens : an audit entry with who, what, when and result is written; the entry holds no mobile number. | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-04 | TC-CUS07-001-S04 |

### US-CUS07-002 Platform gives the customer's certificate or the not-yet-earned state

Type BE | actor Customer | routes: API-CRT-01 GET /api/customer/v1/certificates/current

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-002-S01 | AC-SEC-CUS-16-01 (AC-US-CUS07-002-10): Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID), then no certificate data is returned and the standard not-found error is shown. | `@owasp A01 AC-SEC-CUS-16-01  (A signed-in customer)` | 1. Call it as the D6 customer of another tenant; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-002-S02 | AC-SEC-CUS-16-02 (AC-US-CUS07-002-11): Given no valid session, when the certificate data (API-CRT-01) is requested, then the server refuses with the standard sign-in error and writes a security-log entry. | `@owasp A01 AC-SEC-CUS-16-02  (No valid session - when the certificate data (API-CRT-01) is requested : the server)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-002-S03 | AC-SEC-CUS-16-03 (AC-US-CUS07-002-12): Given the certificate response, when it is read, then it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. | `@owasp A02 AC-SEC-CUS-16-03  (The certificate response)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the headers of the answer that carries the sensitive value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; the answer tells browsers and proxies not to store it; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS07-002-S04 | AC-SEC-CUS-19-01 (AC-US-CUS07-002-13): Given a customer who has not earned the certificate, when they call any certificate route with a guessed or made-up certificate ID, then no certificate is returned and none is created. | `@owasp A04 AC-SEC-CUS-19-01  (A customer who has not earned the certificate)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-002-S05 | AC-SEC-CUS-19-02 (AC-US-CUS07-002-14): Given a customer sees the not-yet-earned state, when they change the progress or result values in the request, then the server ignores them and uses the stored progress and result. | `@owasp A04 AC-SEC-CUS-19-02  (A customer sees the not-yet-earned state)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-002-S06 | AC-SEC-CUS-07-X-06 (AC-US-CUS07-002-15): Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | `@owasp A01 AC-SEC-CUS-07-X-06  (A certificate of tenant A)` | 1. Call the route as a caller who must be refused (no session, wrong role, other tenant) and with hostile input. | refused with the standard error and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-002-S01 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS07-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-002-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-002-S03 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-002-S04 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-002-S05 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-002-S06 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A certificate of tenant A - when a signed-in customer of tenant B asks for its ID or serial number on a customer route : nothing is returned. | CertificateViewService.current | ST-CUS07-002-BE-03 | AC-SEC-CUS-07-X-06 | TC-CUS07-002-S06 |
| A01 | A signed-in customer - when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID) : no certificate data is returned ... | CertificateRepository.findOwned | ST-CUS07-001-BE-06 | AC-SEC-CUS-16-01 | TC-CUS07-002-S01 |
| A01 | No valid session - when the certificate data (API-CRT-01) is requested : the server refuses with the standard sign-in error and writes a security-log entry. | CertificateController.current | ST-CUS07-002-BE-01 | AC-SEC-CUS-16-02 | TC-CUS07-002-S02 |
| A02 | The certificate response - when it is read : it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. | CertificateTransformer.toView | ST-CUS07-002-BE-02 | AC-SEC-CUS-16-03 | TC-CUS07-002-S03 |
| A04 | A customer who has not earned the certificate - when they call any certificate route with a guessed or made-up certificate ID : no certificate is returned and none is created. | CertificateViewService.current | ST-CUS07-002-BE-03 | AC-SEC-CUS-19-01 | TC-CUS07-002-S04 |
| A04 | A customer sees the not-yet-earned state - when they change the progress or result values in the request : the server ignores them and uses the stored progress and result. | NotEarnedBuilder.build | ST-CUS07-002-BE-04 | AC-SEC-CUS-19-02 | TC-CUS07-002-S05 |

### US-CUS07-003 Platform gives a signed, time-limited address of the certificate PDF

Type BE | actor Customer | routes: API-CRT-02 GET /api/customer/v1/certificates/{certificateId}/pdf

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-003-S01 | AC-SEC-CUS-16-01 (AC-US-CUS07-003-04): Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate, then no certificate data is returned and the standard not-found error is shown. | `@owasp A01 AC-SEC-CUS-16-01  (A signed-in customer)` | 1. Call it as the D6 customer of another tenant; replace `{certificateId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-003-S02 | AC-SEC-CUS-17-01 (AC-US-CUS07-003-05): Given a signed-in customer, when they request the PDF address (API-CRT-02) of a certificate that is not theirs, then no address is returned and the standard not-found error is shown. | `@owasp A01 AC-SEC-CUS-17-01  (A signed-in customer)` | 1. Call it as the D6 customer of another tenant; replace `{certificateId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-003-S03 | AC-SEC-CUS-17-02 (AC-US-CUS07-003-06): Given a PDF address was returned, when it is opened after 5 minutes, then it is refused; an address made for one customer does not open another customer's file. | `@owasp A03 AC-SEC-CUS-17-02  (A PDF address was returned)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-003-S04 | AC-SEC-CUS-17-03 (AC-US-CUS07-003-07): Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | `@owasp A08 AC-SEC-CUS-17-03  (A stored certificate file whose content was changed)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-003-S05 | AC-SEC-CUS-17-04 (AC-US-CUS07-003-08): Given the Download PDF button is tapped twice, when the second request arrives, then no second certificate or second file is made. | `@owasp A04 AC-SEC-CUS-17-04  (The Download PDF button is tapped twice)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-003-S06 | AC-SEC-CUS-17-05 (AC-US-CUS07-003-09): Given a download, when it succeeds, then an audit entry with who, what and when is written. | `@owasp A09 AC-SEC-CUS-17-05  (A download - when it succeeds : an audit entry with who, what and when is written)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS07-003-S07 | AC-SEC-CUS-07-X-04 (AC-US-CUS07-003-10): Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | `@owasp A09 AC-SEC-CUS-07-X-04  (A certificate is issued, shown for download or shared)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS07-003-S08 | AC-SEC-CUS-07-X-06 (AC-US-CUS07-003-11): Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | `@owasp A01 AC-SEC-CUS-07-X-06  (A certificate of tenant A)` | 1. Call it as the D6 customer of another tenant; replace `{certificateId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-003-S01 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS07-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-003-S02 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS07-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-003-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-003-S04 | Jest unit | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-003-S05 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-011-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-003-S06 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-003-S07 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-003-S08 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS07-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A signed-in customer - when they request the PDF address (API-CRT-02) of a certificate that is not theirs : no address is returned and the standard not-found error is shown. | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-01 | TC-CUS07-003-S02 |
| A03 | A PDF address was returned - when it is opened after 5 minutes : it is refused; an address made for one customer does not open another customer's file. | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-02 | TC-CUS07-003-S03 |
| A04 | The Download PDF button is tapped twice - when the second request arrives : no second certificate or second file is made. | CertificateRenderProcessor.handle | ST-CUS07-011-BE-01 | AC-SEC-CUS-17-04 | TC-CUS07-003-S05 |
| A08 | A stored certificate file whose content was changed - when it is read : the checksum fails and the file is refused. | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-03 | TC-CUS07-003-S04 |
| A09 | A download - when it succeeds : an audit entry with who, what and when is written. | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-05 | TC-CUS07-003-S06 |

### US-CUS07-004 Platform gives the share text, picture and public check link

Type BE | actor Customer | routes: API-CRT-03 POST /api/customer/v1/certificates/{certificateId}/share

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-004-S01 | AC-SEC-CUS-18-01 (AC-US-CUS07-004-02): Given a signed-in customer, when they call share (API-CRT-03) with another customer's certificate ID, then nothing is returned and the standard not-found error is shown. | `@owasp A01 AC-SEC-CUS-18-01  (A signed-in customer)` | 1. Call it as the D6 customer of another tenant; replace `{certificateId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-004-S02 | AC-SEC-CUS-18-02 (AC-US-CUS07-004-03): Given the share text, picture and link, when they are read, then they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. | `@owasp A02 AC-SEC-CUS-18-02  (The share text, picture and link)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS07-004-S03 | AC-SEC-CUS-18-03 (AC-US-CUS07-004-04): Given the share call is sent twice with the same idempotency key, when the second arrives, then the same answer is returned and nothing new is created. | `@owasp A04 AC-SEC-CUS-18-03  (The share call is sent twice with the same idempotency key)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-004-S04 | AC-SEC-CUS-18-04 (AC-US-CUS07-004-05): Given a customer sends share requests faster than 30 a minute, when the limit is passed, then further calls are refused with the standard too-many-requests error. | `@owasp A04 AC-SEC-CUS-18-04  (A customer sends share requests faster than 30 a minute)` | 1. Send a request over the stated size, page size or rate, then one just inside it. | 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-004-S05 | AC-SEC-CUS-07-X-06 (AC-US-CUS07-004-06): Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | `@owasp A01 AC-SEC-CUS-07-X-06  (A certificate of tenant A)` | 1. Call it as the D6 customer of another tenant; replace `{certificateId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-004-S01 | pytest API | D6 Customers and progress states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS07-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-004-S02 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS07-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-004-S03 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-004-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-004-S05 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS07-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A signed-in customer - when they call share (API-CRT-03) with another customer's certificate ID : nothing is returned and the standard not-found error is shown. | ShareService.build | ST-CUS07-004-BE-03 | AC-SEC-CUS-18-01 | TC-CUS07-004-S01 |
| A02 | The share text, picture and link - when they are read : they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. | ShareService.build | ST-CUS07-004-BE-03 | AC-SEC-CUS-18-02 | TC-CUS07-004-S02 |
| A04 | The share call is sent twice with the same idempotency key - when the second arrives : the same answer is returned and nothing new is created. | CertificateController.share | ST-CUS07-004-BE-01 | AC-SEC-CUS-18-03 | TC-CUS07-004-S03 |
| A04 | A customer sends share requests faster than 30 a minute - when the limit is passed : further calls are refused with the standard too-many-requests error. | CertificateController.share | ST-CUS07-004-BE-01 | AC-SEC-CUS-18-04 | TC-CUS07-004-S04 |

### US-CUS07-005 Anyone can check a certificate on a public page and learn only the minimum

Type BE | actor Public visitor | routes: API-PUB-01 GET /api/public/v1/certificates/{serial}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-005-S01 | AC-SEC-CUS-24-01 (AC-US-CUS07-005-07): Given a caller with no session, when the public check (API-PUB-01) is called, then it answers; and given the same caller with no session, when any other certificate route is called, then it is refused. Only the check is on the written public-route list. | `@owasp A01 AC-SEC-CUS-24-01  (A caller with no session)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as not applicable (no role) instead of no session (public route); call the action directly although the screen hides the button.<br>3. replace `{serial}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 401 UNAUTHORIZED and a security-log entry; 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-005-S02 | AC-SEC-CUS-24-02 (AC-US-CUS07-005-08): Given a genuine certificate, when the public check answers, then the body holds only valid, first name and last initial, issue date, issuer and programme; no mobile number, dealer, full name, customer ID or internal certificate ID. | `@owasp A02 AC-SEC-CUS-24-02  (A genuine certificate)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS07-005-S03 | AC-SEC-CUS-24-03 (AC-US-CUS07-005-09): Given a serial number whose signed code was changed after signing, when it is checked, then the signature check fails and the page says Not found. | `@owasp A08 AC-SEC-CUS-24-03  (A serial number whose signed code was changed after signing)` | 1. Change one character of the signed value or payload; send a valid one a second time. | the signature check fails: 401 or 403 with the standard error; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-005-S04 | AC-SEC-CUS-24-04 (AC-US-CUS07-005-10): Given an unknown serial number and a changed signed code, when each is checked, then the answer text and the response size are the same, so the caller cannot tell which case it was. | `@owasp A07 AC-SEC-CUS-24-04  (An unknown serial number and a changed signed code)` | 1. Sign in with a wrong value, an unknown user and an inactive user, and compare the answers and the time taken. | one neutral answer with the same delay; a try is counted; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-005-S05 | AC-SEC-CUS-24-05 (AC-US-CUS07-005-11): Given more than 30 checks a minute from one address, when the next check is sent, then it is refused with the standard too-many-requests error. | `@owasp A04 AC-SEC-CUS-24-05  (More than 30 checks a minute from one address)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-005-S06 | AC-SEC-CUS-24-06 (AC-US-CUS07-005-12): Given a serial field that holds hostile strings, spaces, small letters or a very long text, when it is sent, then it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with nothing saved. | `@owasp A03 AC-SEC-CUS-24-06  (A serial field that holds hostile strings, spaces, small letters or a very long text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-005-S07 | AC-SEC-CUS-24-07 (AC-US-CUS07-005-13): Given a failure inside the check (database or signature service), when the request is handled, then the answer is never Genuine; it is the standard failure body and no internal detail. | `@owasp A04 AC-SEC-CUS-24-07  (A failure inside the check (database or signature service))` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-005-S08 | AC-SEC-CUS-24-08 (AC-US-CUS07-005-14): Given serial numbers are issued in order, when someone tries serial numbers one after another, then the rate limit stops them and no response shows more than the minimum data. | `@owasp A04 AC-SEC-CUS-24-08  (Serial numbers are issued in order)` | 1. Send a request over the stated size, page size or rate, then one just inside it. | 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-005-S09 | AC-SEC-CUS-24-09 (AC-US-CUS07-005-15): Given many failed or limited checks, when the stated threshold is passed, then an alert is raised and the checks are in the log without personal data. | `@owasp A09 AC-SEC-CUS-24-09  (Many failed or limited checks)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Repeat failures past the threshold. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; an alarm reaches the named channel; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS07-005-S10 | AC-SEC-CUS-24-10 (AC-US-CUS07-005-16): Given the public page, when any response is read, then the security header set is present and the page is not allowed to be shown inside another site's frame. | `@owasp A05 AC-SEC-CUS-24-10  (The public page - when any response is read : the security header set is present and the)` | 1. Read the response headers of a good call and of an error on a sample of routes. | the project's header set is present on every answer; sensitive answers carry no-store; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-005-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: no session (public route); wrong role: not applicable (no role) | ST-CUS07-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S02 | pytest API | D3 Staff accounts, D4 Programme content, D5 Dealers and QR codes, D6 Customers and progress states | own: no session (public route) | ST-CUS07-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S03 | Jest unit | D3 Staff accounts, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S04 | pytest API | D3 Staff accounts, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S06 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S07 | pytest API | D3 Staff accounts, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S08 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-005-S09 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-07 | Real environment (test or staging) only. Outside it: named skip `needs-alarms-log-store-and-retention`, owner Delivery lead |
| TC-CUS07-005-S10 | pytest API | D3 Staff accounts, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A caller with no session - when the public check (API-PUB-01) is called : it answers; and given the same caller with no session, when any other certificate route is called, then it is refused. Only the check is on the written ... | PublicRoutes.list | ST-CUS07-005-BE-02 | AC-SEC-CUS-24-01 | TC-CUS07-005-S01 |
| A02 | A genuine certificate - when the public check answers : the body holds only valid, first name and last initial, issue date, issuer and programme; no mobile number, dealer, full name, customer ID or internal certificate ID. | PublicCertificateTransformer.toView | ST-CUS07-005-BE-04 | AC-SEC-CUS-24-02 | TC-CUS07-005-S02 |
| A03 | A serial field that holds hostile strings, spaces, small letters or a very long text - when it is sent : it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with ... | SerialParamDto.schema | ST-CUS07-005-BE-03 | AC-SEC-CUS-24-06 | TC-CUS07-005-S06 |
| A04 | More than 30 checks a minute from one address - when the next check is sent : it is refused with the standard too-many-requests error. | PublicCertificateController.check | ST-CUS07-005-BE-01 | AC-SEC-CUS-24-05 | TC-CUS07-005-S05 |
| A04 | A failure inside the check (database or signature service) - when the request is handled : the answer is never Genuine; it is the standard failure body and no internal detail. | CertificateCheckService.check | ST-CUS07-005-BE-05 | AC-SEC-CUS-24-07 | TC-CUS07-005-S07 |
| A04 | Serial numbers are issued in order - when someone tries serial numbers one after another : the rate limit stops them and no response shows more than the minimum data. | CheckAnswerBuilder.genuine | ST-CUS07-005-BE-06 | AC-SEC-CUS-24-08 | TC-CUS07-005-S08 |
| A05 | The public page - when any response is read : the security header set is present and the page is not allowed to be shown inside another site's frame. | PublicCertificateController.check | ST-CUS07-005-BE-01 | AC-SEC-CUS-24-10 | TC-CUS07-005-S10 |
| A07 | An unknown serial number and a changed signed code - when each is checked : the answer text and the response size are the same, so the caller cannot tell which case it was. | CheckAnswerBuilder.notFound | ST-CUS07-005-BE-06 | AC-SEC-CUS-24-04 | TC-CUS07-005-S04 |
| A08 | A serial number whose signed code was changed after signing - when it is checked : the signature check fails and the page says Not found. | CertificateCheckService.check | ST-CUS07-005-BE-05 | AC-SEC-CUS-24-03 | TC-CUS07-005-S03 |
| A09 | Many failed or limited checks - when the stated threshold is passed : an alert is raised and the checks are in the log without personal data. | CheckAlertPolicy.note | ST-CUS07-005-BE-07 | AC-SEC-CUS-24-09 | TC-CUS07-005-S09 |

### US-CUS07-006 Customer sees the Safety Ready certificate on the phone

Type FE | actor Customer | routes: API-CRT-01 GET /api/customer/v1/certificates/current

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-006-S01 | AC-SEC-CUS-16-04 (AC-US-CUS07-006-11): Given a name that contains markup or script, when CUS-16 shows it, then it is shown as text and does not run. | `@owasp A03 AC-SEC-CUS-16-04  (A name that contains markup or script)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-006-S01 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-006-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A name that contains markup or script - when CUS-16 shows it : it is shown as text and does not run. | CertificateCard.render | ST-CUS07-006-FE-03 | AC-SEC-CUS-16-04 | TC-CUS07-006-S01 |

### US-CUS07-007 Customer views the full certificate and downloads the PDF

Type FE | actor Customer | routes: API-CRT-01 GET /api/customer/v1/certificates/current, API-CRT-02 GET /api/customer/v1/certificates/{certificateId}/pdf

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-007-S01 | AC-SEC-CUS-17-04 (AC-US-CUS07-007-08): Given the Download PDF button is tapped twice, when the second request arrives, then no second certificate or second file is made. | `@owasp A04 AC-SEC-CUS-17-04  (The Download PDF button is tapped twice)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-007-S01 | Vitest component | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-011-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-CUS07-008 Customer shares the certificate through the phone's share options

Type FE | actor Customer | routes: API-CRT-01 GET /api/customer/v1/certificates/current, API-CRT-02 GET /api/customer/v1/certificates/{certificateId}/pdf, API-CRT-03 POST /api/customer/v1/certificates/{certificateId}/share

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-008-S01 | AC-SEC-CUS-18-03 (AC-US-CUS07-008-10): Given the share call is sent twice with the same idempotency key, when the second arrives, then the same answer is returned and nothing new is created. | `@owasp A04 AC-SEC-CUS-18-03  (The share call is sent twice with the same idempotency key)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-008-S01 | Vitest component | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-CUS07-010 Anyone checks a certificate on the public page

Type FE | actor Public visitor | routes: API-PUB-01 GET /api/public/v1/certificates/{serial}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-010-S01 | AC-SEC-CUS-24-06 (AC-US-CUS07-010-09): Given a serial field that holds hostile strings, spaces, small letters or a very long text, when it is sent, then it is refused or treated as plain text, no query changes, and the page shows the same "Certificate not found" or a format message with nothing saved. | `@owasp A03 AC-SEC-CUS-24-06  (A serial field that holds hostile strings, spaces, small letters or a very long text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-010-S02 | AC-SEC-CUS-24-07 (AC-US-CUS07-010-10): Given a failure inside the check (database or signature service), when the request is handled, then the page does not say genuine; it shows the standard failure and no internal detail. | `@owasp A04 AC-SEC-CUS-24-07  (A failure inside the check (database or signature service))` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-010-S03 | AC-SEC-CUS-24-10 (AC-US-CUS07-010-11): Given the public page, when any response is read, then the security header set is present and the page is not allowed to be shown inside another site's frame. | `@owasp A05 AC-SEC-CUS-24-10  (The public page - when any response is read : the security header set is present and the)` | 1. Read the response headers of a good call and of an error on a sample of routes. | the project's header set is present on every answer; sensitive answers carry no-store; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-010-S01 | Playwright | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-010-S02 | Vitest component | D3 Staff accounts, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-010-S03 | Playwright | D3 Staff accounts, D4 Programme content | own: no session (public route) | ST-CUS07-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-CUS07-011 Background job makes the certificate PDF and the share image once

Type INT | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS07-011-S01 | AC-SEC-CUS-17-03 (AC-US-CUS07-011-03): Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | `@owasp A08 AC-SEC-CUS-17-03  (A stored certificate file whose content was changed)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS07-011-S02 | AC-SEC-CUS-07-X-07 (AC-US-CUS07-011-04): Given the tenant's logo or wording, when it is put on the PDF, then markup in it is printed as text and nothing runs. | `@owasp A03 AC-SEC-CUS-07-X-07  (The tenant's logo or wording)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS07-011-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS07-011-S02 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS07-011-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS07-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | The tenant's logo or wording - when it is put on the PDF : markup in it is printed as text and nothing runs. | CertificateRenderer.renderPdf | ST-CUS07-011-BE-03 | AC-SEC-CUS-07-X-07 | TC-CUS07-011-S02 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-CUS-07 | Libraries and their versions | no new library is added by this epic as a control; the PDF and QR libraries are chosen at the dependency review of LLD-EPIC-PLT-01 and no criterion of the stories names one |
| A10 | LLD EPIC-CUS-07 | Calls to other addresses made on a user's behalf | no call to another address on a customer's behalf in phase 1; the later message through the tenant's channel uses OutsideCallClient (LLD-EPIC-PLT-01) and no criterion of the stories names it |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A07, A08, A09. Codes marked N/A: A06, A10.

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

Routes of the epic: 4 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-CRT-01 | GET /api/customer/v1/certificates/current | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CRT-02 | GET /api/customer/v1/certificates/{certificateId}/pdf | no | certificateId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CRT-03 | POST /api/customer/v1/certificates/{certificateId}/share | no | certificateId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-PUB-01 | GET /api/public/v1/certificates/{serial} | yes | serial | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-CRT-02 GET /api/customer/v1/certificates/{certificateId}/pdf | certificateId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS07-003-S01 |
| API-CRT-03 POST /api/customer/v1/certificates/{certificateId}/share | certificateId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS07-004-S01 |
| API-PUB-01 GET /api/public/v1/certificates/{serial} | serial | Public route; no tenant data except the serial or code asked for | TC-CUS07-005-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-storage-encryption-backups-and-key-service` | Storage encryption, backups and key service | Delivery lead | TC-CUS07-001-S05 |
| `needs-alarms-log-store-and-retention` | Alarms, log store and retention | Delivery lead | TC-CUS07-005-S09 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 10; cases with no card in the LLD: 0.
