# PRD · Sprint S20 · Release R10

**Version 0.1** · 29 Dec 2026 · Draft for sprint planning
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents.

[TOC]

## 1. Overview

S20 closes release R10. It builds the platform side of asking the assistant: a typed question (US-CUS04-003), a spoken question (US-CUS04-004), the hand-over to the chat component with the checks on what comes back (US-CUS04-015), and the call to the tenant's speech service with no audio kept (US-CUS04-016). No screen.

| Item | Value |
|---|---|
| Release | R10 (S19, S20) |
| Stories | US-CUS04-003 (9 cards), 004 (8), 015 (8), 016 (4) |
| New test cases | 56 |

## 2. Goals and acceptance criteria

### US-CUS04-003 · Platform takes a typed question, checks it and passes it to the chat component

As a customer, I want my typed question checked and answered, or refused kindly, so that I always know what happened.

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-003-01 | Given the customer asks by text in English, Hindi or Hinglish, when the question is received, then it is accepted and passed on with the language of the screen; the chat component returns the answer in the customer's language. |
| AC-US-CUS04-003-02 | Given a question has been sent, when a second question arrives in the same session before the first is answered, then it is refused (conflict) and the first stays in progress. |
| AC-US-CUS04-003-03 | Given the customer sends an empty text box, when the question is received, then nothing is passed on as a question and the answer kind is empty. |
| AC-US-CUS04-003-04 | Given the words are in a language the programme does not offer or are not words, when the question is checked, then the answer kind is wrong-language or unreadable and the message names English and Hindi. |
| AC-US-CUS04-003-05 | Given a typed question longer than the tenant's character limit, when it is received, then it is refused naming the field and nothing is answered. |
| AC-US-CUS04-003-06 | Given rude or unsafe wording, when it is checked, then the answer is a calm reply that does not repeat the words; after the tenant's number of such messages in the session the answer is the going-back-to-road-safety message with the suggested questions. |
| AC-US-CUS04-003-07 | Given outside questions in a row at the tenant's number, when the next refusal would come, then the answer gives examples of what the assistant can help with, as questions the customer can tap. |
| AC-US-CUS04-003-08 | Given a question is typed or spoken, when it is checked, then the same rules apply to both. |
| AC-US-CUS04-003-09 | Given a typed question that is empty, longer than the tenant's limit (300 by default) or has a wrong language value, when it is sent to API-AST-03, then the server refuses it with the standard error naming the field and nothing is answered. |
| AC-US-CUS04-003-10 | Given the same question sent twice (double tap, retry), when the second arrives with the same idempotency key, then it has no second effect and no second answer is logged. |
| AC-US-CUS04-003-11 | Given more questions in a minute than the stated rate for one session, when another is sent, then it is limited with the standard error and the window shows the 'try again' message. |
| AC-US-CUS04-003-12 | Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. |
| AC-US-CUS04-003-13 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. |

### US-CUS04-004 · Platform takes a spoken question, turns it into text and checks it like a typed one

As a customer, I want to ask by speaking, so that I do not have to type.

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-004-01 | Given the customer sends a speech clip, when it is turned into text, then the text is returned as the customer's question before the answer, and the clip is discarded. |
| AC-US-CUS04-004-02 | Given the question was spoken and is outside the guardrails, when the speech has been turned into text, then the text is shown in the transcript as the customer's question and the same refusal message is shown; the question never reaches the language model. |
| AC-US-CUS04-004-03 | Given the speech is empty or unclear, when it is turned into text, then no question is made and the answer kind asks the customer to repeat or type. |
| AC-US-CUS04-004-04 | Given a clip longer than the tenant's time limit (30 seconds by default), when it is received, then it is refused, nothing is passed on and the message asks for a shorter question. |
| AC-US-CUS04-004-05 | Given a speech clip that is of the wrong type (by content), longer than 30 seconds or too large, when it is sent to API-AST-04, then it is refused with the standard error (413 for size) and is not kept. |
| AC-US-CUS04-004-06 | Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). |

### US-CUS04-015 · Platform passes the question to the chat component and shows what it returns

