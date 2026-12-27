# PRD · Sprint S06 · Release R3

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S06 is the second and last sprint of release R3 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds the back end of the first customer epic, EPIC-CUS-01 (welcome, registration, consent and code sign-in): the welcome entry opened from a dealer QR code (US-CUS01-001), the consent notice and the withdrawal of a choice (US-CUS01-002), the registration of a customer with name, number and consent (US-CUS01-003), the sending of a one-time code (US-CUS01-004), the check of the code and the start of the customer session (US-CUS01-005) and the delivery of the code by the text message provider (US-CUS01-011). The six stories need each other inside the sprint (the plan marks each as "same sprint, built first"), so they are one oversize sprint of 75 cards. The sprint reuses the platform classes of S01 to S05 as built, among them the real tenant resolver, the audit writer, the secure-input classes and the outside-call client. S06 closes R3 and the foundation, so it ends with the release gate of R3.

| Item | Value |
|---|---|
| Release | R3 (S05, S06) |
| Epic | EPIC-CUS-01 Welcome, registration, consent and code sign-in |
| Stories | US-CUS01-001, US-CUS01-002, US-CUS01-003, US-CUS01-004, US-CUS01-005, US-CUS01-011 |
| Cards | 75 (US-CUS01-001: 14, 002: 15, 003: 15, 004: 13, 005: 11, 011: 7); 73 back end, 2 infrastructure items (a threat note and an alarm file) |
| New test cases | 101 (US-CUS01-001: 10, 002: 18, 003: 22, 004: 14, 005: 28, 011: 9); 31 of them are security `S` tests (3, 6, 5, 5, 9, 3) |
| Tests carried forward | 1569 backend tests and 72 front-end tests of S01 to S05 (63 of them `S` tests) |
| Front end | none in this sprint: the screens of the epic are US-CUS01-007 to 010 (S08); the front end of this sprint is not built and the chat is a separate code base |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-CUS01-001 · Platform opens the welcome entry from a dealer QR code

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-001-01 | AC-CUS-01-01 | Given a valid QR link, when API-AUTH-09 is called, then it returns the tenant logo, programme name, assistant name and label, the languages and the dealer name. | TC-CUS01-001-J01 | TC-CUS01-001-P01 | BE-01, BE-04 |
| AC-US-CUS01-001-02 | AC-CUS-01-05 | Given a kiosk call with a QR code of an active dealer, when the entry is resolved, then the dealer name is returned and the kiosk is registered against that dealer. | TC-CUS01-001-J02 | TC-CUS01-001-P02 | BE-01, BE-04 |
| AC-US-CUS01-001-03 | AC-CUS-01-06 | Given a token that is missing, altered or of a deactivated dealer, when the entry is called, then the answer is 404 or the state DEALER_INACTIVE and no registration can start. | TC-CUS01-001-J03 | TC-CUS01-001-P03 | BE-01, BE-04 |
| AC-US-CUS01-001-04 | AC-SEC-CUS-01-01 | Given the entry is requested without any session, when API-AUTH-09 is called, then it is served because it is on the written public-route list, and no other customer route opens without a valid token. | TC-CUS01-001-S01 (security) | - | BE-01 |
| AC-US-CUS01-001-05 | AC-SEC-CUS-01-02 | Given a dealer token that was changed by hand, when the entry is requested, then no tenant or dealer data is returned and the answer is the standard error. | TC-CUS01-001-S02 (security) | - | BE-04 |
| AC-US-CUS01-001-06 | AC-SEC-CUS-01-03 | Given a dealer token or language value with script text or line breaks, when the entry is requested, then it is treated as plain text and nothing runs or is added to a header. | TC-CUS01-001-S03 (security) | - | BE-02 |

Contract checks: API-AUTH-09 by TC-CUS01-001-C09 on card ST-CUS01-001-BE-01.

