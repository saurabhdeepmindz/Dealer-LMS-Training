# Source pack - EPIC-CUS-05 Assistant engine: speech, languages, answer safety rules and fallback (interface epic)

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-025 Speech and Language Support (module M004)
Overview: Note: Release - MVP.
Overview: Speech in (speech-to-text) and speech out (text-to-speech) for English, Hindi and Hinglish. Speech services are paid for by the tenant and chosen per tenant.
Plain words: [{"lead": "", "explanation": "Many riders speak Hindi or a mix of Hindi and English. This feature lets people talk to the assistant and hear it answer, in their own way of speaking. It turns the spoken question into text and the answer back into speech. The speech services are paid for by the customer, and a manufacturer that wants better voices can be given a better one without a change to the programme.", "example": "Ravi speaks to the kiosk in a mix of Hindi and English. The words appear on screen, the answer is spoken back in a clear voice, and the same words appear as subtitles so a noisy
- FR-025.1 | black | The platform shall provide speech-to-text and text-to-speech for English, Hindi and Hinglish in Phase 1.
- FR-025.2 | black | Speech services shall be paid for by the tenant, with its keys, and mapped per tenant (FR-005); more languages shall be addable later.
- FR-025.3 | black | No voice recording shall be stored after the question has been processed.
- FR-025.4 | blue | When speech is not available the customer shall be able to use text without losing progress.
- FR-025.5 | black | The length of one voice conversation shall be 5 minutes by default and a tenant setting (FR-054.10).

### FR-026 Answer Safety Rules, Language-model Fallback and Unanswered Questions (module M004)
Overview: Note: Release - MVP.
Overview: Rules that keep the assistant safe, the language-model fallback with its guardrails, and a record of the questions it could not answer from the approved answers so that the tenant can add answers.
Plain words: [{"lead": "", "explanation": "A safety assistant that guesses is dangerous. The rules are: use an approved answer when there is one; if there is none and the manufacturer has switched the fallback on, answer only from the manufacturer's approved content and only about road safety and the vehicle; say plainly when it cannot help; never recommend anything unsafe; never push a sale. Fallback answers are marked \"Agent response\", logged with the question and flagged for the safety team. Every question without an approved answer is saved, without the customer's name, so the safety team can add a g
- FR-026.1 | black | The assistant shall use the approved answer when there is one; when there is none and the tenant has switched the fallback on, a language model may answer, and it shall never guess or invent safety advice.
- FR-026.2 | black | Every question without an approved answer shall be recorded, with the dealer and date but without personal details, and shown to the content owner (FR-046) and, later, the dealer console (FR-040).
- FR-026.3 | black | An answer audit before launch shall check that at least 98 percent of sampled answers, including fallback answers, are correct and none is unsafe.
- FR-026.4 | black | Each answer given shall be logged with the question, the version of the approved answer or the model used, for audit.
- FR-026.5 | black | The language model shall answer only about road safety and the vehicle, use only the tenant's approved content as its source and not its general knowledge, and decline everything else.
- FR-026.6 | black | A fallback answer shall carry a label, "Agent response" by default, that the tenant can change; the assistant itself stays labelled "AI assistant" by default.
- FR-026.7 | black | The tenant shall be able to switch the fallback on or off, and a usage limit per tenant shall apply (FR-006); when it is off or the limit is reached the assistant shall answer only from approved answers.
- FR-026.8 | black | Fallback answers shall be flagged for the safety team to review, and a reviewed answer can be marked unsafe or made an approved answer.
- FR-026.9 | black | Hero's deck says the assistant never guesses; Hero has to accept the fallback with these guardrails (OI-009, Q-024).
Table: Screen Field Reference - Unanswered Questions
Field | Control Type | Description
Question text | Text | As asked, without personal details.
Count | Number | How often asked.
Dealer and date | Text | Where and when.
Action | Button | Create approved answer.

## Screens (wireframe notes; high-fidelity pages exist for every state)

## Customer and public API operations (docs/openapi/CONTRACT-REGISTER.md; cite the ID)

| API-ASM-01 | getAssessmentSummary | Assessment | GET | /api/customer/v1/assessment/summary | draft |  |  |
| API-ASM-02 | startAttempt | Assessment | POST | /api/customer/v1/assessment/attempts | draft |  |  |
| API-ASM-03 | getAttempt | Assessment | GET | /api/customer/v1/assessment/attempts/{attemptId} | draft |  |  |
| API-ASM-04 | saveAnswer | Assessment | PUT | /api/customer/v1/assessment/attempts/{attemptId}/answers/{questionId} | draft |  |  |
| API-ASM-05 | submitAttempt | Assessment | POST | /api/customer/v1/assessment/attempts/{attemptId}/submit | detailed |  |  |
| API-ASM-06 | getAttemptResult | Assessment | GET | /api/customer/v1/assessment/attempts/{attemptId}/result | draft |  |  |
| API-AST-01 | startAssistantWindow | Assistant | POST | /api/customer/v1/assistant/window | draft |  |  |
| API-AST-02 | listSuggestedQuestions | Assistant | GET | /api/customer/v1/assistant/questions | draft |  |  |
| API-AST-03 | askByText | Assistant | POST | /api/customer/v1/assistant/ask/text | detailed |  |  |
| API-AST-04 | askBySpeech | Assistant | POST | /api/customer/v1/assistant/ask/speech | draft |  |  |
| API-AST-05 | getAnswerVideo | Assistant | GET | /api/customer/v1/assistant/answers/{answerId}/video | draft |  |  |
| API-AST-06 | getAssistantMessages | Assistant | GET | /api/customer/v1/assistant/messages | draft |  |  |
| API-AUTH-01 | registerCustomer | Identity | POST | /api/customer/v1/auth/register | detailed |  |  |
| API-AUTH-02 | requestCode | Identity | POST | /api/customer/v1/auth/code/request | detailed |  |  |
| API-AUTH-03 | verifyCode | Identity | POST | /api/customer/v1/auth/code/verify | detailed |  |  |
| API-AUTH-04 | refreshToken | Identity | POST | /api/customer/v1/auth/token/refresh | draft |  |  |
| API-AUTH-05 | endSession | Identity | POST | /api/customer/v1/auth/session/end | draft |  |  |
| API-AUTH-06 | getSession | Identity | GET | /api/customer/v1/auth/session | draft |  |  |
| API-AUTH-07 | withdrawConsent | Identity | POST | /api/customer/v1/auth/consent/withdraw | draft |  |  |
| API-AUTH-08 | getConsentNotice | Identity | GET | /api/customer/v1/auth/consent-notice | draft |  |  |
| API-AUTH-09 | getEntry | Identity | GET | /api/customer/v1/auth/entry | draft |  |  |
| API-AUTH-10 | setLanguage | Identity | PATCH | /api/customer/v1/auth/profile/language | draft |  |  |
| API-CRT-01 | getMyCertificate | Certificate | GET | /api/customer/v1/certificates/current | draft |  |  |
| API-CRT-02 | getCertificatePdf | Certificate | GET | /api/customer/v1/certificates/{certificateId}/pdf | draft |  |  |
| API-CRT-03 | shareCertificate | Certificate | POST | /api/customer/v1/certificates/{certificateId}/share | draft |  |  |
| API-PRG-01 | getProgramme | Programme | GET | /api/customer/v1/programme | draft |  |  |
| API-PRG-02 | getProgress | Programme | GET | /api/customer/v1/programme/progress | draft |  |  |
| API-PRG-03 | getLesson | Programme | GET | /api/customer/v1/programme/lessons/{lessonId} | draft |  |  |
| API-PRG-04 | saveLessonProgress | Programme | PUT | /api/customer/v1/programme/lessons/{lessonId}/progress | draft |  |  |
| API-PRG-05 | listVehicleModels | Programme | GET | /api/customer/v1/programme/vehicle-models | draft |  |  |
| API-PRG-06 | getStageCompletion | Programme | GET | /api/customer/v1/programme/stages/{stageId}/completion | draft |  |  |
| API-HLT-01 | getLiveness | Health | GET | /health/live | draft |  |  |
| API-HLT-02 | getReadiness | Health | GET | /health/ready | draft |  |  |
| API-PUB-01 | checkCertificate | Public check | GET | /api/public/v1/certificates/{serial} | detailed |  |  |