As the tenant's administrator, I want the platform to hand each question to the chat component with the right data and to show only checked answers, so that the chat can be swapped without a change to content, scores or records.

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-015-01 | Given the platform opens the window or sends a question, when it calls the chat component, then it passes the signed-in session's customer reference, tenant, language, the tenant's limits (character limit, speech time limit, voice conversation length, fallback on or off and usage limit, label) and the approved content to answer from; the chat component does not read the platform database directly. |
| AC-US-CUS04-015-02 | Given the chat component answers, when it returns, then it returns the answer text, the answer video id (or none), whether the answer is a fallback answer, the label, and an unanswered-question record when no approved answer fitted; the platform shows nothing if this is missing. (The format is open point P-2.) |
| AC-US-CUS04-015-03 | Given the guardrails are applied, when a question is typed or spoken, then the same rules apply to both; the spoken question is first turned into text, shown as the customer's question and then checked. |
| AC-US-CUS04-015-04 | Given the chat component returns no approved answer and the tenant fallback is on, its limit is not used up and the question is inside the guardrails, when the answer arrives, then the platform shows it as text with the tenant label and no video. |
| AC-US-CUS04-015-05 | Given the chat component builds a language-model answer from the tenant's approved content, when the answer is returned, then the chat component returns it only after checking it against the guardrails; an answer that fails the check is replaced by the polite refusal (only the chat code base can meet this: open point P-11). |
| AC-US-CUS04-015-06 | Given a question is outside road safety and the vehicle, or asks for medical, legal or competitor advice, or for personal details, when the chat component returns a refusal, then the window shows the tenant's polite refusal in the customer's language, typed or spoken alike; a price, finance or buying question is referred to a salesperson and safety is never tied to a sale. |
| AC-US-CUS04-015-07 | Given a complaint, payment, refund or certificate problem, when the chat component returns the person-needed kind, then the platform shows the tenant's message and the question is not sent to the language model. |
| AC-US-CUS04-015-08 | Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. |
| AC-US-CUS04-015-09 | Given the chat component is slow or failing, when the platform calls it, then the call times out, no provider or internal detail reaches the customer, and repeated calls back off and stop after a stated number. |
| AC-US-CUS04-015-10 | Given a new assistant interface, when the design is reviewed, then a short threat note exists for the assistant (abuse cases: prompt injection, flooding, personal data in questions) and the controls that answer them (gap G8). |
| AC-US-CUS04-015-11 | Given the platform calls the speech service or the chat component, when it needs a key, then the key is read from the secrets store and no key appears in the repository, logs or responses. |

### US-CUS04-016 · Platform turns speech into text with the tenant's speech service and keeps no recording

As the tenant's administrator, I want speech turned into text with my own speech provider and its keys, with no voice kept, so that the cost is mine and the customers' voices are not stored.

| Criterion | Meaning |
|---|---|
| AC-US-CUS04-016-01 | Given the platform calls the speech service, when it needs a key, then the key is read from the secret service and no key appears in the repository, logs or responses. |
| AC-US-CUS04-016-02 | Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). |
| AC-US-CUS04-016-03 | Given a speech clip that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored and the log lines are masked. |
| AC-US-CUS04-016-04 | Given the device or the tenant has no usable speech service, when the customer taps the microphone, then the answer of the platform lets the avatar say how to allow it or invites the customer to type. |

## 3. Architecture

LLD of EPIC-CUS-04, slices of these four stories. Controllers in `apps/customer-api`; services and policies in `libs/assistant`; the speech call runner in `libs/speech`.

## 4. Out of scope

- The chat component and the language model.
- The real chat and speech adapters (EPIC-CUS-05, decided by the owner on 29 Dec 2026).
- The window screens.

## 5. Dependencies and stand-ins

S18 and S19 services (limits, messages, answer recording) and the platform classes. `ConversationPort` and `SpeechPort` have stand-ins only, so R10 has no working chat connection.

## 6. Tests carried forward

Every test of S01 to S19: back end 513 files and 3773 tests, 1 e2e, front end 126 files and 1329 tests, 55 browser checks.

## 7. Open points for the owner

The open points of LLD section 11 keep their suggested answers.

## 8. Related documents

- `TASKS.md`, `DECISIONS-LOG.md`, `docs/releases/R10/RELEASE.md`