### US-CUS01-002 · Platform serves the consent notice and keeps the withdrawal of a choice

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-002-01 | AC-CUS-03-01 | Given the consent screen opens, when API-AUTH-08 is called, then it returns the short summary, the three choices, the never-kept note and the full text link in the customer's language. | TC-CUS01-002-J01 | TC-CUS01-002-P01 | BE-01, BE-06 |
| AC-US-CUS01-002-02 | AC-CUS-03-02 | Given the choices, when the notice is returned, then the learning record is marked needed and cannot be switched off. | TC-CUS01-002-J02 | TC-CUS01-002-P02 | BE-01, BE-06 |
| AC-US-CUS01-002-03 | AC-CUS-03-04 | Given the notice, when it is returned, then it says nothing is kept about children, no Aadhaar number and no face or voice recordings. | TC-CUS01-002-J03 | TC-CUS01-002-P03 | BE-01, BE-06 |
| AC-US-CUS01-002-04 | AC-CUS-03-06 | Given a customer who ticked messages, when they withdraw that choice (API-AUTH-07), then no message is sent to them afterwards; when they withdraw improving the lessons, their answers are no longer used for it. | TC-CUS01-002-J04 | TC-CUS01-002-P04 | BE-01, BE-06 |
| AC-US-CUS01-002-05 | AC-CUS-03-11 | Given the consent record is stored, when it is read, then it shows the choice per item, the notice version and language shown, and the time it was made. | TC-CUS01-002-J05 | TC-CUS01-002-P05 | BE-01, BE-06 |
| AC-US-CUS01-002-06 | AC-SEC-CUS-03-01 | Given the consent text is requested before any sign-in, when API-AUTH-08 is called, then it is served because it is on the public-route list; a withdrawal (API-AUTH-07) without a valid session is refused. | TC-CUS01-002-S01 (security) | - | BE-01 |
| AC-US-CUS01-002-07 | AC-SEC-CUS-03-02 | Given a withdrawal sent for another customer's record, when it is called, then it is refused and no record changes. | TC-CUS01-002-S02 (security) | - | BE-06 |
| AC-US-CUS01-002-08 | AC-SEC-CUS-03-03 | Given a consent choice or its withdrawal, when it is made, then an audit entry records who, what, when and result and the entry cannot be changed afterwards. | TC-CUS01-002-S03 (security) | - | BE-06 |
| AC-US-CUS01-002-09 | AC-SEC-CUS-03-04 | Given consent records, when a response or log line is produced, then the consent record is masked or left out unless the owner of the record asks for it. | TC-CUS01-002-S04 (security) | - | BE-05 |
| AC-US-CUS01-002-10 | AC-SEC-CUS-03-05 | Given the withdrawal is sent twice, when the second call arrives, then it has no second effect and no error is shown to the customer. | TC-CUS01-002-S05 (security) | - | BE-01 |
| AC-US-CUS01-002-11 | AC-SEC-CUS-03-06 | Given consent text from the tenant that contains markup or script, when it is returned, then it is plain text. | TC-CUS01-002-S06 (security) | - | BE-07 |

Contract checks: API-AUTH-07 by TC-CUS01-002-C07 on card ST-CUS01-002-BE-01; API-AUTH-08 by TC-CUS01-002-C08 on card ST-CUS01-002-BE-01.

### US-CUS01-003 · Platform registers a customer with name, number and consent

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-003-01 | AC-CUS-02-02 | Given no name, when API-AUTH-01 is called, then it answers 422 VALIDATION_FAILED naming the name field and nothing is saved. | TC-CUS01-003-J01 | TC-CUS01-003-P01 | BE-01, BE-04 |
| AC-US-CUS01-003-02 | AC-CUS-02-03 | Given a number that is not ten digits (a leading +91 is allowed), when it is called, then it answers 422 naming the mobile field and nothing is saved. | TC-CUS01-003-J02 | TC-CUS01-003-P02 | BE-01, BE-04 |
| AC-US-CUS01-003-03 | AC-CUS-02-04 | Given the learning record choice is not true, when it is called, then the call is refused and nothing is saved. | TC-CUS01-003-J03 | TC-CUS01-003-P03 | BE-01, BE-04 |
| AC-US-CUS01-003-04 | AC-CUS-02-05 | Given valid fields, when it is called, then the consent choices are recorded with the registration and a registrationId is returned before any code is sent. | TC-CUS01-003-J04 | TC-CUS01-003-P04 | BE-01, BE-04 |
| AC-US-CUS01-003-05 | AC-CUS-02-07 | Given a signed dealer token, when the registration is stored, then the customer is linked to that dealer and the body cannot name another dealer. | TC-CUS01-003-J05 | TC-CUS01-003-P05 | BE-01, BE-04 |
| AC-US-CUS01-003-06 | AC-CUS-02-08 | Given the mobile number is already registered, when it is called, then the answer is `alreadyRegistered: true` and no second Customer ID or registration is made. | TC-CUS01-003-J06 | TC-CUS01-003-P06 | BE-01, BE-04 |
| AC-US-CUS01-003-07 | AC-CUS-03-03 | Given the optional choices, when the customer sends them ticked or unticked, then both are stored as sent and the customer may continue with either or both unticked. | TC-CUS01-003-J07 | TC-CUS01-003-P07 | BE-01, BE-04 |
| AC-US-CUS01-003-08 | AC-CUS-03-05 | Given the registration is completed, when the data is read, then it holds no field for a child, an Aadhaar or other identity document number, or a face or voice recording. | TC-CUS01-003-J08 | TC-CUS01-003-P08 | BE-01, BE-04 |
| AC-US-CUS01-003-09 | AC-SEC-CUS-02-01 | Given a name or number with hostile strings, when it is called, then the value is refused or treated as plain text, nothing is stored as code and no query changes. | TC-CUS01-003-S01 (security) | - | BE-02 |
| AC-US-CUS01-003-10 | AC-SEC-CUS-02-03 | Given a registration stored, when the data store is read, then name and mobile number are encrypted with a keyed hash for lookup, and they do not appear in logs or error bodies. | TC-CUS01-003-S02 (security) | - | BE-08 |
| AC-US-CUS01-003-11 | AC-SEC-CUS-02-04 | Given the register call is sent twice (double tap, retry), when the second arrives, then no second registration is made. | TC-CUS01-003-S03 (security) | - | BE-01 |
| AC-US-CUS01-003-12 | AC-SEC-CUS-02-05 | Given valid fields, when it is sent without the signed dealer token or with a token of another tenant, then it is refused and the refusal is written to the security log. | TC-CUS01-003-S04 (security) | - | BE-04 |
| AC-US-CUS01-003-13 | AC-SEC-CUS-02-07 | Given a registration, when it is made, then an audit entry records who (masked number), what (registration, consent choices), when and result. | TC-CUS01-003-S05 (security) | - | BE-04 |

