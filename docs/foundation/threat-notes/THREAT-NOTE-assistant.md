<!--
  @lld EPIC-CUS-04 v0.1
  @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
  @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/docs/foundation/threat-notes/THREAT-NOTE-assistant.md
  @lld-synced v0.1
  @status built
  @subtask ST-CUS04-015-IN-01
  @story US-CUS04-015
  @contract none (document)
  @slice 15  @action new  @kind doc
-->

<!--
  Class RTM: ST-CUS04-015-IN-01 | US-CUS04-015 | none (document) | criteria none of its own (platform controls apply)
  @class AssistantThreatNote
  @owasp A04 AC-SEC-CUS-04-X-01
  Control (A04): A threat note for the assistant exists with the control for each abuse case [Reuse ThreatNoteTemplate (LLD-EPIC-PLT-01)]
  In plain words: A short document the build and the review use.
  @dependencies ThreatNoteTemplate (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01)
  Limits: class within 250 lines, each method within 30 lines (LLD section 6).
-->

# Threat note: asking the assistant a question

## Flow

| Item | Value |
|---|---|
| Flow | A customer types or speaks a question; the platform checks it, passes the text to the chat component and shows what comes back |
| Epic and story | EPIC-CUS-04 and US-CUS04-015 (also US-CUS04-003, US-CUS04-004, US-CUS04-016) |
| Who uses it | A signed-in customer, on a phone or on a dealer kiosk |
| What is protected | What the assistant says in the tenant's name; personal data a customer types or speaks; the tenant's provider keys and bill |

## Abuse cases

| Abuse case | Who | How |
|---|---|---|
| A1 | A customer who wants the assistant to say something it must not | Types or speaks instructions to the model (prompt injection), or unsafe or off-topic questions |
| A2 | A customer or a script | Sends very many or very long questions or clips, or many at once, to run up the provider bill or block the service (flooding) |
| A3 | Any customer, often without meaning harm | Says a name or mobile number in a question or clip, which could then be stored or logged (personal data in questions) |

## Controls

| Control | Answers | Where it is built or tested |
|---|---|---|
| Typed and spoken questions take the same path: a spoken one is turned into text and goes through the same checks and guardrails as a typed one | A1 | QuestionIntakeService.handleText, SpeechIntakeService; TC-CUS04-004 cases |
| The chat answer is shown only when it has every field of the agreed shape; wording for refusals comes from the tenant's message set, never from the chat | A1 | ChatResultValidator, ChatAnswerMapper; TC-CUS04-015 cases |
| Outside-topic and rude questions are counted for each session and the tenant's limit applies | A1 | QuestionStateStore |
| Text length, language, clip type, length and size are limited on the server; one question at a time for each session; rate limit on both routes | A2 | QuestionLimitsPolicy, SpeechClipPolicy, QuestionStateStore.begin, RateLimit |
| Outside calls have a time limit, a retry limit and a circuit breaker; a check that fails refuses | A2 | AssistantOutsideCalls, FailClosedRunner |
| No audio is kept; numbers, e-mail addresses and the customer's name are removed before a question is stored or audited; log lines are masked | A3 | ClipDisposer, AnswerRecordingService, LogMasker; TC-CUS04-016, TC-CUS04-007-S01 |

## Residual risk

The guardrails against prompt injection live in the chat component, which is another code base and is not connected yet: the platform cannot prove them. Names of other people are removed from stored questions only when US-CUS05-006 builds the free-text masker (sprint S23). The text sent to the chat and to the speech provider is the text as asked. The speech provider is not connected: its own retention must be checked when it is chosen.

## Review

| Item | Value |
|---|---|
| Written by | Sprint S20 build (assistant) |
| Reviewed by | Not signed yet: the reviewer signs once, at the review of this sprint |
| Date | 2026-12-29 |
