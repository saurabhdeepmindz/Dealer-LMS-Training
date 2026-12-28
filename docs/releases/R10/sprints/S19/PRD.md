# PRD · Sprint S19 · Release R10

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents.

[TOC]

## 1. Overview

Sprint S19 is the first sprint of release R10. It builds two server-side parts of the assistant window: the tenant's waiting, refusal and error messages in each language (US-CUS04-006, API-AST-06), and the record of unanswered questions with an audit entry for each answer (US-CUS04-007, internal). No screen is built.

| Item | Value |
|---|---|
| Release | R10 (S19, S20); S20 closes it |
| Stories | US-CUS04-006 (9 cards), US-CUS04-007 (3 cards) |
| New test cases | 18 |
| Screens | none |

## 2. Goals and acceptance criteria

### US-CUS04-006 · Platform gives the tenant's waiting, refusal and error messages in each language

As a customer, I want every message the avatar says to be in my language and to match what happened, so that I am never left in silence.

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-006-01 | Given the tenant has set the waiting wording and times, when the messages are read, then the message for about 3 seconds is "Let me think about that" by default and the wording and the time are tenant settings in each language. |
| AC-US-CUS04-006-02 | Given the tenant has switched the fallback off or its limit is reached, when the messages are read, then there is a message that the assistant can answer only from approved answers now. |
| AC-US-CUS04-006-03 | Given a complaint, payment, refund or certificate problem, when the messages are read, then the person-needed message carries the contact the tenant has set. |
| AC-US-CUS04-006-04 | Given any waiting, refusal or error case, when the avatar says a message, then it comes from the tenant's message set in the customer's language, never from the chat component's own wording. |
| AC-US-CUS04-006-05 | Given the platform shows a waiting, refusal or error message, when the tenant has changed its wording or times, then the new wording applies in each language the tenant offers, an empty message is not allowed, and the message is never sent to the language model. |
| AC-US-CUS04-006-06 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. |

### US-CUS04-007 · Platform records unanswered questions and keeps an audit trail of answers

As the tenant's content owner, I want every question without an approved answer recorded, so that I can write the missing answers and review what the model said.

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-007-01 | Given a question has no approved answer, whether or not the fallback answered it, when the chat component returns, then the platform stores one unanswered-question record with the question text, the dealer and the date, without personal details, and shows it to the content owner (FR-046). |
| AC-US-CUS04-007-02 | Given a language-model answer is returned, when the platform handles it, then it carries the tenant's label and is recorded for review, and the question is listed as unanswered. |
| AC-US-CUS04-007-03 | Given a speech clip or typed question that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored with the unanswered question and the log lines are masked. |
| AC-US-CUS04-007-04 | Given an answer is given, when it is shown, then an audit entry with the question, the answer version or model, the time and the result is written (FR-026.4). |

## 3. Architecture

The design is in `docs/modules/CUS/lld/EPIC-CUS-04/` (slices 6 and 7); it is linked, not redrawn. A controller in `apps/customer-api/src/controllers/assistant/`; services, ports and stand-ins in `libs/assistant`.

## 4. Out of scope

- The window screens (US-CUS04-008 to 014), the typed and spoken question (US-CUS04-003, 004).
- The unanswered-question recorder and the answer log themselves (US-CUS05-006, 007, sprint S23) and the content owner's list.
- The chat component.

## 5. Dependencies and stand-ins

Built and reused: the platform classes of S01 to S04 (guards, strict validation, response mapper, tenant context, audit writer, log masker, security events).

| Port | Stand-in | Real owner |
|---|---|---|
| TenantMessagesPort | InMemoryTenantMessages | EPIC-TEN-01 (tenant settings) |
| Unanswered-question and answer-log ports | in-memory stubs | EPIC-CUS-05 (S23) |

Until those epics are built, the messages come from the standard wording and the records are kept in memory only.

## 6. Tests carried forward

Every test of S01 to S18 and of S17.5 must stay green. Reference counts of the S18 closing run: back end 500 files and 3726 tests, 1 e2e, front end 125 files and 1325 tests, 55 browser checks. The case IDs per sprint are in `docs/modules/CUS/test-results-index/INDEX.md`.

## 7. Open points for the owner

| No. | Point | Suggested - to confirm |
|---|---|---|
| O-1 | AC-US-CUS04-006-06 asks for a security-log entry for a caller without a session; the platform writes none for 401 (the same point as in S18) | Keep the platform rule and change the criterion, or change the platform rule in a security task |
| O-2 | P-1: who owns the recorder and the answer log | EPIC-CUS-05 writes them; this sprint writes the call site and the ports |
| O-3 | TBD-CUS04-07: the fallback-off and 15-second messages have no drawn state | Keep them in the message set |
| O-4 | Hindi wording of the standard messages | A native speaker checks it |

## 8. Related documents

- `TASKS.md`, `DECISIONS-LOG.md` in this folder
- `docs/releases/R10/RELEASE.md`, `docs/releases/RELEASE-PLAN-v0.2.md`