Contract checks: API-AUTH-01 by TC-CUS01-003-C01 on card ST-CUS01-003-BE-01.

### US-CUS01-004 · Platform sends a one-time code to a registered number

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-004-01 | AC-CUS-02-09 | Given the mobile number is already registered, when a code is requested for sign-in, then a code is sent and the sign-in path continues. | TC-CUS01-004-J01 | TC-CUS01-004-P01 | BE-01, BE-04 |
| AC-US-CUS01-004-02 | AC-CUS-02-10 | Given the hand-off to the text message provider fails, when API-AUTH-02 answers, then it returns a clear error and keeps the registration so the customer can try again. | TC-CUS01-004-J02 | TC-CUS01-004-P02 | BE-01, BE-04 |
| {blue}AC-US-CUS01-004-03{/blue} | AC-CUS-04-08 | {blue}Given a code was sent less than 30 seconds ago, when another is requested, then it is refused with the wait left; after that time a new code is sent and the old one stops working.{/blue} | TC-CUS01-004-J03 | TC-CUS01-004-P03 | BE-01, BE-04 |
| {blue}AC-US-CUS01-004-04{/blue} | AC-CUS-04-09 | {blue}Given 5 code requests in an hour for one number, when a sixth is made, then it is refused with a wait message.{/blue} | TC-CUS01-004-J04 | TC-CUS01-004-P04 | BE-01, BE-04 |
| AC-US-CUS01-004-05 | AC-SEC-CUS-02-02 | Given a number of any state, when a code is requested, then the answer to a third party does not reveal more than the screen's own states and repeated requests are limited. | TC-CUS01-004-S01 (security) | - | BE-04 |
| AC-US-CUS01-004-06 | AC-SEC-CUS-04-01 | Given a one-time code, when it is stored, then only a keyed hash is in the data store; it is made from the secure random source and is never in a response, a log line or an error body. | TC-CUS01-004-S02 (security) | - | BE-05 |
| AC-US-CUS01-004-07 | AC-SEC-CUS-04-02 | Given repeated code requests over the limit, when another arrives, then it is limited with the standard error and the answer does not say whether the number has an account. | TC-CUS01-004-S03 (security) | - | BE-06 |
| AC-US-CUS01-004-08 | AC-SEC-CUS-01-X-02 | Given the code numbers (life, tries, wait, requests per hour), when code needs them, then they are read from typed central configuration and not written in the code. | TC-CUS01-004-S04 (security) | - | BE-11 |
| AC-US-CUS01-004-09 | AC-SEC-CUS-01-X-03 | Given the sign-in flow, when the design is reviewed, then a short threat note exists with abuse cases (code guessing, number harvesting, text message pumping) and the controls that answer them. | TC-CUS01-004-S05 (security) | - | IN-01 |

