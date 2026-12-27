# Source pack - EPIC-CUS-04 Avatar assistant: card and conversation window (interface epic)

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-023 Avatar Presentation (module M004)
Overview: Note: Release - MVP.
Overview: Suraksha Mitra (the name is the first tenant's; each tenant names its own) is the friendly character that greets the customer, explains and guides. The character and voice can differ from tenant to tenant.
Plain words: [{"lead": "", "explanation": "A friendly face makes a safety programme easier to start. This feature is the character on the screen: it greets people who walk up, introduces itself, explains what each module does and speaks the customer's language. It always says it is an AI assistant, and shows subtitles. The look and voice are not fixed to one design, so each manufacturer can have its own or a simpler one.", "example": "When Anil walks up to the kiosk, the character smiles and says in Hindi that it is Hero's safety friend, an AI assistant, and asks him to sign in. Subtitles run along the bot
- FR-023.1 | black | The avatar shall greet people at the kiosk, be labelled as an AI assistant (the label and the assistant's name are tenant settings) and guide the customer through the modules, with subtitles always on.
- FR-023.2 | black | The look and voice of the avatar shall be set per tenant, from the platform's catalogue (FR-005); Phase 1 uses an illustrated character.
- FR-023.3 | black | The avatar shall be a swappable part: a change of avatar shall not change the content, scores or records.
- FR-023.4 | blue | On phones the avatar shall appear as a smaller guide with the same behaviour.
- FR-023.5 | black | The name and picture of the assistant and the "AI assistant" label shall be tenant settings (FR-004).
- FR-023.6 | blue | The avatar shall be shown in the conversation window (FR-054), where it answers in videos recorded beforehand (FR-055) and says what is happening while it waits (FR-056).
Table: Screen Field Reference - Avatar and Welcome
Field | Control Type | Description
Avatar | Animated figure | Speaks and guides.
Subtitles | Text strip | Always on.
Language switch | Buttons | English, Hindi.
Sign-in prompt | Button | Starts sign-in.

### FR-024 Ask Me Anything (module M004)
Overview: Note: Release - MVP.
Overview: The customer asks a road-safety question by voice or text. Standard questions get the tenant's approved answer; other road-safety questions go to a language model that answers only from the tenant's approved content and labels the answer.
Plain words: [{"lead": "", "explanation": "Customers have questions the lessons do not cover: how to carry luggage, what a warning light means, how to ride in rain. They can ask in their own words, by speaking or typing. The assistant first looks for an approved answer written by the manufacturer's safety team. If there is none that fits, and the manufacturer has allowed it, a language model writes an answer using only the manufacturer's approved content and the answer is marked as an agent response. Anything outside road safety and the vehicle is politely declined.", "example": "Sunita asks in Hindi how t
- FR-024.1 | black | The customer shall be able to ask by voice or by text, in English, Hindi or Hinglish.
- FR-024.2 | black | The assistant shall first look for an approved answer; when none fits and the tenant has switched the fallback on, a language model shall answer using only the tenant's approved content (FR-026); otherwise it shall say it cannot help with that.
- FR-024.3 | black | Every question without an approved answer shall be recorded as unanswered (FR-026), whether or not the fallback answered it.
- FR-024.4 | black | Price and finance questions shall be referred to a salesperson, and safety shall never be tied to a sale.
- FR-024.5 | black | The assistant panel shall have a text box, a microphone, a sound switch and a close button; the conversation shall be cleared when the session ends.
- FR-024.6 | blue | The avatar conversation window (FR-054) is the place where the customer asks; the suggested questions, the transcript, the answer videos and the waiting messages are described in FR-054 to FR-056.
Table: Screen Field Reference - Ask Me Anything
Field | Control Type | Description
Microphone | Button | Speak the question.
Text box | Text | Type the question.
Answer | Text and voice | The approved answer, or an answer marked "Agent response".
Sound switch | Toggle | Voice on or off; subtitles stay on.

### FR-054 Avatar Conversation Window (module M004)
Overview: Note: Release - MVP. The window and the answer videos recorded by Deepmindz and Hero; the content screens that manage the videos follow after 10 January.
Overview: When the customer taps the assistant icon, a conversation window opens with the avatar, a welcome message, a row of suggested questions, a microphone and a text box. The customer taps a suggested question or asks by voice or text, and the avatar answers. The whole conversation is kept in a transcript beside the avatar until the customer starts a new chat or the session ends.
Overview: Note: Added in version 0.5 on Sat, 26 Dec 2026 from the Suraksha Mitra Feature Flow Document and the product owner's description. The avatar speaks through videos recorded beforehand (FR-055) and never stays silent while it waits (FR-056).
Plain words: [{"lead": "", "explanation": "Think of a helpful guide standing at a service counter. You walk up, the guide smiles and says hello, and a few common questions are written on a card in front of you. You can point at one, or just ask your own question out loud. This feature is that counter: a window that opens when the customer taps the assistant icon, shows the guide, offers the common questions, listens through the microphone and keeps a written copy of the conversation so the customer can read it again.", "example": "Anil taps the friendly helmet-wearing character on his phone. The window ope
- FR-054.1 | black | Tapping the assistant icon shall open a conversation window showing the avatar in its idle animation, a welcome message, the suggested questions, a microphone button and a text box.
- FR-054.2 | black | The window shall carry the tenant's assistant name, picture and "AI assistant" label (FR-004); when the tenant has supplied no picture, a default friendly cartoon character shall be shown, so that the window always has a face.
- FR-054.3 | black | The suggested questions shall be the frequently asked questions the tenant has chosen from its approved answers that have a video (FR-046); selecting one shall send it as the customer's question.
- FR-054.4 | black | The customer shall be able to ask by tapping the microphone: the platform asks for the microphone, captures the speech, turns it into text and shows that text as the customer's question before answering it.
- FR-054.5 | black | The window shall keep a transcript of every question and answer of the conversation, with the answer text, for as long as the window is open; the transcript shall be cleared by New chat and when the session ends (FR-012). No voice recording shall be kept (FR-025).
- FR-054.6 | black | The window shall offer a sound on and off switch, a replay button for the last answer video, New chat and Close; New chat shall stop any video, clear the transcript and return the avatar, the welcome message and the suggested questions to their first state; Close shall stop any video and any microphone capture and release the microphone.
- FR-054.7 | black | While a question is being processed a second question shall not be accepted, and only one answer video shall play at a time; the customer's question shall stay visible in the transcript.
- FR-054.8 | black | The window shall show the avatar in one of these states at any moment: first view, waiting for a question, listening, thinking, loading the video, playing the answer, answer finished, and new chat; a short line under the avatar shall say which.
- FR-054.9 | blue | On a kiosk, tablet or computer the avatar shall be on the left and the conversation on the right; on a phone the avatar shall sit at the top in a smaller frame with the conversation below and the microphone and text box fixed at the bottom.
- FR-054.10 | black | The length of one voice conversation shall be 5 minutes by default and a tenant setting; the avatar shall say when about 30 seconds remain, and the customer can go on by typing or by starting a new chat.
- FR-054.11 | black | The window shall not depend on how many suggested questions there are: it shall show only the first few as buttons that wrap onto new lines (a tenant setting from 3 to 8, default 6; a phone shows the first 4), and shall never need a sideways scroll to reach a question.
- FR-054.12 | black | A "More questions" button shall open a list of every other published question that has an answer video, with a search box and topics, that works for hundreds of questions (30 or 400) by showing a few at a time; tapping a question shall ask it.
- FR-054.13 | blue | While the customer types, up to three matching questions shall be offered under the box; after a video answer, up to two related questions on the same topic shall be offered.
- FR-054.14 | black | The text box shall stop at the tenant's character limit and the microphone shall stop listening at the tenant's time limit (FR-056.12 and FR-056.13).
- FR-054.15 | black | After the customer has signed in, an "Ask" button showing the assistant's picture and name shall stay in view on every customer screen except the consent and code screens, the error screens and the window itself; tapping it shall open the conversation window, and closing the window shall return the customer to the screen it was opened from, with nothing lost on that screen.
Table: Screen Field Reference - Avatar Conversation Window
Field | Control Type | Description
Avatar frame | Idle animation or answer video | Shows the avatar; the same size and place in every state.
Welcome message | Text and voice | Shown when the window opens and after New chat.
Suggested questions | Buttons | The frequently asked questions the tenant chose.
Microphone and text box | Buttons and text | Ask by voice or by typing.
Transcript | List | Each question and its answer, in the customer's language.
Controls | Buttons | Sound on or off, replay, New chat, Close.

### FR-056 Avatar Waiting Messages, Guardrails and Fallbacks (module M004)
Overview: Note: Release - MVP.
Overview: The avatar never stays silent while it works: when a video or an answer from the language model is slow, it says so. A question goes to the language model only when no approved answer or frequently asked question fits, the tenant has switched the fallback on and its limit is not used up, and the question is inside the guardrails of the conversation window.
Plain words: [{"lead": "", "explanation": "Nothing is more confusing than a screen that goes quiet. If the answer takes a moment, the avatar says \"Let me think about that\", and if it takes longer, \"Still working on it, thank you for waiting\", and offers the written answer if the wait is long. The other half of this feature is the rule book: the assistant may only talk about road safety and the vehicle, it sends price questions to a salesperson, and it politely declines anything else. Only questions inside the rules ever reach the language model.", "example": "Sunita asks about a warning light that has 
- FR-056.1 | black | While the platform is working on a question, loading a video or waiting for the language model, the avatar shall say so in words, spoken and shown, and shall never stay silent.
- FR-056.2 | blue | By default the avatar shall say "Let me think about that" after about 3 seconds, "Still working on it, thank you for waiting" after about 8 seconds, after about 15 seconds offer the written answer (when the video is the slow part) or say that the answer is still being put together (when the language model is), and apologise and offer to try again after about 30 seconds; the wording and the times shall be tenant settings, in each language the tenant offers.
- FR-056.3 | black | A question shall be sent to the language model only when no approved answer or frequently asked question fits, the tenant has switched the fallback on (FR-026), its usage limit is not reached (FR-006), and the question is inside the guardrails.
- FR-056.4 | blue | The guardrails shall be: road safety and the vehicle only; questions on price, finance or buying referred to a salesperson; no medical, legal or competitor advice; no request for or use of personal details; every refusal polite and in the customer's language. They shall apply to typed and spoken questions alike.
- FR-056.5 | blue | The language model shall be given only the tenant's approved content to answer from, and its answer shall be checked against the guardrails before it is shown; an answer that fails the check shall be replaced by the polite refusal.
- FR-056.6 | black | An answer from the language model shall carry the tenant's label ("Agent response" by default), shall be recorded for review by the content owner, and the question shall be listed as unanswered (FR-026, FR-046).
- FR-056.7 | black | When the microphone is refused, the avatar shall say how to allow it or invite the customer to type; when the speech is empty or unclear, it shall ask the customer to repeat or type; when the connection is lost, it shall say so and keep the question for a retry.
- FR-056.8 | blue | When the language-model limit is reached or the fallback is off, the avatar shall say it can answer only from approved answers now, and the frequently asked questions shall stay available.
- FR-056.9 | black | A question given by the microphone shall go through the same guardrails as a typed one: the speech shall first be turned into text, the text shall be shown in the transcript as the customer's question, and it shall then be checked; a spoken question outside the guardrails shall be declined with the same message and shall never reach the language model. The audio shall not be kept (FR-025).
- FR-056.10 | black | When the microphone hears nothing, or the customer sends an empty text box, nothing shall be sent as a question; the avatar shall say so and ask again, and the microphone shall return to ready.
- FR-056.11 | black | When the words are in a language the programme does not offer, or cannot be read as words, the avatar shall say it did not understand and name the languages it understands (English and Hindi).
- FR-056.12 | black | A typed question shall have a longest length, 300 characters by default and a tenant setting; the text box shall stop at the limit and show how many characters are used, pasted text shall be cut at the limit, and the avatar shall ask the customer to keep the question short.
- FR-056.13 | black | A spoken question shall have a longest length, 30 seconds by default and a tenant setting; listening shall stop at the limit, nothing shall be sent, and the avatar shall ask for a shorter question.
- FR-056.14 | black | Rude or unsafe wording, typed or spoken, shall get a calm reply that does not repeat the words; after a number of such messages in one session (3 by default, a tenant setting) the avatar shall say it is going back to road safety and show the suggested questions again.
- FR-056.15 | black | After a number of outside questions in a row (2 by default, a tenant setting) the avatar shall stop repeating the refusal and give examples of what it can help with, shown as questions the customer can tap.
- FR-056.16 | blue | A complaint, payment, refund or certificate problem shall be answered with a message that a person is needed and where to go (the dealer or support contact the tenant has set), and shall not be sent to the language model.
- FR-056.17 | black | When the device has no microphone the microphone button shall be shown as not available and the text box shall stay ready; this is a different message from a blocked microphone.
- FR-056.18 | black | Every message the avatar says for these cases (and for the earlier cases of this feature) shall have a standard wording in each language the programme offers; the tenant can change any of them in the programme settings, and the avatar shall say the message aloud and show it as text. These messages are not approved answers and shall never be sent to the language model; an empty message shall not be allowed.
Table: Screen Field Reference - Waiting and Fallback Messages
Field | Control Type | Description
Waiting message | Spoken and written line | Given after set times while a video or an answer is slow.
Written answer offer | Button | Shows the answer as text when the wait is long.
Try again | Button | Sends the question again after a failure.
Guardrail refusal | Spoken and written line | Polite, in the customer's language.
Answer label | Tag | Marks an answer from the language model.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CUS-09 Assistant card expanded (wireframe WF-09) - The assistant card opened to show the guide and the conversation.
States (id: label): main: Main view; speech-not-available-text-only: Speech not available (text only); no-questions-asked-yet: No questions asked yet; hindi-transcript: Hindi transcript
- item 1 Assistant card and title [FR-023] (Card): Name and picture of the assistant and the label "AI assistant" are tenant settings.
- item 2 Read aloud and sound [FR-024] (Two toggle buttons): A text box, microphone, sound switch and close button make up the assistant panel. Here: read aloud and the sound switch.
- item 3 Transcript [FR-023] (Lines, current one highlighted): Subtitles are always on. The line being read is highlighted; tapping a line moves to it.
- item 4 Your questions today [FR-024] (Conversation list): The conversation is cleared when the session ends.
- item 5 Ask a question [FR-024] (Primary button): Opens the question screen; the customer may use voice or text.
- item 6 Close [FR-024] (Secondary button): Returns to the lesson.
- flow: Ask a question -> WF-10 
- flow: Close or Back arrow -> WF-06 
- not drawn / open: {"states": ["Speech not available (text only)", "No questions asked yet", "Hindi transcript"], "detail": ["Speed of reading"], "most": "The sound is not played in the mock-up; the highlight moves to show the idea."}

### CUS-10 Avatar conversation window (wireframe WF-10) - The window with the avatar: suggested questions, microphone, answer videos, transcript and waiting messages.
States (id: label): main: Ready for a question (first view); listening: Listening; thinking-after-about-3-seconds: Thinking (after about 3 seconds); still-working-after-about-8-seconds: Still working (after about 8 seconds); video-is-slow-after-about-15-seconds: Video is slow (after about 15 seconds); answer-video-playing: Answer video playing; sound-blocked-by-the-browser: Sound blocked by the browser; answer-finished: Answer finished; language-model-answer-no-video: Language-model answer (no video); outside-the-guardrails-typed-or-spoken: Outside the guardrails (typed or spoken); microphone-blocked: Microphone blocked; speech-not-clear: Speech not clear; video-cannot-be-loaded: Video cannot be loaded; no-connection: No connection; too-slow-after-about-30-seconds: Too slow (after about 30 seconds); voice-time-almost-over: Voice time almost over; nothing-heard-or-empty-text: Nothing heard, or empty text; another-language-or-unreadable: Another language, or unreadable; typed-question-too-long: Typed question too long; spoken-question-too-long: Spoken question too long; spoken-question-outside-the-guardrails: Spoken question outside the guardrails; outside-questions-again-and-again: Outside questions again and again; rude-or-unsafe-wording: Rude or unsafe wording; needs-a-person: Needs a person; no-microphone-on-the-device: No microphone on the device
- item 1 Avatar frame [FR-054] (Idle animation and answer video in one frame): The avatar waves while it waits. The same frame holds the answer video, so nothing moves when they swap. A short line says what the avatar is doing (ready, listening, thinking, answering). The label "AI assistant" is always shown.
- item 2 Suggested questions and More questions [FR-054] (Buttons that wrap, and a list with search and topics): The first few questions (tenant setting, 3 to 8; a phone shows 4) are buttons that wrap onto new lines, so nothing scrolls sideways. "More questions" opens a list of every other published question with a search box and topics; it works for 30 or 400 questions. Tapping one asks it. Only one question is handled at a time.
- item 3 Microphone, text box and Send [FR-054] (Buttons and text field): A microphone button and a text box. The text box stops at the tenant's limit (300 characters by default) and shows "x of 300 characters" near the limit; a blank send gets a short message. Matching questions appear under the box while typing.
- item 4 Fade between idle and video [FR-055] (Smooth change in one frame): When the video is fully loaded, the idle animation fades into it; at the end it fades back. No flicker, blank frame or jump. The bar has pause, replay and sound, and subtitles are always on.
- item 5 Waiting message [FR-056] (Speech bubble, spoken and written): While a video or an answer is slow the avatar says so: "Let me think about that" (about 3 s), "Still working on it" (8 s), a written-answer offer or a patience note (15 s), an apology with Try again (30 s). Wording and times are tenant settings. Try "Video is slow" in the review aid under the window.
- item 6 Video not available [FR-055] (Answer as text, read aloud): If a video is missing or cannot be loaded the customer still gets the answer, in writing and aloud, with a short note.
- item 7 Language-model answer [FR-056] (Answer bubble with the tenant's label): Used only when no approved answer or frequently asked question fits, the tenant has the fallback on, its limit is not used up and the question is inside the guardrails. It has no video: it is text with the label "Agent response", read aloud, with a speaking animation that is not lip-synced. It is recorded for review.
- item 8 Outside the guardrails and other wrong input [FR-056] (Answer bubble): Typed or spoken, the same rules apply: the speech is turned into text, shown as the customer's question and checked. Outside questions are politely declined (and after two in a row the avatar gives examples); price and finance go to a salesperson; a complaint or payment problem is pointed to a person; rude words get a calm reply; silence, unclear speech, another language, a too-long question and a missing microphone each get their own message. None of these reaches the language model. The review aid under the window lets you choose what the microphone hears.
- item 9 Sound, New chat and Close [FR-054] (Buttons): Sound on or off. New chat clears the transcript and returns the avatar, welcome message and suggested questions to the first view. Close stops any video and microphone and returns the customer to the screen the window was opened from. The window is opened by the "Ask" button that stays in view on the customer screens after sign-in (not on consent, code and error screens).
- item 10 Voice time left [FR-054] (Counter): A voice conversation lasts 5 minutes by default (a tenant setting). The counter starts with the first use of the microphone; about 30 seconds before the end the avatar says so, and at zero the microphone is switched off while typing still works. Use the link in the review aid to jump to the last 30 seconds.
- item 11 Matching and related questions [FR-054] (Suggestions under the box and after an answer): While the customer types, up to three matching questions appear under the box. After a video answer, two related questions on the same topic are offered.
- flow: Close or Back arrow -> WF-05 
- flow: See every state of this window -> WF-47 
- flow: Menu -> WF-20 Proposed screen
- flow: See how the list grows -> WF-49 Review page
- not drawn / open: {"states": ["Every state is drawn on the next page (WF-47)", "Phone and kiosk layouts"], "detail": ["Real avatar videos and the final face and voice", "Hindi wording of the messages"], "most": "The videos are not real; the character moves its mouth to show where the video plays. The Hindi version of the window is not drawn."}

### CUS-47 Avatar window: every state (wireframe WF-47) - A review page with every state of the avatar window, from the first view to the error messages.
States (id: label): main: Main view; one-card-per-state: One card per state
- item 1 Twenty-five states [FR-054] (Cards): Every state of the avatar window with what the customer sees and hears, including nine for wrong input: nothing heard, another language, typed question too long, spoken question too long, spoken question outside the guardrails, outside questions again and again, rude wording, needs a person, and no microphone.
- item 2 Try the window [FR-054] (Link): Opens the working window, where the same states can be reached.
- item 3 Default character [FR-054] (Note): Until a tenant supplies its own picture the window shows the default friendly character "Mitra". The real answers are recorded videos.
- flow: Try the window -> WF-10 
- flow: Back arrow -> WF-10 
- not drawn / open: {"states": ["One card per state"], "detail": ["Hindi wording", "Tablet layout"], "most": "A review page only; the real window shows one state at a time."}

### CUS-49 How the screens grow: more questions and more stages (wireframe WF-49) - A review page that shows the suggested questions and the learning stages with 4 to 400 questions and 3 to 15 stages.
States (id: label): main: Main view; s-4-10-30-100-and-400-questions: 4, 10, 30, 100 and 400 questions; s-3-6-10-and-15-stages: 3, 6, 10 and 15 stages
- item 1 Review page [FR-054] (Page with two live previews): Shows what the customer sees when the content grows. Nothing on this page is a real setting; the numbers are chosen here only to show the layout.
- item 2 Number of questions [FR-054] (Choice of 4, 10, 30, 100 or 400, and phone or kiosk): The suggested questions of the avatar window with that many questions in the list.
- item 3 First view and More questions [FR-054] (Wrapping buttons and a searchable list): A few buttons are shown first (4 on a phone, 6 on a kiosk). The rest are under "More questions" with a search box, topics (a drop-down when there are many) and "Show 8 more". With 4 questions no extra button is needed. No sideways scrolling.
- item 4 Number of stages [FR-022] (Choice of 3, 6, 10 or 15): The learning stages on the customer's home screen with that many stages.
- item 5 Cards or folded list [FR-022] (Cards, or a folded list): Up to four stages are cards. More than four: the current stage in full, finished stages folded into "Completed stages", the next three as short rows and "Show all" for the rest.
- flow: Back arrow -> WF-10 
- not drawn / open: {"states": ["4, 10, 30, 100 and 400 questions", "3, 6, 10 and 15 stages"], "detail": ["Hindi labels", "Kiosk layout of the stage list"], "most": "On a kiosk the stage list is drawn at phone width; a wider arrangement is not drawn."}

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