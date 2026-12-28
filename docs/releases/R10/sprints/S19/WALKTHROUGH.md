# Walkthrough · Sprint S19 · Release R10

28 Dec 2026.

## What was built

| Story | What it does |
|---|---|
| US-CUS04-006 | `GET /api/customer/v1/assistant/messages` (API-AST-06): 18 message cases in English and Hindi, the four waiting times and the support contact. A tenant may change any of them; a blank one keeps the standard wording. |
| US-CUS04-007 | `AnswerRecordingService.afterAnswer`: after each answer it writes the answer log and the audit entry, and records a question that had no approved answer, without numbers, e-mail addresses or the customer's name. A failed write raises an alarm and never blocks the answer. |

## How it fits together

Both are in `libs/assistant`; the route is in `apps/customer-api`. The tenant settings, the recorder and the answer log are ports with in-memory stand-ins. `AnswerRecordingService` has no caller yet: the question intake of S20 calls it.

## To confirm

1. Hindi wording of the standard messages (native speaker).
2. The standard wording itself, taken from HF-CUS-10, and the two cases added for it (try again, voice time over).
3. A request without sign-in writes no security-log entry (same point as in S18).
4. Names of other people in a question are not removed until S23.