Contract checks: API-AUTH-02 by TC-CUS01-004-C02 on card ST-CUS01-004-BE-01.

### US-CUS01-005 · Platform checks the code and starts the customer session

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-005-01 | AC-CUS-04-03 | Given a correct code within its life, when API-AUTH-03 is called, then the session starts and the customer data is returned. | TC-CUS01-005-J01 | TC-CUS01-005-P01 | BE-01, BE-04 |
| AC-US-CUS01-005-02 | AC-CUS-04-04 | Given a first successful verify for this number, when the session starts, then the platform generates the Customer ID and keeps it; the customer is not asked for any ID. | TC-CUS01-005-J02 | TC-CUS01-005-P02 | BE-01, BE-04 |
| AC-US-CUS01-005-03 | AC-CUS-04-05 | Given a returning customer, when they verify a new code for the same mobile number on another device or on the kiosk, then they get the same Customer ID and progress. | TC-CUS01-005-J03 | TC-CUS01-005-P03 | BE-01, BE-04 |
| AC-US-CUS01-005-04 | AC-CUS-04-06 | Given a wrong code, when it is verified, then the answer is CODE_WRONG with the tries left and the count goes down. | TC-CUS01-005-J04 | TC-CUS01-005-P04 | BE-01, BE-04 |
| AC-US-CUS01-005-05 | AC-CUS-04-07 | Given the code was used once, when the same code is sent again, then it is refused as a wrong code. | TC-CUS01-005-J05 | TC-CUS01-005-P05 | BE-01, BE-04 |
| {blue}AC-US-CUS01-005-06{/blue} | AC-CUS-04-10 | {blue}Given a code older than 5 minutes, when it is verified, then the answer is CODE_EXPIRED and the code is refused.{/blue} | TC-CUS01-005-J06 | TC-CUS01-005-P06 | BE-01, BE-04 |
| {blue}AC-US-CUS01-005-07{/blue} | AC-CUS-04-11 | {blue}Given 5 wrong tries for one code, when another is tried, then the answer is CODE_LOCKED with `lockedUntil` and nothing is checked.{/blue} | TC-CUS01-005-J07 | TC-CUS01-005-P07 | BE-01, BE-04 |
| {blue}AC-US-CUS01-005-08{/blue} | AC-CUS-04-13 | {blue}Given the customer is signed in on the kiosk or the phone, when the session is used, then it follows the idle and longest-session rule set by the tenant (90 seconds with a 20-second notice; 8 hours).{/blue} | TC-CUS01-005-J08 | TC-CUS01-005-P08 | BE-01, BE-04 |
| AC-US-CUS01-005-09 | AC-CUS-01-X-02 | Given the pilot start, when customers sign in, then no daily Customer ID file from the tenant is needed. | TC-CUS01-005-J09 | TC-CUS01-005-P09 | BE-01, BE-04 |
| AC-US-CUS01-005-10 | AC-SEC-CUS-04-03 | Given a code that is wrong, expired, used or locked, when the customer is told, then the text does not reveal the correct code or the account state beyond the screen's own states. | TC-CUS01-005-S01 (security) | - | BE-04 |
| AC-US-CUS01-005-11 | AC-SEC-CUS-04-04 | Given a successful verify, when the cookies are set, then the access and refresh values are http-only, secure and not sent on cross-site requests, and a new session value is issued; an old session value no longer works. | TC-CUS01-005-S02 (security) | - | BE-05 |
| AC-US-CUS01-005-12 | AC-SEC-CUS-04-05 | Given two verify calls with the same code arrive at the same moment, when both are handled, then only one succeeds and one session is issued. | TC-CUS01-005-S03 (security) | - | BE-04 |
| AC-US-CUS01-005-13 | AC-SEC-CUS-04-06 | Given the customer session ends (idle, longest time, exit), when it ends, then it is revoked, removed from the list of active sessions and an audit entry is written. | TC-CUS01-005-S04 (security) | - | BE-05 |
| AC-US-CUS01-005-14 | AC-SEC-CUS-04-07 | Given the verify response, when it is returned, then it tells browsers and proxies not to store it. | TC-CUS01-005-S05 (security) | - | BE-01 |
| AC-US-CUS01-005-15 | AC-SEC-CUS-04-08 | Given a code that is not six digits, when it is sent, then the server refuses it naming the field and nothing is checked. | TC-CUS01-005-S06 (security) | - | BE-02 |
| AC-US-CUS01-005-16 | AC-SEC-CUS-04-09 | Given any sign-in success, failure or lock-out, when it happens, then an audit entry with who (masked number), what, when and result is written; repeated failures past the threshold raise an alert. | TC-CUS01-005-S07 (security) | - | BE-04 |
| AC-US-CUS01-005-17 | AC-SEC-CUS-04-10 | Given the permission or token check fails inside the server, when a request is handled, then it is refused, never allowed. | TC-CUS01-005-S08 (security) | - | BE-04 |
| AC-US-CUS01-005-18 | AC-SEC-CUS-04-11 | Given a staff access token, when it is sent to a customer route, then it is refused because the customer and staff tokens have different audiences. | TC-CUS01-005-S09 (security) | - | BE-05 |

