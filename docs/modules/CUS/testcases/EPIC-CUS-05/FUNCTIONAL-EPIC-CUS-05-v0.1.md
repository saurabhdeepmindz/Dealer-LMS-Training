# Functional detail - EPIC-CUS-05 (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the client to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every functional test case of the epic, the detail a tester needs before the test is written: the layer, the Given / When / Then in plain words taken from the story, the expected status code or screen state, the audit record, the test-data set and the sub-task card that carries the test. The case ids are exactly the ids of the trace file of the epic. It is generated from `stories.json`, the trace csv, the SUBTASKS documents, the high-fidelity pages and the test-data index; do not edit it by hand.

| Item | Value |
|---|---|
| Epic | EPIC-CUS-05 Assistant engine: speech, languages, answer safety rules and fallback (interface epic) |
| Stories | 9 |
| Letters | J unit, P pytest API, E Playwright, N alternative flow or error, V field rule, C contract, K keyboard (new) |
| Not repeated here | S security cases and W workflow cases of the trace (own documents) |
| Layers | BE story: J Jest, P pytest. FE story: J Vitest, E Playwright. INT story: P pytest, E Playwright. N and V: pytest (BE, INT) or Vitest (FE). C: pytest if the story owns the contract, else Playwright |

| Kind | Cases |
|---|---|
| J | 14 |
| P | 19 |
| E | 5 |
| N | 31 |
| V | 13 |
| C | 0 |
| Total of the trace kinds above | 82 |
| K (new keyboard cases, 0 dialogs x 4 rules) | 0 |

## 2. US-CUS05-001 Platform gives the chat the tenant's assistant settings and wording

Type BE | actor Tenant administrator | screens - | test pack card ST-CUS05-001-BE-01 (test pack) | data sets (story level) D3, D9, D2, D4, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-001-J01 | Jest unit | a tenant's language list | a language is added later | the assistant offers it for that tenant after its wording and speech mapping are set, with no change for other tenants | response as in the Then column (shape per the contract case) | as the story says: Every change of the switch, the limit or the label writes an audit entry. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-P01 | pytest API | a tenant's language list | a language is added later | the assistant offers it for that tenant after its wording and speech mapping are set, with no change for other tenants | response as in the Then column (shape per the contract case) | as the story says: Every change of the switch, the limit or the label writes an audit entry. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-J02 | Jest unit | the tenant's voice conversation length (5 minutes by default) | the customer has used the microphone for that time | the platform stops accepting speech and typing still works; the length is a tenant setting | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-P02 | pytest API | the tenant's voice conversation length (5 minutes by default) | the customer has used the microphone for that time | the platform stops accepting speech and typing still works; the length is a tenant setting | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-J03 | Jest unit | a fallback answer is shown | the customer reads it | it carries the tenant's label (Agent response by default, tenant can change it) and the assistant itself stays labelled AI assistant by default | response as in the Then column (shape per the contract case) | as the story says: Every change of the switch, the limit or the label writes an audit entry. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-P03 | pytest API | a fallback answer is shown | the customer reads it | it carries the tenant's label (Agent response by default, tenant can change it) and the assistant itself stays labelled AI assistant by default | response as in the Then column (shape per the contract case) | as the story says: Every change of the switch, the limit or the label writes an audit entry. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-J04 | Jest unit | the first tenant has not recorded that it accepts the fallback with its guardrails (OI-009, Q-024) | the tenant is set up | the fallback stays off for that tenant | response as in the Then column (shape per the contract case) | yes: Every change of the switch, the limit or the label writes an audit entry. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-P04 | pytest API | the first tenant has not recorded that it accepts the fallback with its guardrails (OI-009, Q-024) | the tenant is set up | the fallback stays off for that tenant | response as in the Then column (shape per the contract case) | yes: Every change of the switch, the limit or the label writes an audit entry. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-001-N01 | pytest API | the normal flow of the story has started (The chat component asks the platform for the settings of the tenant of the signed-in customer, or the tenant administrator changes a setting.) | No settings are found for the tenant: the fallback is treated as off and the assistant answers from approved answers only. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | SettingsNotFoundException - No settings row for the tenant -> Fallback treated as off; assistant answers from approved answers only | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-N02 | pytest API | the normal flow of the story has started (The chat component asks the platform for the settings of the tenant of the signed-in customer, or the tenant administrator changes a setting.) | A setting value is out of range (for example a negative voice length): the change is refused with the standard error and the old value stays. | the result written in the flow; nothing outside it changes | 422 | SettingInvalidException - A value is out of range -> 422 standard error, old value kept | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-N03 | pytest API | the normal flow of the story has started (The chat component asks the platform for the settings of the tenant of the signed-in customer, or the tenant administrator changes a setting.) | The label is empty: the default Agent response is used. (suggested) | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-001-V01 | pytest API | fallback limit | whole number, 0 or more | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 0 characters (below the minimum): refused<br>0 characters (the minimum): accepted<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (letters in a numeric field): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-V02 | pytest API | voice length (seconds) | whole number from 30 to 1800 (suggested range) (suggested) | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 29 characters (below the limit): refused<br>30 characters (lower limit): accepted<br>1800 characters (upper limit): accepted<br>1801 characters (limit + 1): refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (letters in a numeric field): refused<br>too long (18000 characters, ten times the limit): refused, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |
| TC-CUS05-001-V03 | pytest API | label | plain text, up to 40 characters (suggested) (suggested) | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 40 characters (the limit): accepted<br>41 characters (limit + 1): refused<br>empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (400 characters, ten times the limit): refused, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-001-BE-01 (test pack) |

