# Source pack - EPIC-CUS-03 Learning: home, stages and lesson tips

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-016 Safety Tips (module M003)
Overview: Note: Release - MVP. Text and pictures in the MVP.
Overview: The first Awareness module, shown as a run of safety tips: a picture, a heading and short text each, in the customer's language. In the MVP the tips are text and pictures.
Plain words: [{"lead": "", "explanation": "Most people learn better from a short story than from a rule book. This module shows safety tips as small picture stories and one-minute videos, in simple English or Hindi. Each one has one message, such as why to keep a distance or what to do at a junction. When the customer has seen them, the module is marked complete and counts towards the first reward.", "example": "Sunita taps \"Before you ride\". A one-minute clip shows a rider checking brakes and tyres; a story card explains why. She marks it as seen and the programme moves on to the next card, noting her p
- FR-016.1 | black | The module shall present safety tips as cards with a picture, a heading and short text, with a segmented progress bar ("Tip 1 of 9"), in the languages the tenant has switched on; videos are a later feature.
- FR-016.2 | black | Tips shall follow the tenant's own inspection guide and safety messages (for Hero: brakes, tyres, lamps and horn, mirrors, chain).
- FR-016.3 | black | Seeing every tip shall mark the module complete for that customer; a customer may skip a tip, but a skipped tip stays "not seen", and on the last tip the customer is offered to go back to the skipped ones before finishing.
- FR-016.4 | black | Pictures made by AI shall carry the label "AI-generated picture".
- FR-016.5 | black | The buttons shall read "Continue" within a stage, "Next" to move to the next stage and "Finish" on the last tip.
Table: Screen Field Reference - Safety Tips
Field | Control Type | Description
Card or video | Media | One tip with its message.
Next and back | Buttons | Move through the tips.
Language | Switch | Change the language.
Progress | Bar | Tips seen of tips available.

### FR-017 Helmet Tips (module M003)
Overview: Note: Release - MVP. Text and pictures in the MVP.
Overview: An Awareness module on helmets: myth or fact, how to check the fit, and how to spot a genuine ISI mark.
Plain words: [{"lead": "", "explanation": "A helmet only protects when it is the right kind and worn correctly. This module corrects common beliefs in a quick myth-or-fact game, shows how a helmet should fit and be strapped, and teaches how to recognise a genuine ISI mark. It is practical and short. Completing it helps the customer reach the first reward.", "example": "The screen says \"A helmet does not need to be strapped for short rides\". The customer taps Myth and sees why, with a short clip of a strap check. Then a picture of two helmets asks which carries the genuine ISI mark."}]
- FR-017.1 | black | The module shall offer myth-or-fact cards, a fit and strap check guide, and a spot-the-ISI-mark exercise.
- FR-017.2 | blue | Each item shall give instant feedback and a short explanation.
- FR-017.3 | blue | Completing all items shall mark the module complete.
- FR-017.4 | black | In the MVP this module is shown as text and pictures inside the stages of the programme (FR-022); other formats are a later feature.
Table: Screen Field Reference - Helmet Tips
Field | Control Type | Description
Myth or fact card | Cards | Statement with two buttons.
Fit guide | Images | How a helmet should sit and be strapped.
ISI mark exercise | Image choice | Pick the genuine mark.

### FR-018 My Vehicle's Safety (module M003)
Overview: Note: Release - MVP. Text and pictures in the MVP.
Overview: An interactive picture of the customer's own vehicle with glowing points to tap. Phase 1 covers six top models, supplied by the tenant.
Plain words: [{"lead": "", "explanation": "A new owner often does not know the safety features that their vehicle already has. This module shows a picture of their own model and lets them tap glowing points to learn what each does, such as the side-stand engine cut-off, hazard lamps, brakes with ABS, and lights. The model comes from the dealer's record, so it is personal, which keeps people interested.", "example": "Anil bought a particular scooter. The screen shows that scooter and a pulsing dot on the side stand. He taps it and reads that the engine will stop if the stand is down. He finds three more fea
- FR-018.1 | black | The module shall show the customer's own vehicle model, taken from the tenant's record or chosen by the customer, with tappable safety points.
- FR-018.2 | black | Phase 1 shall cover six models; the vehicle data and pictures are supplied by the tenant (FR-047).
- FR-018.3 | blue | For a model not yet covered the module shall show general vehicle safety tips.
- FR-018.4 | black | In the MVP this module is shown as text and pictures inside the stages of the programme (FR-022); other formats are a later feature.
Table: Screen Field Reference - My Vehicle's Safety
Field | Control Type | Description
Vehicle picture | Image with hotspots | The customer's model.
Hotspot | Tap | Opens a short explanation.
Model chooser | Dropdown | When the model is not known.

### FR-019 Family and Children's Safety Story (module M003)
Overview: Note: Release - MVP. Text and pictures in the MVP.
Overview: A choose-your-path story about riding with family and carrying children.
Plain words: [{"lead": "", "explanation": "Many riders carry a spouse or a child, and the dangers are different. This module is a short story in which the customer makes choices, such as how to seat a child or whether to wear the strap, and sees the result of each choice. It teaches by consequence, not by lecture, and reaches the family who will ride along. Nothing about children is kept.", "example": "The story starts with a father about to take his young daughter to school. The customer chooses whether she should sit in front, in the middle or behind. Each choice leads to a short scene and a lesson, and 
- FR-019.1 | black | The module shall present a branching story with choices and a result for each choice.
- FR-019.2 | black | Nothing about any child shall be collected or kept.
- FR-019.3 | black | The tenant's child-helmet offer may be shown at the end as a reward link.
- FR-019.4 | black | In the MVP this module is shown as text and pictures inside the stages of the programme (FR-022); other formats are a later feature.
Table: Screen Field Reference - Family Story
Field | Control Type | Description
Scene | Picture and text | One step of the story.
Choices | Buttons | Two or three options.
Result | Text | What happens after the choice.

### FR-020 Hazard Scenarios (module M003)
Overview: Note: Release - Later phase.
Overview: An Education module of rider's-eye clips of Indian road hazards. The clip pauses, the customer chooses, and then sees what happens.
Plain words: [{"lead": "", "explanation": "The best way to prepare for danger is to meet it safely first. This module plays a short clip from the rider's point of view, such as a bus stopping at a stand, pauses it, and asks what to do. The customer chooses, then sees the result and a short explanation. It builds judgement without risk. In Phase 1 these are filmed or illustrated learn formats.", "example": "A clip shows a bus pulling out at a stop. It freezes. The customer picks \"slow down and cover the brake\". The clip continues, a child steps out, and the rider stops safely. A note explains why that cho
- FR-020.1 | black | The module shall play rider's-eye clips that pause for a choice, then show the result.
- FR-020.2 | black | The tenant shall supply or approve the scenario clips and their answers (FR-045); filmed road clips are Phase 1 work.
- FR-020.3 | black | Completion of the scenarios shall count towards the second reward.
- FR-020.4 | black | This module is a later feature and is not part of the MVP (text and pictures only in the MVP).
Table: Screen Field Reference - Hazard Scenario
Field | Control Type | Description
Clip | Video | Rider's-eye hazard.
Choices | Buttons | What to do.
Result and explanation | Video and text | Outcome and reason.

### FR-021 Reaction Time and Stopping Distance (module M003)
Overview: Note: Release - Later phase.
Overview: A short demonstration: the customer taps when a signal appears, and then sees how far a vehicle travels before it stops at their speed.
Plain words: [{"lead": "", "explanation": "Few people know how far a vehicle travels before it stops. This module measures the customer's own reaction time with a simple tap test, and then shows, on a picture of the road, how far they would travel at different speeds before the brakes even start working. The distance is often a surprise and it explains why keeping a gap matters. It is a teaching aid, not a licence test.", "example": "The screen turns green at a random moment and Anil taps. His reaction is 0.7 second. The road picture then shows that at 50 kilometres an hour he travels about 10 metres befor
- FR-021.1 | black | The module shall measure the customer's reaction time with a tap test and show the reaction distance and stopping distance at chosen speeds.
- FR-021.2 | black | The results shall be explained in plain words and shall not be used to pass or fail the customer.
- FR-021.3 | blue | The reaction time shall not be kept after the session unless the tenant decides so (Q-009).
- FR-021.4 | black | This module is a later feature and is not part of the MVP (text and pictures only in the MVP).
Table: Screen Field Reference - Reaction and Stopping
Field | Control Type | Description
Tap area | Button | Appears at a random moment.
Speed chooser | Slider | Speed in kilometres an hour.
Road picture | Image | Distances shown on the road.

### FR-022 Programme Stages, Progress and Completion (module M003)
Overview: Note: Release - MVP.
Overview: The customer sees the programme as three stages, Awareness, Education and Assessment, each with its time (for example 2, 2 and 10 minutes). The nine modules sit inside the stages. Each stage is done, open or locked, and stages unlock one after another unless the tenant turns that off.
Plain words: [{"lead": "", "explanation": "Customers need to see how far they have got without a map of nine parts. The home screen shows three stage cards: Awareness, Education and Assessment, each with its time and a tick, a play sign or a lock. The nine modules sit inside the first two stages and the assessment is the third. The next stage opens when the one before it is finished, and the home screen always offers the next step.", "example": "Meena opens the programme and sees Awareness ticked, Education open with a button \"Start first lesson\" and Assessment locked. When she finishes Education the thi
- FR-022.1 | black | The platform shall show the programme as three stages (Awareness, Education, Assessment) with the time of each and its state (done, open, locked), with the nine modules inside the stages.
- FR-022.2 | black | A stage shall be complete only when every item in it has been seen or answered; skipped items stay open and are offered again before the stage is finished.
- FR-022.3 | black | Completion shall feed the dealer and tenant reports (FR-042); reward tiers are a later feature (FR-033).
- FR-022.4 | black | The home screen shall always offer the next step; stages shall unlock in order unless the tenant turns this off (FR-004).
- FR-022.5 | black | The learning programme shall not be limited to three stages: Awareness, Education and Assessment are the first three, and a tenant can add more (for example Hazard perception or Night riding) and rename or reorder them, without a change to the platform.
- FR-022.6 | blue | The customer's home screen shall show up to four stages as cards; with more, it shall show the next stage in full, finished stages folded into one line and the stages after it as short rows, with a way to show all, so the screen stays short as stages are added.
Table: Screen Field Reference - Home: Three Stages
Field | Control Type | Description
Assistant card | Card | Name, label "AI assistant", sound and expand.
Stage card | Card | Stage name, time, state and button.
Menu | Icon | Name, language, certificate and Exit session.
Language switch | Switch | English or Hindi.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CUS-05 Home: the three stages (wireframe WF-05) - Three stages, with the next step highlighted.
States (id: label): main: Main view; first-visit: First visit; all-stages-done: All stages done
- item 1 Greeting with the customer's name [FR-011] (Heading): The name given at registration, never "Guest".
- item 2 Stage list [FR-022] (Cards, or a folded list when there are many): Awareness, Education and Assessment are the first three stages, not a fixed set. Up to four stages are cards. With more, the next stage is shown in full, finished stages are folded into one line and the stages after it are short rows. Each shows its parts and progress.
- item 3 Unlock order [FR-022] (Lock state): Stages open in order. A tenant setting can open all of them.
- item 4 Continue [FR-022] (Primary button): Opens the next lesson.
- flow: Awareness card or Continue -> WF-06 Drawn later
- flow: Menu -> WF-20 Missing screen
- flow: See how the list grows -> WF-49 Review page
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["First visit", "All stages done"], "detail": ["The nine module names are placeholders"], "most": "The real module titles are waiting for Hero."}

### CUS-06 Lesson tip (Awareness) (wireframe WF-06) - One short tip at a time, with a picture and the assistant reading it.
States (id: label): main: Main view; hindi-text: Hindi text; picture-slow-to-load: Picture slow to load; skipped-tips-offered-again: Skipped tips offered again
- item 1 Stage name and back [FR-022] (Heading, back arrow): The stage the customer is in. Back goes to the previous tip, and from the first tip to the home screen.
- item 2 Assistant guide card [FR-023] (Card with sound switch and expand): The assistant reads the tip aloud and subtitles are always on. Expand opens the guide and transcript.
- item 3 Progress [FR-016] (Segmented bar and "Tip 1 of 5"): Red for the current tip, pink for seen tips, amber for skipped tips.
- item 4 Picture [FR-016] (Image placeholder): A picture made by AI carries the label "AI-generated picture".
- item 5 Heading and short text [FR-016] (Text): One short tip at a time. The tips follow the tenant's own inspection guide and safety messages. If tips were skipped, the last step offers to go back to them.
- item 6 Continue and Skip [FR-016] (Buttons): Continue within the stage, Finish on the last tip. Skip is allowed; a skipped tip stays "not seen" until the customer goes back to it.
- flow: Finish on the last tip (all seen) -> WF-08 
- flow: Expand the guide card -> WF-09 
- flow: Back from the first tip, or Not now -> WF-05 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Hindi text", "Picture slow to load", "Skipped tips offered again"], "detail": ["Video tips (later feature)"], "most": "The real tips and pictures come from the tenant. Five sample tips are drawn here."}

### CUS-07 Lesson tip (Education: know your bike) (wireframe WF-07) - A tip about the customer's own vehicle.
States (id: label): main: Main view; model-not-covered-general-tips: Model not covered (general tips); hindi-text: Hindi text
- item 1 Stage and lesson name [FR-022] (Heading, back arrow): Education stage, lesson "Know your bike". Back goes to the previous tip.
- item 2 Assistant guide card [FR-023] (Card with expand): The same guide card as in Awareness.
- item 3 Customer's vehicle [FR-018] (Vehicle picker): The model comes from the tenant's record or is chosen by the customer. Other models see general vehicle tips.
- item 4 Picture with tappable points [FR-018] (Image with red points): Tapping a point shows a short note about that part of the vehicle.
- item 5 Heading and short text [FR-018] (Text): One short tip at a time about the customer's own vehicle. Text and pictures only in the MVP.
- item 6 Continue and Skip [FR-022] (Buttons): Same rule as Awareness: skip is allowed, skipped tips are offered again before the stage is finished.
- flow: Finish on the last tip (all seen) -> WF-08 
- flow: Expand the guide card -> WF-09 
- flow: Back from the first tip -> WF-08 
- flow: Not now -> WF-05 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Model not covered (general tips)", "Hindi text"], "detail": ["The other Education modules: family story, hazard scenarios, reaction and stopping distance (FR-019 to FR-021) are not drawn here"], "most": "Only one Education lesson is drawn; the other modules in the stage are not."}

### CUS-08 Stage complete (wireframe WF-08) - A stage is finished and the next one opens.
States (id: label): main: Main view; awareness-complete: Awareness complete; education-complete: Education complete; assessment-complete-shown-with-the-result-instead: Assessment complete (shown with the result instead)
- item 1 Stage complete heading [FR-022] (Heading and tick): A stage is complete only when every tip has been seen; skipped tips keep it open.
- item 2 Assistant message [FR-023] (Assistant card): The assistant congratulates the customer by name and says what is next.
- item 3 Summary [FR-022] (Text): How many tips were seen in the stage.
- item 4 The three stages [FR-022] (List with state): Done, open now or locked. The next stage opens; stages unlock in order unless the tenant turns that off.
- item 5 Next stage [FR-022] (Primary button): The home screen always offers the next step, and so does this screen. There are no points or badges in the MVP.
- flow: Next: Education -> WF-07 
- flow: Next: Assessment -> WF-11 
- flow: Back to home -> WF-05 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Awareness complete", "Education complete", "Assessment complete (shown with the result instead)"], "detail": ["Time taken per stage"], "most": "The \"Mock-up view\" switch at the bottom is only for reviewers to see both states."}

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