Contract checks: API-AUTH-03 by TC-CUS01-005-C03 on card ST-CUS01-005-BE-01.

### US-CUS01-011 · Text message provider delivers the one-time code

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-011-01 | AC-CUS-02-11 | Given the text message provider fails, when the send job fails three times, then the job goes to the dead-letter queue and an alarm is raised for the one-time code send failures. | - | TC-CUS01-011-P01 | BE-01 |
| AC-US-CUS01-011-02 | AC-CUS-02-12 | Given the tenant has chosen another text message connector, when a code is requested, then it is sent through that connector with no change to the screens. | - | TC-CUS01-011-P02 | BE-01 |
| AC-US-CUS01-011-03 | AC-CUS-01-X-01 | Given the tenant has not provided a text message connector, when a code is requested, then the request is refused with a clear error and an alarm is raised for the tenant set-up. | - | TC-CUS01-011-P03 | BE-01 |
| AC-US-CUS01-011-04 | AC-SEC-CUS-02-06 | Given the text message provider is called, when it is slow or fails, then the call times out, is retried within the stated limit and the failure does not expose provider details to the customer. | TC-CUS01-011-S01 (security) | - | BE-01 |
| AC-US-CUS01-011-05 | AC-SEC-CUS-01-X-01 | Given the connector settings and keys, when they are read, then they are held in the secret service and never appear in the repository, logs or responses. | TC-CUS01-011-S02 (security) | - | BE-01 |
| AC-US-CUS01-011-06 | AC-SEC-CUS-01-X-04 | Given the send job, when a step fails after the code record was written, then the writes are undone or the job is retried so that no code exists that was never sent. | TC-CUS01-011-S03 (security) | - | BE-01 |

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (v0.1), slices 1 to 5 and 11. The sub-task documents are `docs/modules/CUS/subtasks/EPIC-CUS-01/SUBTASKS-US-CUS01-001-v0.1.md`, `-002-`, `-003-`, `-004-`, `-005-` and `-011-`.

Pseudo-code already copied into `source-code/backend` by this `/prd` run (copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the copied files):

| Story | Files copied by `copy_pseudo.py` | Copied by hand (not a code suffix) | Not overwritten |
|---|---|---|---|
| US-CUS01-001 | 13 | none | `config/public-routes.ts` (the card extends the existing file) |
| US-CUS01-002 | 15 | none | none |
| US-CUS01-003 | 14 | none | `tests/tenancy/tenancy-probe.ts` (the card extends the existing file) |
| US-CUS01-004 | 12 | `docs/foundation/threat-notes/customer-sign-in.md` (card 004-IN-01) | none |
| US-CUS01-005 | 11 | none | none |
| US-CUS01-011 | 6 | `infra/monitoring/sms-dead-letter-alarm.tf` (card 011-IN-01) | none |

The copy used `--target source-code --only backend/` once per story and the default flat layout, as in S03 to S05. The migrations keep the name the LLD gives (`YYYYMMDDHHmm_create_..._tables.ts`), as before. The structure check passes after two housekeeping steps (see the DECISIONS-LOG): three `.gitkeep` files removed (rule G5) and five B5 entries put in `structure-allowlist.json` for the repository folders copied with `contract.ts` only (each card removes its entry).

## 4. Out of scope