## 3. US-CUS05-002 Platform decides whether the fallback answer may be used and counts its use per tenant

Type BE | actor Tenant administrator | screens - | test pack card ST-CUS05-002-BE-01 (test pack) | data sets (story level) D3, D7, D2, D1, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-002-J01 | Jest unit | the tenant has switched the fallback off | no approved answer fits | no question goes to the language model and the customer is answered only from approved answers | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |
| TC-CUS05-002-P01 | pytest API | the tenant has switched the fallback off | no approved answer fits | no question goes to the language model and the customer is answered only from approved answers | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |
| TC-CUS05-002-J02 | Jest unit | the tenant's fallback usage limit (FR-006) is reached | the next question has no approved answer | no question goes to the language model; the usage count is per tenant and not shared with other tenants | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |
| TC-CUS05-002-P02 | pytest API | the tenant's fallback usage limit (FR-006) is reached | the next question has no approved answer | no question goes to the language model; the usage count is per tenant and not shared with other tenants | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-002-N01 | pytest API | the normal flow of the story has started (A question has no approved answer and the chat component asks whether the fallback may be used.) | The settings or the count cannot be read (an error): the answer is not allowed, the tenant's refusal message is shown and no unchecked answer is given. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | FallbackNotAllowedException - Switch off, limit reached or lookup failed -> The chat is told not allowed; approved answers only, or the tenant's refusal message | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |
| TC-CUS05-002-N02 | pytest API | the normal flow of the story has started (A question has no approved answer and the chat component asks whether the fallback may be used.) | Two questions arrive at the same moment at the last unit of the limit: only one is allowed. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | FallbackNotAllowedException - Switch off, limit reached or lookup failed -> The chat is told not allowed; approved answers only, or the tenant's refusal message | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |
| TC-CUS05-002-N03 | pytest API | the normal flow of the story has started (A question has no approved answer and the chat component asks whether the fallback may be used.) | The limit is reached during a session: the next question is answered only from approved answers and the session carries on. (suggested) | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | FallbackNotAllowedException - Switch off, limit reached or lookup failed -> The chat is told not allowed; approved answers only, or the tenant's refusal message | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-002-V01 | pytest API | tenant | from the session only | refuse the call | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | ST-CUS05-002-BE-01 (test pack) |

## 4. US-CUS05-003 Platform turns a customer's speech into text and discards the clip

