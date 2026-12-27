# Sub-tasks · US-CUS05-001 Platform gives the chat the tenant's assistant settings and wording

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-001 Platform gives the chat the tenant's assistant settings and wording |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 6 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-01, TBD-CUS05-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-001-01 | AC-CUS-05-X-03 | Given a tenant's language list, when a language is added later, then the assistant offers it for that tenant after its wording and speech mapping are set, with no change for other tenants. | TC-CUS05-001-J01 | TC-CUS05-001-P01 | ST-CUS05-001-BE-01 |
| AC-US-CUS05-001-02 | AC-CUS-05-X-06 | Given the tenant's voice conversation length (5 minutes by default), when the customer has used the microphone for that time, then the platform stops accepting speech and typing still works; the length is a tenant setting. | TC-CUS05-001-J02 | TC-CUS05-001-P02 | ST-CUS05-001-BE-01 |
| AC-US-CUS05-001-03 | AC-CUS-05-X-14 | Given a fallback answer is shown, when the customer reads it, then it carries the tenant's label (Agent response by default, tenant can change it) and the assistant itself stays labelled AI assistant by default. | TC-CUS05-001-J03 | TC-CUS05-001-P03 | ST-CUS05-001-BE-01 |
| {blue}AC-US-CUS05-001-04{/blue} | AC-CUS-05-X-18 | {blue}Given the first tenant has not recorded that it accepts the fallback with its guardrails (OI-009, Q-024), when the tenant is set up, then the fallback stays off for that tenant.{/blue} | TC-CUS05-001-J04 | TC-CUS05-001-P04 | ST-CUS05-001-BE-01 |
| AC-US-CUS05-001-05 | AC-SEC-CUS-05-X-02 | Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | TC-CUS05-001-S01 (security) | - | ST-CUS05-001-BE-01, ST-CUS05-001-BE-02, ST-CUS05-001-BE-07 |
| AC-US-CUS05-001-06 | AC-SEC-CUS-05-X-14 | Given an answer, a fallback review or a setting change (switch, limit, label), when it happens, then an entry with who, what, when and result is written to the audit log. | TC-CUS05-001-S02 (security) | - | ST-CUS05-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FileChecker | ST-PLT01-004-BE-01 | ST-CUS05-001-BE-04 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-CUS05-001-BE-07 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS05-001-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| FallbackLimitPolicy | ST-CUS05-002-BE-01 | ST-CUS05-001-BE-05 |
| ChatPolicyPort | ST-CUS05-002-BE-02 | ST-CUS05-001-BE-06 |
| VoiceBudgetPolicy | ST-CUS05-003-BE-03 | ST-CUS05-001-BE-05 |
| ConversationPort | ST-CUS05-005-BE-01 | ST-CUS05-001-BE-04, ST-CUS05-001-BE-05, ST-CUS05-001-BE-06 |
| ConversationFactory | ST-CUS05-005-BE-04 | ST-CUS05-001-BE-05 |
| QuestionNormaliser | ST-CUS05-006-BE-05 | ST-CUS05-001-BE-05 |
| UnansweredQuestionRecorder | ST-CUS05-006-BE-06 | ST-CUS05-001-BE-05 |
| AssistantAnswerLog | ST-CUS05-007-BE-04 | ST-CUS05-001-BE-05 |
| FallbackReviewQueue | ST-CUS05-008-BE-05 | ST-CUS05-001-BE-05 |
| AnswerAuditSample | ST-CUS05-009-BE-04 | ST-CUS05-001-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS05-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-001-BE-04 | supporting unit test | AssistantConfig: defaults, engine, clipKinds |
| 2 | ST-CUS05-001-BE-03 | supporting unit test | SettingsNotFoundException: toBody |
| 3 | ST-CUS05-001-BE-01 | TC-CUS05-001-J01, TC-CUS05-001-P01, TC-CUS05-001-J02, TC-CUS05-001-P02, TC-CUS05-001-J03, TC-CUS05-001-P03, TC-CUS05-001-J04, TC-CUS05-001-P04, TC-CUS05-001-S01, TC-CUS05-001-S02 | AssistantSettings: (interface) |
| 4 | ST-CUS05-001-BE-02 | TC-CUS05-001-S01 | AssistantSettingsProvider: read |
| 5 | ST-CUS05-001-BE-05 | supporting unit test | AssistantModule: providers |
| 6 | ST-CUS05-001-BE-06 | supporting unit test | AssistantIndex: exports |
| 7 | ST-CUS05-001-BE-07 | TC-CUS05-001-S01 | AssistantTenancyEntries: register |