- Every other story of the release plan. In particular the customer screens of EPIC-CUS-01 (US-CUS01-007 to 010, S08), the saved language (US-CUS01-006, S07), the later customer epics (CUS-02 onward), the dealer QR class of the tenants epic (TEN-02), the tenants epic and the staff epics.
- The chat: it comes from a separate code base and is not built here.
- Wiring: the Nest module that binds the controllers, the real repositories, the real text message provider, the real dealer-token verifier and the real tenant settings reader; the order of the global guards; the choice of the first sign-in route list at start. Where a story needs an outside system, the card keeps a port with an in-memory fake (database, text messages, cache, key service, dealer token verifier, kiosk registration, tenant settings).
- Real outside systems: no real database (repositories are tested as SQL text with a recording runner, as in S03), no text message provider account, no cache server, no mail. Semgrep is not run (decision L-38); hand checks are made and noted in each security gate note. The alarm file is checked as text; no `terraform plan` is run.
- Production code and tests: this file only plans them (`/dev` builds).

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-01 (story number 000) | none exist | none needed |
| Platform classes called (S01 to S05) | built: `AuditWriter`, `HmacSigner`, `PublicRouteList`, `RateLimitGuard`, `ResponseMapper`, `SafeHeaderValue`, `SecurityEventEmitter`, `SecurityHeadersInterceptor`, `StrictValidationPipe`, `TenantContext`, `TenantContextInterceptor`, `TransactionHelper`, `BaseModel`, `OutboxDispatcher`, `KeyServicePort`, `OutsideCallClient`, the token and session classes, the real tenant resolver | reused as built; nothing to build first |
| Dealer QR token verifier (tenants epic, EPIC-TEN-02) | not built | `DealerTokenPort` with `InMemoryDealerTokenVerifier` (card 001-BE-06, 001-BE-07) |
| Kiosk registration and tenant settings readers | not built | `KioskRegistrationPort`, `TenantSettingsPort` with in-memory fakes (cards 001-BE-08 to 001-BE-11) |
| Text message provider (outside system) | none | `TextMessagePort` with `InMemoryTextMessage` (cards 011-BE-02, 011-BE-03); the real provider is a later wiring |
| Cards of the six stories that call each other | in this sprint | one build order across stories (TASKS.md); two paper-only cycles broken, see the DECISIONS-LOG |
| TBD-Future (real database, cache, key service, Semgrep, mail, provider) | no servers here | ports with in-memory fakes; SQL checked as text |
| No new npm package | rule | hashing, random numbers and signing use `node:crypto`; if a card truly needs a package, stop and report |

## 6. Tests carried forward

All 1569 backend tests of S01 to S05 (191 files) and the 72 front-end tests (7 files) must stay green (baseline of S06, Task 0). Sources: `docs/releases/R3/sprints/S05/test-results/summary.md` (closing run `regression/2026-12-27_closing/`, `test-names.txt` for the by-name comparison), and the summaries of S01 to S04. 63 of them are security (`S`) tests.

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 and S02 (release R1) | US-PLT01-007, 011, 013, 014, 015, 016 and the scaffold | 59 | 502 (25 `S`) | `source-code/backend`, `npm test` |
| S03 (release R2) | US-PLT01-001, 005, 006, 008, 010, 012 | 78 | 505 (18 `S`) | `source-code/backend`, `npm test` |
| S04 (release R2) | US-PLT01-002, 003 (back end part), 004 | 22 | 323 (9 `S` in the back end) | `source-code/backend`, `npm test` |
| S05 (release R3) | US-PLT01-009, US-PLT02-003 | 32 | 239 (7 `S`) | `source-code/backend`, `npm test` |
| S04 (release R2) | US-PLT01-003 (front end part) | 7 | 72 (4 `S`) | `source-code/frontend/tests/unit`, `npm run test:unit` in the back end (vitest) |
| All | **Total** plus the e2e test of the scaffold (`npm run test:e2e`, 1 test) | **191 + 7** | **1569 + 72** (+1 e2e) | |

Count that must stay green after this sprint: 1569 + 72 of S01 to S05, plus the 101 new test cases of S06 (31 of them `S` tests), plus the unit and spec tests of the cards; 94 `S` tests after S06. The comparison is by test name against a run of the baseline commit, as in S03 to S05. As the sprint closes the release, the release gate re-runs the same set for all of R1, R2 and R3.

## 7. Test results folders

`docs/releases/R3/sprints/S06/test-results/` with `jest/` (the Vitest unit and API results of the back end; the project runs Vitest, the folder name is the skill name), `security/` (the `S` tests and the security gate notes) and `regression/` (baseline and closing). The sprint has no screen, so no `e2e/` folder and no UX fidelity task. The release gate of R3 is written to `docs/releases/R3/test-results/regression/<date>_release/`.

## 8. Tasks

See `TASKS.md` in this folder: 83 tasks (Task 0 baseline, 6 test-placeholder tasks, 75 card tasks, closing regression with the release gate of R3).