Type BE | actor Customer | screens - | test pack card ST-CUS05-003-BE-01 (test pack) | data sets (story level) D6, D9, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-003-J01 | Jest unit | the platform receives a speech clip in English, Hindi or Hinglish | it is processed (API-AST-04 (US-CUS04-004)) | the platform returns the text and the answer is given back as text and speech in the customer's language (Hinglish handling: open point P-2) | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-P01 | pytest API | the platform receives a speech clip in English, Hindi or Hinglish | it is processed (API-AST-04 (US-CUS04-004)) | the platform returns the text and the answer is given back as text and speech in the customer's language (Hinglish handling: open point P-2) | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-J02 | Jest unit | a speech clip has been turned into text or the call has failed | processing ends | no voice recording is stored anywhere | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-P02 | pytest API | a speech clip has been turned into text or the call has failed | processing ends | no voice recording is stored anywhere | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-J03 | Jest unit | speech is not available (no keys, service down, or no microphone) | the customer opens the assistant | text input works and the customer loses no progress | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-P03 | pytest API | speech is not available (no keys, service down, or no microphone) | the customer opens the assistant | text input works and the customer loses no progress | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-J04 | Jest unit | the tenant's voice conversation length (5 minutes by default) | the customer has used the microphone for that time | the platform stops accepting speech and typing still works; the length is a tenant setting | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-P04 | pytest API | the tenant's voice conversation length (5 minutes by default) | the customer has used the microphone for that time | the platform stops accepting speech and typing still works; the length is a tenant setting | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-003-N01 | pytest API | the normal flow of the story has started (The customer sends a speech clip as a question (API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend story).) | The clip is empty or longer than the limit: nothing is sent as a question and the standard error is returned. | the result written in the flow; nothing outside it changes | 422, 413 | ClipRefusedException - Wrong type, empty, too long or too large -> 422 or 413 standard error, clip removed | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D7 Limits and sign-in states | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-N02 | pytest API | the normal flow of the story has started (The customer sends a speech clip as a question (API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend story).) | The clip is of the wrong type or too large: it is refused with the standard error and nothing is kept. | the result written in the flow; nothing outside it changes | 422, 413 | ClipRefusedException - Wrong type, empty, too long or too large -> 422 or 413 standard error, clip removed | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-N03 | pytest API | the normal flow of the story has started (The customer sends a speech clip as a question (API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend story).) | The speech service is slow or fails: the call times out and the customer is offered typing. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | SpeechUnavailableException - No keys, service down or time-out -> State speech-not-available; typing offered | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-N04 | pytest API | the normal flow of the story has started (The customer sends a speech clip as a question (API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend story).) | A Hinglish clip: it is sent to the speech service as Hindi or English according to the tenant's mapping; the answer language follows the screen language (open point P-2). (suggested) | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | SpeechUnavailableException - No keys, service down or time-out -> State speech-not-available; typing offered | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-003-V01 | pytest API | clip type | audio types the speech service accepts (suggested: the types the window records) (suggested) | 422 VALIDATION_FAILED, nothing kept | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-V02 | pytest API | clip length | not longer than the tenant's spoken question length (30 s default) | 422 VALIDATION_FAILED, nothing kept | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-003-BE-01 (test pack) |
| TC-CUS05-003-V03 | pytest API | clip size | within the size limit of the route (suggested limit to be set with the speech provider) (suggested) | 413 standard error, nothing kept | 413 | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D7 Limits and sign-in states | ST-CUS05-003-BE-01 (test pack) |

## 5. US-CUS05-004 Tenant's own speech service delivers speech to text and text to speech