## 5. The sub-tasks

### ST-CUS05-001-BE-01 AssistantSettings

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/interfaces/assistant-settings.interface.ts` (new). Test file: `backend/libs/assistant/src/interfaces/assistant-settings.interface.spec.ts`. |
| Classes and methods | AssistantSettings: (interface) |
| What to do | 1. LLD says: (interface)<br>2. Per the LLD slice 1: (interface)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS05-001-J01, TC-CUS05-001-J02, TC-CUS05-001-J03, TC-CUS05-001-J04, TC-CUS05-001-P01, TC-CUS05-001-P02, TC-CUS05-001-P03, TC-CUS05-001-P04, TC-CUS05-001-S01, TC-CUS05-001-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/interfaces/assistant-settings.interface.ts` |
| OWASP | A01, A09 · AC-SEC-CUS-05-X-02; AC-SEC-CUS-05-X-14 · A signed-in user of one tenant - when they change an id to another tenant's question record or answer : it is not returned; unanswered questions and the answer log are visible only inside the tenant.; An answer, a fallback review or a setting change (switch, limit, label) - when it happens : an entry with who, what, when and result is written to the audit log. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-001-J01, TC-CUS05-001-J02, TC-CUS05-001-J03, TC-CUS05-001-J04, TC-CUS05-001-P01, TC-CUS05-001-P02, TC-CUS05-001-P03, TC-CUS05-001-P04, TC-CUS05-001-S01, TC-CUS05-001-S02). The security test TC-CUS05-001-S01 of AC-SEC-CUS-05-X-02 passes, and `@owasp A01 AC-SEC-CUS-05-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-001-S02 of AC-SEC-CUS-05-X-14 passes, and `@owasp A09 AC-SEC-CUS-05-X-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-001-BE-02 AssistantSettingsProvider

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/services/assistant-settings-provider.service.ts` (new). Test file: `backend/libs/assistant/src/services/assistant-settings-provider.service.spec.ts`. |
| Classes and methods | AssistantSettingsProvider: read |
| What to do | `read`:<br>1. TenantContext.requireTenant (the tenant is the session's, never the request's; control: another tenant's values are never returned).<br>2. AssistantSettingsPort.read (EPIC-CUS-04, over TenantSettingsReader.assistant of EPIC-TEN-01) for the fallback switch, the label, the limits and the recorded acceptance.<br>3. Fill each empty value from AssistantConfig.defaults: voice conversation 300 seconds, spoken question 30 seconds, fallback label Agent response, assistant label AI assistant.<br>4. The fallback stays off until its acceptance with the guardrails is recorded for the tenant (FR-026.9).<br>5. Hinglish is not a setting: it is a speech-input mode under Hindi or English; the screen language stays English or Hindi. |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); AssistantSettingsPort.read (owner epic or framework; use the stand-in port until it exists); AssistantConfig.defaults (ST-CUS05-001-BE-04) |
| Test first | Cases TC-CUS05-001-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/services/assistant-settings-provider.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-001-BE-03 SettingsNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/settings-not-found.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/settings-not-found.exception.spec.ts`. |
| Classes and methods | SettingsNotFoundException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS05-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/errors/settings-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-001-BE-04 AssistantConfig

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/assistant.ts` (new). Test file: `backend/config/assistant.spec.ts`. |
| Classes and methods | AssistantConfig: defaults, engine, clipKinds |
| What to do | `defaults`:<br>1. Voice conversation 300 seconds, spoken question 30 seconds, fallback label 'Agent response', assistant label 'AI assistant' (slice 1 of the LLD).<br>2. Every empty tenant value is filled from here by AssistantSettingsProvider.read.<br>`engine`: Name which ConversationPort adapter is used: the chat gateway in service, the in-memory one in tests (read from the environment settings and checked at start-up).<br>`clipKinds`: List the sound file types accepted for a spoken question (the real type is read from the first bytes by FileChecker); the list is data, not a check in the adapter. |
| Depends on | AssistantSettingsProvider.read (ST-CUS05-001-BE-02); ConversationPort (ST-CUS05-005-BE-01); FileChecker (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS05-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/config/assistant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-001-BE-05 AssistantModule

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/module.ts` (extend). Test file: `backend/libs/assistant/src/module.spec.ts`. |
| Classes and methods | AssistantModule: providers |
| What to do | `providers`:<br>1. Add AssistantSettingsProvider, FallbackLimitPolicy, VoiceBudgetPolicy, FallbackReviewQueue, QuestionNormaliser, AssistantAnswerLog, UnansweredQuestionRecorder, AnswerAuditSample and the repositories.<br>2. Bind ConversationPort to ConversationFactory.pick and the ports of the tenant epics to their real classes (in-memory ones only in tests). |
| Depends on | AssistantSettingsProvider (ST-CUS05-001-BE-02); FallbackLimitPolicy (ST-CUS05-002-BE-01); VoiceBudgetPolicy (ST-CUS05-003-BE-03); FallbackReviewQueue (ST-CUS05-008-BE-05); QuestionNormaliser (ST-CUS05-006-BE-05); AssistantAnswerLog (ST-CUS05-007-BE-04); UnansweredQuestionRecorder (ST-CUS05-006-BE-06); AnswerAuditSample (ST-CUS05-009-BE-04); ConversationPort (ST-CUS05-005-BE-01); ConversationFactory.pick (ST-CUS05-005-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS05-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/module.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-001-BE-06 AssistantIndex

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/index.ts` (extend). Test file: `backend/libs/assistant/src/index.spec.ts`. |
| Classes and methods | AssistantIndex: exports |
| What to do | `exports`: Export the ports (ConversationPort, ChatPolicyPort), the services and the exceptions that other libraries use; export no repository. |
| Depends on | ConversationPort (ST-CUS05-005-BE-01); ChatPolicyPort (ST-CUS05-002-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS05-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/index.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-001-BE-07 AssistantTenancyEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/assistant.tenancy.ts` (new). Test file: `backend/tests/tenancy/assistant.tenancy.spec.ts`. |
| Classes and methods | AssistantTenancyEntries: register |
| What to do | `register`:<br>1. Add unanswered_question, answer_log, fallback_review and answer_audit to the TenancyProbe list.<br>2. As tenant B read and write rows made by tenant A: expect no row and no error text that names the other tenant (05-X-02). |
| Depends on | TenancyProbe (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) |
| Test first | Cases TC-CUS05-001-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/tests/tenancy/assistant.tenancy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-001-BE-01 | AC-US-CUS05-001-01, AC-US-CUS05-001-02, AC-US-CUS05-001-03, {blue}AC-US-CUS05-001-04, AC-US-CUS05-001-05, AC-US-CUS05-001-06 | TC-CUS05-001-J01, TC-CUS05-001-P01, TC-CUS05-001-J02, TC-CUS05-001-P02, TC-CUS05-001-J03, TC-CUS05-001-P03, TC-CUS05-001-J04, TC-CUS05-001-P04, TC-CUS05-001-S01, TC-CUS05-001-S02 | `backend/libs/assistant/src/interfaces/assistant-settings.interface.ts` | section 6, slice 1 |
| ST-CUS05-001-BE-02 | AC-US-CUS05-001-05 | TC-CUS05-001-S01 | `backend/libs/assistant/src/services/assistant-settings-provider.service.ts` | section 6, slice 1 |
| ST-CUS05-001-BE-03 | - | - | `backend/libs/assistant/src/errors/settings-not-found.exception.ts` | section 6, slice 1 |
| ST-CUS05-001-BE-04 | - | - | `backend/config/assistant.ts` | section 6, slice 1 |
| ST-CUS05-001-BE-05 | - | - | `backend/libs/assistant/src/module.ts` | section 6, slice 1 |
| ST-CUS05-001-BE-06 | - | - | `backend/libs/assistant/src/index.ts` | section 6, slice 1 |
| ST-CUS05-001-BE-07 | AC-US-CUS05-001-05 | TC-CUS05-001-S01 | `backend/tests/tenancy/assistant.tenancy.ts` | section 6, slice 1 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| P-2 | Where the tenant's assistant settings class lives (hint libs/settings) | {blue}AssistantSettingsProvider in libs/assistant over AssistantSettingsPort (EPIC-CUS-04) and TenantSettingsReader (EPIC-TEN-01), rule T4; the save is AssistantSettingsService of EPIC-TEN-01{/blue} | open |
| TBD-CUS05-01/TBD-CUS05-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