Type INT | actor Tenant administrator | screens - | test pack card ST-CUS05-004-BE-01 (test pack) | data sets (story level) D3, D9, D2, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-004-P01 | pytest API | the tenant has its own speech keys | speech is used | the platform uses that tenant's keys and its own speech mapping, and another tenant's keys are never used | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-004-BE-01 (test pack) |
| TC-CUS05-004-E01 | Playwright | the tenant has its own speech keys | speech is used | the platform uses that tenant's keys and its own speech mapping, and another tenant's keys are never used | screen state: as in the Then column | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-004-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-004-N01 | pytest API | the normal flow of the story has started (A speech clip or an answer text has to be converted (stories 003 and 005).) | The tenant has no speech keys: the adapter answers speech-not-available and no call is made. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | SpeechNotConfiguredException - No keys for the tenant -> Speech-not-available state, typing works | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-004-BE-01 (test pack) |
| TC-CUS05-004-N02 | pytest API | the normal flow of the story has started (A speech clip or an answer text has to be converted (stories 003 and 005).) | The tenant switches to another speech service: calls go through it with no change to any screen. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | SpeechNotConfiguredException - No keys for the tenant -> Speech-not-available state, typing works | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-004-BE-01 (test pack) |
| TC-CUS05-004-N03 | pytest API | the normal flow of the story has started (A speech clip or an answer text has to be converted (stories 003 and 005).) | The service is slow: the call times out and the customer is offered typing. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | SpeechProviderFailedException - Provider error or time-out -> Retry, then breaker; typing offered | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-004-BE-01 (test pack) |
| TC-CUS05-004-N04 | pytest API | the normal flow of the story has started (A speech clip or an answer text has to be converted (stories 003 and 005).) | A language is added for a tenant: only that tenant's mapping changes. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-004-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-004-V01 | pytest API | tenant keys | present for the tenant | answer speech-not-available, no call made | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-CUS05-004-BE-01 (test pack) |

## 6. US-CUS05-005 Platform hands the question to the chat component and takes back the answer

Type INT | actor Customer | screens - | test pack card ST-CUS05-005-BE-01 (test pack) | data sets (story level) D6, D9, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-005-P01 | pytest API | an approved answer exists for the question | the chat component answers | it returns the approved answer and its video id and never a model answer | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-E01 | Playwright | an approved answer exists for the question | the chat component answers | it returns the approved answer and its video id and never a model answer | screen state: answered (approved | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-P02 | pytest API | no approved answer exists and the tenant has switched the fallback on | the chat component answers | a language model may answer; it never guesses or invents safety advice, and when it cannot answer it says plainly that it cannot help | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-E02 | Playwright | no approved answer exists and the tenant has switched the fallback on | the chat component answers | a language model may answer; it never guesses or invents safety advice, and when it cannot answer it says plainly that it cannot help | screen state: answered (approved | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-P03 | pytest API | the chat component answers by language model | the question is outside road safety and the vehicle | the chat component returns a refusal and the platform shows the tenant's polite message; the model's answer uses only the tenant's approved content as its source, not its general knowledge | response as in the Then column (shape per the contract case) | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-E03 | Playwright | the chat component answers by language model | the question is outside road safety and the vehicle | the chat component returns a refusal and the platform shows the tenant's polite message; the model's answer uses only the tenant's approved content as its source, not its general knowledge | screen state: answered (approved | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-005-N01 | pytest API | the normal flow of the story has started (A typed question or the text of a spoken question reaches the platform (API-AST-03 (US-CUS04-003) or API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend stories).) | The chat component is slow or fails: the call times out, a breaker holds further calls and the customer sees the tenant's refusal message, never an unchecked answer. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | ChatUnavailableException - Time-out, breaker open or unreadable answer -> The tenant's refusal message; nothing unchecked is shown | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-N02 | pytest API | the normal flow of the story has started (A typed question or the text of a spoken question reaches the platform (API-AST-03 (US-CUS04-003) or API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend stories).) | The chat returns something the platform cannot read: it is treated as an error, not shown. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-N03 | pytest API | the normal flow of the story has started (A typed question or the text of a spoken question reaches the platform (API-AST-03 (US-CUS04-003) or API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend stories).) | The caller has no signed-in session: the operation is refused with the standard error and a security-log entry. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-N04 | pytest API | the normal flow of the story has started (A typed question or the text of a spoken question reaches the platform (API-AST-03 (US-CUS04-003) or API-AST-04 (US-CUS04-004), owned by the EPIC-CUS-04 Backend stories).) | Two sends of the same question with the same Idempotency-Key: one answer log entry and one count increase. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-005-V01 | pytest API | question text | plain text, up to 300 characters (as API-AST-03 (US-CUS04-003)) | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 3 characters (below the limit): refused<br>4 characters (lower limit): accepted<br>3 characters (upper limit): accepted<br>4 characters (limit + 1): refused<br>empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (30 characters, ten times the limit): refused, nothing saved | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |
| TC-CUS05-005-V02 | pytest API | language | en or hi | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 'en': accepted<br>'hi': accepted<br>any other value: refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-CUS05-005-BE-01 (test pack) |

## 7. US-CUS05-006 Platform records a question with no approved answer, without personal details

Type BE | actor Content owner | screens - | test pack card ST-CUS05-006-BE-01 (test pack) | data sets (story level) D3, D9, D4, D5

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-006-J01 | Jest unit | a question has no approved answer | the answer is given (or refused) | the platform stores one record with the question text, the dealer and the date and no personal details, and the content owner sees it with its count and the action Create approved answer (FR-046); the dealer console follows later (FR-040) | response as in the Then column (shape per the contract case) | as the story says: audit_log — write — record made or counted | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |
| TC-CUS05-006-P01 | pytest API | a question has no approved answer | the answer is given (or refused) | the platform stores one record with the question text, the dealer and the date and no personal details, and the content owner sees it with its count and the action Create approved answer (FR-046); the dealer console follows later (FR-040) | response as in the Then column (shape per the contract case) | as the story says: audit_log — write — record made or counted | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |
| TC-CUS05-006-J02 | Jest unit | the same question text is asked again | the record is stored | the count of that record increases and no second record is made. (How questions are grouped: open point P-5.) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |
| TC-CUS05-006-P02 | pytest API | the same question text is asked again | the record is stored | the count of that record increases and no second record is made. (How questions are grouped: open point P-5.) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-006-N01 | pytest API | the normal flow of the story has started (The chat component returns that no approved answer fitted, or a refusal.) | The question holds a name or a mobile number: the stored record has none. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |
| TC-CUS05-006-N02 | pytest API | the normal flow of the story has started (The chat component returns that no approved answer fitted, or a refusal.) | The same question is asked many times: the one record counts it; no second record. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |
| TC-CUS05-006-N03 | pytest API | the normal flow of the story has started (The chat component returns that no approved answer fitted, or a refusal.) | The question text carries markup or hostile strings: it is stored as plain text and nothing runs when it is shown. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | MaskingFailedException - Masking could not run -> Nothing stored; the failure is logged without the text | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |
| TC-CUS05-006-N04 | pytest API | the normal flow of the story has started (The chat component returns that no approved answer fitted, or a refusal.) | The caller has no session: the read is refused and a security-log entry is written. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-006-V01 | pytest API | question text | plain text, up to 300 characters | 422 VALIDATION_FAILED, nothing stored | 422 VALIDATION_FAILED | 300 characters (the limit): accepted<br>301 characters (limit + 1): refused<br>empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (3000 characters, ten times the limit): refused, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | ST-CUS05-006-BE-01 (test pack) |

## 8. US-CUS05-007 Platform logs every answer with its source for audit

Type BE | actor Safety reviewer | screens - | test pack card ST-CUS05-007-BE-01 (test pack) | data sets (story level) D3, D9, D1, D4, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-007-J01 | Jest unit | any answer is given | it is shown | the answer log holds the question, the version of the approved answer or the model used, and the time | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-CUS05-007-BE-01 (test pack) |
| TC-CUS05-007-P01 | pytest API | any answer is given | it is shown | the answer log holds the question, the version of the approved answer or the model used, and the time | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-CUS05-007-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-007-N01 | pytest API | the normal flow of the story has started (An answer is given to a customer.) | The log cannot be written: the failure is raised for the operators; the customer still gets the answer (suggested) and the gap is logged. (suggested) | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | AnswerLogWriteException - The entry cannot be written -> Raised for the operators; the answer is still given | yes: The safety reviewer reads the entries of the tenant for the answer audit (story 009) and the review queue (story 008). | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-CUS05-007-BE-01 (test pack) |
| TC-CUS05-007-N02 | pytest API | the normal flow of the story has started (An answer is given to a customer.) | The question holds personal details: they are masked in the entry. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-CUS05-007-BE-01 (test pack) |
| TC-CUS05-007-N03 | pytest API | the normal flow of the story has started (An answer is given to a customer.) | A repeat of the same question and key: one entry only. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-CUS05-007-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-007-V01 | pytest API | answer kind | approved, fallback or refusal | entry refused, failure logged | refusal as the outcome says | 'fallback': accepted<br>'refusal': accepted<br>any other value: refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-CUS05-007-BE-01 (test pack) |

## 9. US-CUS05-008 Safety team reviews fallback answers and marks them unsafe or approves them

Type BE | actor Safety reviewer | screens - | test pack card ST-CUS05-008-BE-01 (test pack) | data sets (story level) D3, D4, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-008-J01 | Jest unit | a fallback answer has been shown | the safety team looks | it is flagged for review with its question; a reviewed answer can be marked unsafe or made an approved answer (admin screens: phase 2) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | ST-CUS05-008-BE-01 (test pack) |
| TC-CUS05-008-P01 | pytest API | a fallback answer has been shown | the safety team looks | it is flagged for review with its question; a reviewed answer can be marked unsafe or made an approved answer (admin screens: phase 2) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | ST-CUS05-008-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-008-N01 | pytest API | the normal flow of the story has started (A fallback answer has been shown to a customer, or the reviewer acts on a flagged answer.) | A person without the role tries to mark an answer: it is refused and logged. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | yes: Every review writes an audit entry. | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | ST-CUS05-008-BE-01 (test pack) |
| TC-CUS05-008-N02 | pytest API | the normal flow of the story has started (A fallback answer has been shown to a customer, or the reviewer acts on a flagged answer.) | A person who is not the named reviewer tries to act on it: it is refused and logged. | the result written in the flow; nothing outside it changes | 403 | ReviewForbiddenException - Wrong role or not the named reviewer -> 403 standard error and a security-log entry | yes: Every review writes an audit entry. | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | ST-CUS05-008-BE-01 (test pack) |
| TC-CUS05-008-N03 | pytest API | the normal flow of the story has started (A fallback answer has been shown to a customer, or the reviewer acts on a flagged answer.) | The answer was already reviewed: a second decision with another key is refused with the conflict error. | the result written in the flow; nothing outside it changes | 409 | ReviewClosedException - Already reviewed -> 409 standard error | none stated for this case | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | ST-CUS05-008-BE-01 (test pack) |
| TC-CUS05-008-N04 | pytest API | the normal flow of the story has started (A fallback answer has been shown to a customer, or the reviewer acts on a flagged answer.) | A question that has no named reviewer yet: it waits in the queue as unassigned. (suggested) | the result written in the flow; nothing outside it changes | 403 | ReviewForbiddenException - Wrong role or not the named reviewer -> 403 standard error and a security-log entry | none stated for this case | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | ST-CUS05-008-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-008-V01 | pytest API | decision | unsafe or approved-answer | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 'unsafe': accepted<br>'approved-answer': accepted<br>any other value: refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | ST-CUS05-008-BE-01 (test pack) |

## 10. US-CUS05-009 Content owner and safety team audit the answers before launch

Type INT | actor Content owner | screens - | test pack card ST-CUS05-009-BE-01 (test pack) | data sets (story level) D3, D2, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-CUS05-009-P01 | pytest API | the answer audit before launch | answers are sampled, including fallback answers | at least 98 percent are correct and none is unsafe; the sample and the result are kept | response as in the Then column (shape per the contract case) | yes: The audit is run again when the content or the fallback changes materially. | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-CUS05-009-BE-01 (test pack) |
| TC-CUS05-009-E01 | Playwright | the answer audit before launch | answers are sampled, including fallback answers | at least 98 percent are correct and none is unsafe; the sample and the result are kept | screen state: as in the Then column | yes: The audit is run again when the content or the fallback changes materially. | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-CUS05-009-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-CUS05-009-N01 | pytest API | the normal flow of the story has started (The tenant prepares to go live.) | Not enough answers exist in the log yet: the audit uses test questions through the stand-in chat. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | yes: The audit is run again when the content or the fallback changes materially. | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-CUS05-009-BE-01 (test pack) |
| TC-CUS05-009-N02 | pytest API | the normal flow of the story has started (The tenant prepares to go live.) | A sampled answer holds personal details: it is masked before the sheet is made. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-CUS05-009-BE-01 (test pack) |

