# LLD · EPIC-CUS-04 Avatar card and conversation window

**Version 0.1** · 30 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CUS-04**. It designs the customer side of the assistant: the six operations that open the conversation window, list suggested questions, take a typed or spoken question, give a signed address for an answer video and give the tenant's waiting, refusal and error messages; the call sites of the answer record and audit entry; the platform side of the hand-off to the chat component and to the speech service; and the screens (Ask button, expanded assistant card, avatar window with its 25 states, suggested questions, input, answer states, and two review pages). The chat component is **another code base**: this epic builds only the platform-side adapters and the window. The engine classes that belong to the assistant-engine epic (EPIC-CUS-05) are cited, not rewritten. The security controls of the platform are reused from the LLD of EPIC-PLT-01.

| Item | Value |
|---|---|
| Stories | 16 (US-CUS04-001 to 016): 7 back end, 7 front end, 2 interface. Every story is in one slice. |
| Epic security criteria | 18 different AC-SEC criteria, 34 control rows in section 7a (one per story and criterion) |
| Contracts owned | API-AST-01, API-AST-02, API-AST-03, API-AST-04, API-AST-05, API-AST-06 |
| Screens | CUS-09 Assistant card expanded (4 states), CUS-10 Avatar conversation window (25 states), CUS-47 and CUS-49 review pages (build for reviewers only) |
| Phase | Back-end and customer front-end slices are phase 1. Admin screens are phase 2 and are not in this epic. |
| Sources read | The epic and its stories; the high-fidelity pages named in the front-end slices; project structure v0.6; the back-end and front-end scaffold; HLD v3; the contract files in `docs/openapi`; the finished LLD of EPIC-PLT-01 (platform security classes) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits are taken from the skill: **250 lines per class and 30 lines per method**; (2) the tables this epic needs are listed in section 5, marked {blue}Suggested - to confirm{/blue}, and move into the foundation data model when it is written.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, documents at the repository root `docs/`.

## 2. Approach in plain words

- **Reuse first.** The back end is an empty skeleton. The platform classes of EPIC-PLT-01 (guards, validation, idempotency, rate limit, fail-closed runner, outside-call client, key service, audit, masking, error body) are cited by name; this LLD writes only what is specific to the window.
- **The chat is another code base (rule B18).** The platform reaches it only through `ConversationPort` and its adapter, both written by EPIC-CUS-05. This epic adds the window side: the intake of a question, the check of what comes back, the mapping to the tenant's own wording, and the call rules.
- **One owner per class.** The classes that EPIC-CUS-05 owns (`ChatGatewayAdapter`, `SpeechPort`, `SpeechAdapter`, `UnansweredQuestionRecorder`, `AssistantAnswerLog`) are written once there. The stories of this epic that name the same classes (US-CUS04-007, 015, 016) are given the call sites, checks and call rules that belong to the window, and the decision is listed for the owner (section 11, P-1).
- **Thin controllers, small classes.** One controller per contract with one service call (B4, folder `controllers/assistant/` by B15). Classes stay within 250 lines and methods within 30.
- **Text, never markup.** Every question, answer, message and name is shown through `OutputEncoder`; the avatar speaks the tenant's wording read from the server, never wording written in a component (F19, F20).
- **Nothing unchecked is shown.** When the chat or a check inside it fails, does not answer, or returns an incomplete answer, the window shows the tenant's try-again message and nothing else (fail closed).
- **No recording is kept.** A voice clip lives in memory for one call and is deleted when the text is back or the call has failed (FR-025.3).
- **Assume, never block.** Approved questions, videos, tenant messages and settings belong to other epics; each is reached through a named port with a stand-in. Phase 2 admin screens are not in this epic.
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/assistant (`src/index.ts`, `src/module.ts`) | Empty export and empty module; listed in `structure.config.json` (domain layer) | Keep, extend | Home of the window, intake and recording call-site classes; folders `services policies ports errors interfaces constants` are added as files arrive |
| backend/libs/speech (`src/index.ts`, `src/module.ts`) | Empty export and empty module (technical layer) | Keep, extend | Two small classes for a speech call: `SpeechCallRunner` and `ClipDisposer`; the provider adapters and factory of structure rule T3 are written by EPIC-CUS-05 and the integrations epic |
| backend/libs/language-model | Empty module | Keep, not touched | The language model sits behind the chat component; this epic never calls it |
| backend/libs/audit, observability, common, security, core, infrastructure, database, messaging | Empty modules, filled by EPIC-PLT-01 | Keep | Used through the platform classes; nothing is added here |
| backend/apps/customer-api (`main.ts`, `module.ts`, folders with `.gitkeep`) | Empty app | Keep, extend | Adds `controllers/assistant/` (six controllers), `dtos/assistant/`, transformers; each `.gitkeep` goes when its first file arrives (G5) |
| backend/apps/voice-gateway | Planned app with empty `main.ts` and `module.ts` | Keep, not used | One question is answered per request through `customer-api`; the voice gateway is built only if the HLD chooses a streaming conversation (structure section 2.4) |
| backend/services/conversation-service | Not in the scaffold | Not created here | Created by EPIC-CUS-05 only if the chat is confirmed as a separate code base (B18) |
| backend/config/ | Only `.gitkeep` | Extend | One new file `assistant-outside-calls.ts` (target names, time limits, tries, key names for chat and speech) |
| backend/tests/api, tests/tenancy, tests/rbac | Only `.gitkeep` | Extend | API cases for the six contracts; the assistant resources are added to the tenancy probe of EPIC-PLT-01 |
| docs/foundation/threat-notes/ | Template from EPIC-PLT-01 | Extend | One threat note for the assistant (abuse cases: prompt injection, flooding, personal data in questions) |
| frontend/src/features/assistant (`components hooks schemas services types`, `index.ts`) | Empty folders; `index.ts` exports nothing | Keep, extend | Home of every screen of this epic; `store` and `utils` are added (client-only conversation state, window state machine) |
| frontend/src/app | Generator sample | Keep, extend | Adds `(customer)/assistant/page.tsx` (window), `(customer)/assistant/guide/page.tsx` (card), and the review routes |
| frontend/src/constants/addressMap.ts | Empty `ROUTES` | Extend | Addresses of the window, the card and the two review pages (F18) |
| frontend/src/components/shared | Only `.gitkeep` | Cite | `GuideCardSlot` is written by EPIC-CUS-03; the expanded card of this epic is `AssistantCard` in the feature |
| frontend/resources/en, resources/hi | Only `.gitkeep` | Extend | Text files for the card and for the window messages that are fixed in the product (labels, button names); the avatar's wording comes from the server (AST-06) |
| frontend/tests (`unit`, `e2e`, `accessibility`), stories | Only `.gitkeep` | Extend | End-to-end and UX specs per screen and state; stories for shared blocks (F12) |

### 3.2 Platform and domain

**Platform classes reused (not written here):** RouteGuard, SessionGuard, RateLimitGuard, StrictValidationPipe, ValidationFailedException, SortFilterWhitelist, RequestLimitsPolicy, IdempotencyInterceptor, FailClosedRunner, StandardErrorFilter, ResponseMapper, NoStoreInterceptor, MaskedLogger, LogMasker, AuditWriter, SecurityEventEmitter, BaseModel, TenantContext, CachePort, FileChecker, HmacSigner, FileStore, OutsideCallClient, AddressAllowList, RetryPolicy, CircuitBreaker, KeyServicePort, EnvSchema, SessionEnd, OutputEncoder, ThreatNoteTemplate (all in the register of LLD-EPIC-PLT-01). **Domain items written here:** the window, suggested-question, intake, video-address, message and recording call-site classes in `libs/assistant`, the speech call runner and clip disposer in `libs/speech`, the customer-api controllers, and the customer screens. **Epic-specific controls (New in section 7a):** the clip disposal rule (`ClipDisposer`, action: add to platform, because the integrations epic reuses it for any speech provider).

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| AssistantWindowService (open, question handling, speech handling) | AssistantWindowService (open, limits), QuestionIntakeService (typed text and the shared check), SpeechIntakeService (speech) | Three jobs in one class would pass 250 lines; the speech path reuses the typed path |
| SuggestedQuestionService (libs/assistant) | Same name; approved questions come through `ApprovedQuestionSourcePort` | The approved answers and videos are owned by EPIC-CNT-03 and EPIC-CNT-04 |
| AnswerVideoSigner (libs/assistant) | Same name; it signs through `MediaAddressPort` of LLD-EPIC-CUS-03 | One signed-address port for the customer journey; the file service of EPIC-CNT-01 stands behind it |
| AssistantMessagesService (libs/assistant; libs/settings) | Same name in `libs/assistant`; the tenant wording is read through `TenantMessagesPort` | The settings library of the stories is not in the scaffold; settings sit in `libs/tenants` (rule T4) and are written by EPIC-TEN-01 |
| UnansweredQuestionRecorder and AssistantAnswerLog (libs/assistant; libs/audit) | Written by EPIC-CUS-05 (US-CUS05-006, 007); this epic writes `AnswerRecordingService`, the call site | Both epics name the classes; one owner avoids two versions (P-1) |
| ChatGatewayAdapter (libs/assistant) | Written by EPIC-CUS-05 (US-CUS05-005); this epic writes `ChatAnswerMapper`, `ChatResultValidator`, `AssistantOutsideCalls` | Same reason (P-1) |
| SpeechPortAdapter (libs/assistant; speech port) | `SpeechCallRunner` and `ClipDisposer` in `libs/speech`; the port `SpeechPort` and `SpeechAdapter` are written by EPIC-CUS-05 | The runner is the platform side of the call (key, time limit, deletion, masked log) and `SpeechAdapter` delegates to it (P-1) |
| AskButton, ConversationWindow, TranscriptStore, VoiceCapture, AssistantCard | Same names; also AvatarStage, StateLine, WindowControls, Transcript, FaqPicker, AskBox, MicrophoneButton, AnswerBubble, WaitingBubble, AnswerVideo, RefusalNotice | Each HF block gets its own component folder (F2) |
| Review pages (frontend, review build only) | WindowStateCards and GrowthPreview in `features/assistant/components`, routes in `app/(review)` | A route group for reviewers only; not in the customer build (point P-6) |

### 3.4 Classes of this epic that other epics use (reuse register)

Names, folders and methods in this table are stable once the LLD is accepted. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| AssistantWindowService | `backend/libs/assistant/src/services/` | open, limitsFor | The ask routes read the tenant limits through limitsFor(tenant). | ST-CUS04-001-BE-05 |
| AssistantLimits | `backend/libs/assistant/src/interfaces/` | (interface: characters, rude, outside, listening seconds, wait times) | The shape of the tenant limits; import it from the library door. | ST-CUS04-001-BE-07 |
| AssistantSettingsPort | `backend/libs/assistant/src/ports/` | read | Implemented over TenantSettingsReader.assistant of EPIC-TEN-01; tests use InMemoryAssistantSettings. | ST-CUS04-001-BE-08 |
| ApprovedQuestionSourcePort | `backend/libs/assistant/src/ports/` | firstChosen, page | Implemented over the approved answers and videos of EPIC-CNT-03 and EPIC-CNT-04; tests use InMemoryApprovedQuestions. | ST-CUS04-001-BE-10 |
| SuggestedQuestionService | `backend/libs/assistant/src/services/` | page, relatedFor | Related questions after an answer (FR-054.13) call relatedFor(answerId). | ST-CUS04-002-BE-05 |
| QuestionIntakeService | `backend/libs/assistant/src/services/` | askTyped, handleText | The speech intake passes recognised text to handleText so that a typed and a spoken question follow the same rules (FR-056.9). | ST-CUS04-003-BE-05 |
| AnswerVideoSourcePort | `backend/libs/assistant/src/ports/` | find | Implemented over the answer video record of EPIC-CNT-04; tests use InMemoryAnswerVideos. | ST-CUS04-005-BE-05 |
| AssistantMessagesService | `backend/libs/assistant/src/services/` | read | Question intake picks a message by key (try-again, outside, rude, empty) through read(tenant). | ST-CUS04-006-BE-04 |
| TenantMessagesPort | `backend/libs/assistant/src/ports/` | read | Implemented over TenantSettingsReader.messages of EPIC-TEN-01; tests use InMemoryTenantMessages. | ST-CUS04-006-BE-06 |
| AnswerRecordingService | `backend/libs/assistant/src/services/` | afterAnswer | Not used by another epic; the question intake calls afterAnswer after each answer. | ST-CUS04-007-BE-01 |
| TranscriptStore | `frontend/src/features/assistant/store/` | add, clear, listToday, setAvatarState | The expanded card (slice 9) lists today's questions from it. | ST-CUS04-010-FE-07 |
| WindowStateMachine | `frontend/src/features/assistant/utils/` | next, stateLabel | The input and answer slices (12, 13) send events to it; it holds the 25 states of the window. | ST-CUS04-010-FE-08 |
| FaqPicker | `frontend/src/features/assistant/components/FaqPicker/` | render, onPick, onSearch | Shared list pattern for a list that can grow (F22); other screens use the same component. | ST-CUS04-011-FE-01 |
| ChatAnswer | `backend/libs/assistant/src/interfaces/` | (interface: text, video id or none, fallback flag, label, unanswered record) | The shape that ConversationPort returns to the window side; the chat team and the platform both build against it. | ST-CUS04-015-BE-01 |
| ChatUnavailableException | `backend/libs/assistant/src/errors/` | (503 with the try-again message) | Thrown when the chat does not answer in time; the adapter of EPIC-CUS-05 throws it too. | ST-CUS04-015-BE-04 |
| AssistantOutsideCalls | `backend/config/` | chatRule, speechRule, keyNames | The adapters of EPIC-CUS-05 read their time limit, tries and key names from it; a new provider is added here and in OutsideAddresses. | ST-CUS04-015-BE-06 |
| SpeechCallRunner | `backend/libs/speech/src/services/` | run | SpeechAdapter of EPIC-CUS-05 (and the integrations epic for another provider) calls run(tenant, clip, operation) for every speech call. | ST-CUS04-016-BE-01 |
| ClipDisposer | `backend/libs/speech/src/services/` | dispose | Delete a clip held in memory or in a temporary file; call it in a finally step after any use of a voice clip. | ST-CUS04-016-BE-02 |

### 3.5 Classes cited from other epics

These classes are **not** designed here. The owner epic writes them once; this epic cites them. Where the owner LLD is written, the class and its sub-task are named; the stand-in is kept only as a test double. Classes of EPIC-PLT-01 are cited by name in the steps tables and in section 7a.

| Class | Owner (LLD) | Used by this epic for | Stand-in until the owner exists |
|---|---|---|---|
| ConversationPort, ChatGatewayAdapter, InMemoryConversation | EPIC-CUS-05 (US-CUS05-005), LLD-EPIC-CUS-05 (ST-CUS05-005-BE-01, ST-CUS05-005-BE-02, ST-CUS05-005-BE-03) | The one door to the chat component; the question intake calls `ConversationPort.ask` | `InMemoryConversation` of that LLD, or a stub of the same port in tests |
| SpeechPort, SpeechAdapter | EPIC-CUS-05 (US-CUS05-003, 004), LLD-EPIC-CUS-05 (ST-CUS05-003-BE-01, ST-CUS05-003-BE-02) | Turning the clip into text; `SpeechAdapter` calls `SpeechCallRunner` of slice 16 | A stub that returns fixed text |
| UnansweredQuestionRecorder | EPIC-CUS-05 (US-CUS05-006), LLD-EPIC-CUS-05 (ST-CUS05-006-BE-06) | Writing the masked record of a question with no approved answer; called by `AnswerRecordingService` | A stub that keeps the record in memory |
| AssistantAnswerLog | EPIC-CUS-05 (US-CUS05-007), LLD-EPIC-CUS-05 (ST-CUS05-007-BE-04) | The audit entry of each answer; called by `AnswerRecordingService` | A stub that keeps the entry in memory |
| TenantSettingsReader (assistant, messages) | EPIC-TEN-01 (US-TEN01-001, 004), LLD-EPIC-TEN-01 | Implements `AssistantSettingsPort` (name, picture, label, limits, waiting times) and `TenantMessagesPort` (waiting, refusal and error wording); `AssistantSettingsProvider` of EPIC-CUS-05 (US-CUS05-001) may wrap it for the fallback switch and limit | `InMemoryAssistantSettings`, `InMemoryTenantMessages` (slices 1, 6) |
| ApprovedAnswerReader, AnswerVideoReader, ShownFirstService | LLD-EPIC-CNT-03 (ApprovedAnswerReader.publishedPage, ST-CNT03-002-BE-02), LLD-EPIC-CNT-04 (AnswerVideoReader.find, ST-CNT04-003-BE-02; ShownFirstService.read, ST-CNT04-004-BE-03) | Published approved questions that have an answer video, and the answer video record; `ApprovedQuestionSourcePort` binds over `publishedPage` and `AnswerVideoSourcePort` over `find` (as those LLDs state); the video flag for the same data is `ApprovedAnswerReaderAdapter.withVideo` (ST-CNT03-002-BE-03) | `InMemoryApprovedQuestions`, `InMemoryAnswerVideos` |
| MediaAddressPort, FakeMediaAddress | EPIC-CUS-03 (slice 3), LLD-EPIC-CUS-03 | Signed, time-limited address for an answer video | `FakeMediaAddress` of that LLD |
| useLesson (lesson text for the transcript) | EPIC-CUS-03 (slice 9), LLD-EPIC-CUS-03; exported through the `programme` feature door | The transcript lines of the expanded card are the lesson text | A fixed array of lines in a story |
| StageList | EPIC-CUS-03 (slice 8), LLD-EPIC-CUS-03 | Preview of 3 to 15 stages on the review page | none needed; it is in the same build |
| GuideCardSlot | EPIC-CUS-03 (slice 12), LLD-EPIC-CUS-03 | The compact card on lesson screens; its Expand event opens `AssistantCard` and its Ask event opens the window | The slot raises the event only |
| CustomerShell, CustomerHeader, LanguageSwitch, stylesheet port | LLD-EPIC-CUS-01, foundation rows of slice 7 (ST-CUS01-007-FE-15, ST-CUS01-007-FE-16, ST-CUS01-007-FE-17) | The frame and header of every screen; the shell places the Ask button | A bare page wrapper in tests |
| SessionEndedScreen (written as SessionEndedPage), IdleNotice, SystemStateCards (StateMessage), OfflineAnswerQueue | EPIC-CUS-02 (US-CUS02-008 to 011), LLD-EPIC-CUS-02 (SessionEndedPage ST-CUS02-009-FE-02, IdleNotice ST-CUS02-008-FE-02, StateMessage ST-CUS02-010-FE-02, OfflineAnswerQueue ST-CUS02-011-FE-01) | Session-ended screen after a refusal; offline and failure cards | Plain message boxes |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Server data on screens | `@tanstack/react-query` 5 | Every read and save of server data |
| Client state | `zustand` 5 | Client state only; server lists are not copied into it |
| Forms | `react-hook-form`, `zod` | Form state and its schema |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps: customer-api, controllers/assistant"]
    CT["AssistantWindowController, SuggestedQuestionController, AskTextController, AskSpeechController, AnswerVideoController, AssistantMessagesController"]
  end
  subgraph CORE["application core: reused from EPIC-PLT-01"]
    SEC["RouteGuard, SessionGuard, RateLimitGuard, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter"]
  end
  subgraph AST["domain: assistant (this epic)"]
    WIN["AssistantWindowService, SuggestedQuestionService, AssistantMessagesService, AnswerVideoSigner"]
    INT["QuestionIntakeService, SpeechIntakeService, QuestionStateStore, QuestionLimitsPolicy, SpeechClipPolicy"]
    MAP["ChatAnswerMapper, ChatResultValidator, AnswerRecordingService"]
    PRT["Ports: AssistantSettingsPort, ApprovedQuestionSourcePort, AnswerVideoSourcePort, TenantMessagesPort"]
  end
  subgraph ENG["domain: assistant (EPIC-CUS-05, cited)"]
    CGA["ConversationPort, ChatGatewayAdapter, SpeechPort, SpeechAdapter, UnansweredQuestionRecorder, AssistantAnswerLog"]
  end
  subgraph SPE["technical: speech"]
    RUN["SpeechCallRunner, ClipDisposer"]
  end
  subgraph TECH["technical: reused"]
    OC["OutsideCallClient, KeyServicePort, CachePort, AuditWriter"]
  end
  CT --> SEC
  CT --> WIN
  CT --> INT
  WIN --> PRT
  INT --> CGA
  INT --> MAP
  INT --> PRT
  MAP --> CGA
  CGA --> RUN
  RUN --> OC
```

An arrow means "may import". The chat component itself is outside this diagram: only `ConversationPort` of EPIC-CUS-05 reaches it. `libs/speech` is a technical library below `assistant`, so the speech adapter in `assistant` may call it.

### 4.2 Question life (the one lifecycle on the server)

```mermaid
stateDiagram-v2
  [*] --> Received
  Received --> Checked: length, language, key, rate
  Received --> Refused: check fails
  Checked --> SentToChat: no question in progress
  Checked --> Refused: question already in progress
  SentToChat --> Answered: complete answer
  SentToChat --> Failed: no answer in time or incomplete
  Answered --> [*]
  Refused --> [*]
  Failed --> [*]
```

### 4.3 Window life on the screen (25 states, grouped)

```mermaid
stateDiagram-v2
  [*] --> FirstView
  FirstView --> Listening: microphone tapped
  FirstView --> Thinking: question sent
  Listening --> Thinking: question sent
  Thinking --> StillWorking: about 8 seconds
  StillWorking --> SlowVideo: about 15 seconds
  SlowVideo --> TooSlow: about 30 seconds
  Thinking --> Playing: answer video ready
  Thinking --> ModelAnswer: language-model answer, no video
  Playing --> Finished: video ends
  Thinking --> Refusal: outside the guardrails, rude, empty, unclear, too long
  Thinking --> ErrorState: offline, no microphone, blocked, no video
  Finished --> FirstView: new chat
```

The groups are the shared states of the window: first view and finished (slice 10), input states (slice 12), waiting, answer, refusal and error states (slice 13). The review page of all 25 is slice 14.

### 4.4 Front-end folders

`frontend/src/features/assistant/` holds: `components/` (AskButton, ConversationWindow, AvatarStage, StateLine, WindowControls, Transcript, FaqPicker, AskBox, MicrophoneButton, AnswerBubble, WaitingBubble, AnswerVideo, RefusalNotice, AssistantCard, QuestionsToday, SoundSwitch, WindowStateCards, GrowthPreview), `hooks/` (useAssistantWindow, useFaqSearch, useAsk, useVoiceCapture, useAnswerVideo, useWaitingMessages, `assistant.keys.ts`), `services/` (one client per contract), `store/conversation.store.ts` (client-only state), `utils/window-state-machine.ts`, `types/`, `index.ts`. Routes: `app/(customer)/assistant/page.tsx`, `app/(customer)/assistant/guide/page.tsx`, `app/(review)/review/...`. Text: `frontend/resources/en` and `hi`.

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: this epic adds **no table**. The one-question-in-progress flag and the rude and outside counters are small values kept per session in the cache behind `CachePort` and removed with the session. The approved questions, answer videos, tenant messages and settings belong to EPIC-CNT-03, EPIC-CNT-04, EPIC-TEN-01 and EPIC-CUS-05; the unanswered record and the answer log to EPIC-CUS-05; this epic reads and writes them only through ports.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| (none) | - | Cache keys per session: question in progress (set if absent), rude count, outside count; removed when the session ends | No personal field, no question text, no voice | AC-SEC-CUS-10-06, 10-07 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | tenant assistant settings (through `AssistantSettingsPort`); approved questions that have a video (through `ApprovedQuestionSourcePort`) | none (idempotency record by `IdempotencyInterceptor`) |
| 002 | published approved questions with a video, by text and topic | none |
| 003 | session question state (cache); tenant settings and messages | session question state (cache); unanswered record and audit entry through slice 7 (EPIC-CUS-05 classes) |
| 004 | clip (memory only) | none; the clip is deleted after use; then as 003 |
| 005 | answer video record (through `AnswerVideoSourcePort`) | none |
| 006 | tenant messages and times (through `TenantMessagesPort`) | none |
| 007 | none | unanswered question and audit entry, through `UnansweredQuestionRecorder` and `AssistantAnswerLog` (EPIC-CUS-05) |
| 008 to 014 | none directly: the screens read through AST-01 to AST-06 and the lesson text of EPIC-CUS-03 | none; the transcript is kept in memory of the window only |
| 015, 016 | none | none (the clip is held in memory only) |

## 6. Slices

16 slices (one per story), 121 files (sub-tasks), 121 classes. Sub-task kinds: **BE** back-end code (58), **FE** front-end code (46), **IN** document, test or story items (17). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository is one row for its folder (`contract.ts`, `database.ts`, `index.ts` are made together). Each class is planned within 250 lines and each method within 30 lines. Back-end slices and customer screens are phase 1; there is no admin screen in this epic.

### 6.0 Foundation shared by the slices

- **Stylesheet port and frame.** The high-fidelity pages use `hf-tokens.css`, `hf-ui.css`, `customer-b.css` and `customer.css` (prefix `cx-`). The port into Tailwind tokens and the customer frame (`CustomerShell`, `CustomerHeader`, `LanguageSwitch`) are made once for the customer interface by the foundation rows of LLD-EPIC-CUS-01 (slice 7); this epic cites them (section 3.5). The Ask button is placed by the shell, not by each screen.
- **API client.** `lib/api-client.ts` adds the session cookie, the language and an `Idempotency-Key` on a POST. Each service of this epic calls it; no component imports it (F8).
- **Text.** Fixed labels (button names, "AI assistant") are read through `useText()` from `frontend/resources/<language>/`. The avatar's own wording (welcome, waiting, refusal, error) comes from the server (AST-06) in each language and is both spoken and shown as text.
- **Client-only state.** The open conversation, the avatar state and the sound switch live in `conversation.store.ts` (Zustand, F9) and are cleared on Close, New chat and session end. Server lists are never copied into it.
- **Growing lists.** The suggested-question list is paged on the server and shown a few at a time with a searchable More questions list (F22, B19).
- **Touch targets** are 48 px on a phone and 72 px on a kiosk; colour is never the only signal; the label "AI assistant" is always shown; subtitles are always on.

### Slice 1: Open the conversation window (US-CUS04-001)

Story: Platform opens the conversation window with the assistant's face, welcome and suggested questions. Type: BE. Size: High. Contracts owned: API-AST-01. Screens: CUS-10. Layer and phase: back end, phase 1.

Name, picture and the label are tenant settings (FR-023.5, FR-004). Phase 1 uses an illustrated default character; the look and voice are set per tenant from the catalogue. The avatar is a swappable part kept apart from content and records (FR-023.3).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-001-BE-01 | `backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.ts` | AssistantWindowController: open | US-CUS04-001 | API-AST-01 | new |
| ST-CUS04-001-BE-02 | `backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.ts` | AssistantWindowRequestDto: (dto: language, Idempotency-Key header) | US-CUS04-001 | API-AST-01 | new |
| ST-CUS04-001-BE-03 | `backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts` | AssistantWindowResponseDto: (dto: name, picture, label, welcome, suggested, limits) | US-CUS04-001 | API-AST-01 | new |
| ST-CUS04-001-BE-04 | `backend/apps/customer-api/src/transformer/assistant-window.transformer.ts` | AssistantWindowTransformer: toResponse | US-CUS04-001 | API-AST-01 | new |
| ST-CUS04-001-BE-05 | `backend/libs/assistant/src/services/assistant-window.service.ts` | AssistantWindowService: open, limitsFor | US-CUS04-001 | none | new |
| ST-CUS04-001-BE-06 | `backend/libs/assistant/src/services/default-character.service.ts` | DefaultCharacter: forTenant | US-CUS04-001 | none | new |
| ST-CUS04-001-BE-07 | `backend/libs/assistant/src/interfaces/assistant-limits.interface.ts` | AssistantLimits: (interface: characters, rude, outside, listening seconds, wait times) | US-CUS04-001 | none | new |
| ST-CUS04-001-BE-08 | `backend/libs/assistant/src/ports/assistant-settings.port.ts` | AssistantSettingsPort: read | US-CUS04-001 | none | new |
| ST-CUS04-001-BE-09 | `backend/libs/assistant/src/ports/assistant-settings.fakes.ts` | InMemoryAssistantSettings: read, seed | US-CUS04-001 | none | new |
| ST-CUS04-001-BE-10 | `backend/libs/assistant/src/ports/approved-question-source.port.ts` | ApprovedQuestionSourcePort: firstChosen, page | US-CUS04-001 | none | new |
| ST-CUS04-001-BE-11 | `backend/libs/assistant/src/ports/approved-question-source.fakes.ts` | InMemoryApprovedQuestions: firstChosen, page, seed | US-CUS04-001 | none | new |
| ST-CUS04-001-BE-12 | `backend/libs/assistant/src/errors/settings-missing.exception.ts` | SettingsMissingException: (signal: defaults used, alarm raised) | US-CUS04-001 | none | new |
| ST-CUS04-001-IN-01 | `backend/tests/api/assistant-window.api.spec.ts` | AssistantWindowApiSpec: run | US-CUS04-001 | API-AST-01 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AssistantWindowController.open | 1 Guards run first: **RouteGuard needs the Customer permission, SessionGuard a valid session; a caller with no session is refused with the standard error and a security-log entry (same for every assistant operation, API-AST-01 to 06).** 2 IdempotencyInterceptor handles the key (16 to 64 characters). 3 StrictValidationPipe checks the language (en or hi). 4 One call to AssistantWindowService.open. **5 Any failure goes to StandardErrorFilter: the standard body with no stack, provider name or path.** | AssistantWindowService.open, RouteGuard.canActivate, SessionGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform, StandardErrorFilter.catch |
| AssistantWindowService.open | 1 **Take the tenant from TenantContext.requireTenant; a settings or question read is always inside that tenant, so another tenant's question or video is never returned.** 2 Read the settings through AssistantSettingsPort.read; when missing use DefaultCharacter.forTenant and raise SecurityEventEmitter.emit (alarm). 3 Read the chosen suggested questions that have a video, cut to the setting (ApprovedQuestionSourcePort.firstChosen). 4 Build the welcome message and the limits. 5 The label "AI assistant" is always returned. 6 Return. | AssistantSettingsPort.read, ApprovedQuestionSourcePort.firstChosen, DefaultCharacter.forTenant, TenantContext.requireTenant, SecurityEventEmitter.emit |

### Slice 2: More questions and matching questions, a page at a time (US-CUS04-002)

Story: Platform lists more questions and matching questions a few at a time. Type: BE. Size: Medium. Contracts owned: API-AST-02. Screens: CUS-10. Layer and phase: back end, phase 1.

Only published questions that have an answer video are listed. A list that can grow is paged on the server (B19); the screen never receives all of it.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-002-BE-01 | `backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.ts` | SuggestedQuestionController: list | US-CUS04-002 | API-AST-02 | new |
| ST-CUS04-002-BE-02 | `backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.ts` | SuggestedQuestionQueryDto: (dto: limit, cursor, search, topic) | US-CUS04-002 | API-AST-02 | new |
| ST-CUS04-002-BE-03 | `backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts` | SuggestedQuestionResponseDto: (dto: questions, topics, next cursor, total) | US-CUS04-002 | API-AST-02 | new |
| ST-CUS04-002-BE-04 | `backend/apps/customer-api/src/transformer/suggested-question.transformer.ts` | SuggestedQuestionTransformer: toResponse | US-CUS04-002 | API-AST-02 | new |
| ST-CUS04-002-BE-05 | `backend/libs/assistant/src/services/suggested-question.service.ts` | SuggestedQuestionService: page, relatedFor | US-CUS04-002 | none | new |
| ST-CUS04-002-IN-01 | `backend/tests/api/suggested-question.api.spec.ts` | SuggestedQuestionApiSpec: run | US-CUS04-002 | API-AST-02 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SuggestedQuestionController.list | 1 Guards run first. **2 SortFilterWhitelist.assertFilter and RequestLimitsPolicy.assertWithin refuse a page size above 100 or a search above 50 characters (422).** 3 One call to SuggestedQuestionService.page. **4 Failures go to StandardErrorFilter.** | SuggestedQuestionService.page, SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin, StandardErrorFilter.catch |
| SuggestedQuestionService.page | 1 **Read the page of published questions that have an answer video for the tenant only (ApprovedQuestionSourcePort.page, by search text or topic).** 2 Leave out the first buttons already given by API-AST-01. 3 Return the page with the next cursor, the total and the topics. | ApprovedQuestionSourcePort.page, TenantContext.requireTenant |

### Slice 3: A typed question: check it and hand it to the chat (US-CUS04-003)

Story: Platform takes a typed question, checks it and passes it to the chat component. Type: BE. Size: High. Contracts owned: API-AST-03. Screens: CUS-10. Layer and phase: back end, phase 1.

The limits are tenant settings (300 characters, 3 rude messages, 2 outside questions). Hinglish is accepted as typed text understood under English or Hindi (TBD-CUS04-05); the screen language stays en or hi. Messages for refusals come from the tenant's message set (slice 6), never from the chat's own wording.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-003-BE-01 | `backend/apps/customer-api/src/controllers/assistant/ask-text.controller.ts` | AskTextController: ask | US-CUS04-003 | API-AST-03 | new |
| ST-CUS04-003-BE-02 | `backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.ts` | AskTextRequestDto: (dto: text, language, Idempotency-Key header) | US-CUS04-003 | API-AST-03 | new |
| ST-CUS04-003-BE-03 | `backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.ts` | AskTextResponseDto: (dto: answer kind, text, video id, label, message) | US-CUS04-003 | API-AST-03 | new |
| ST-CUS04-003-BE-04 | `backend/apps/customer-api/src/transformer/ask-text.transformer.ts` | AskTextTransformer: toResponse | US-CUS04-003 | API-AST-03 | new |
| ST-CUS04-003-BE-05 | `backend/libs/assistant/src/services/question-intake.service.ts` | QuestionIntakeService: askTyped, handleText | US-CUS04-003 | none | new |
| ST-CUS04-003-BE-06 | `backend/libs/assistant/src/services/question-state.service.ts` | QuestionStateStore: begin, finish, countOutside, countRude | US-CUS04-003 | none | new |
| ST-CUS04-003-BE-07 | `backend/libs/assistant/src/policies/question-limits.policy.ts` | QuestionLimitsPolicy: assertLength, assertLanguage | US-CUS04-003 | none | new |
| ST-CUS04-003-BE-08 | `backend/libs/assistant/src/errors/question-in-progress.exception.ts` | QuestionInProgressException: (409 standard error) | US-CUS04-003 | none | new |
| ST-CUS04-003-IN-01 | `backend/tests/api/ask-text.api.spec.ts` | AskTextApiSpec: run | US-CUS04-003 | API-AST-03 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AskTextController.ask | 1 Guards run first; **RateLimitGuard limits the questions in a minute for one session and the window shows the try-again message of the tenant.** 2 IdempotencyInterceptor handles the key. 3 StrictValidationPipe checks the DTO. 4 One call to QuestionIntakeService.askTyped. **5 Failures go to StandardErrorFilter.** | QuestionIntakeService.askTyped, RateLimitGuard.canActivate, IdempotencyInterceptor.intercept, StandardErrorFilter.catch |
| QuestionIntakeService.handleText | 1 **QuestionLimitsPolicy.assertLength and assertLanguage refuse an empty text, a text above the tenant limit (300 by default) or a language other than en or hi, naming the field; nothing is answered.** 2 QuestionStateStore.begin sets the in-progress flag; when it is already set throw QuestionInProgressException (409). 3 **A repeated key returns the first result with no second effect and no second answer is logged (IdempotencyInterceptor).** 4 Call ConversationPort.ask under FailClosedRunner.run. 5 ChatResultValidator.assertComplete and ChatAnswerMapper.toWindowAnswer (slice 15) map the result to the tenant's own wording and update the rude and outside counters. 6 AnswerRecordingService.afterAnswer (slice 7). 7 QuestionStateStore.finish. **8 When the chat or a check inside it fails or does not answer, return the tenant's try-again message (503); nothing unchecked is shown.** 9 Log nothing personal (MaskedLogger). | QuestionLimitsPolicy.assertLength, QuestionStateStore.begin, ConversationPort.ask, ChatResultValidator.assertComplete, ChatAnswerMapper.toWindowAnswer, AnswerRecordingService.afterAnswer, FailClosedRunner.run, MaskedLogger.log |

Sequence of a typed question:

```mermaid
sequenceDiagram
  participant B as Customer app
  participant G as Guards and pipe (EPIC-PLT-01)
  participant C as AskTextController
  participant Q as QuestionIntakeService
  participant P as ConversationPort (EPIC-CUS-05)
  participant M as ChatAnswerMapper
  participant R as AnswerRecordingService
  B->>G: POST ask text with Idempotency-Key
  G->>C: session, rate, key, fields ok
  C->>Q: askTyped(text, language)
  Q->>Q: assertLength, begin (409 if in progress)
  Q->>P: ask(question, language, limits)
  alt chat fails, late or incomplete
    P-->>Q: error
    Q-->>B: 503 with the tenant's try-again message
  else complete answer
    P-->>Q: answer
    Q->>M: toWindowAnswer
    M-->>Q: window answer, counters updated
    Q->>R: afterAnswer
    Q-->>B: answer (video, text, refusal or model answer)
  end
```

### Slice 4: A spoken question: turn it into text, then the same checks (US-CUS04-004)

Story: Platform takes a spoken question, turns it into text and checks it like a typed one. Type: BE. Size: High. Contracts owned: API-AST-04. Screens: CUS-10. Layer and phase: back end, phase 1.

No audio is kept (FR-025.3). The platform owns speech to text and text to speech with the tenant's keys; the chat component receives and returns text only (open point P-1 of the story file, TBD-CUS04-06). The listening limit is the tenant setting; the screen stops at it and the server checks it again.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-004-BE-01 | `backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.ts` | AskSpeechController: ask | US-CUS04-004 | API-AST-04 | new |
| ST-CUS04-004-BE-02 | `backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts` | AskSpeechRequestDto: (dto: clip, language, Idempotency-Key header) | US-CUS04-004 | API-AST-04 | new |
| ST-CUS04-004-BE-03 | `backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.ts` | AskSpeechResponseDto: (dto: recognised text, answer) | US-CUS04-004 | API-AST-04 | new |
| ST-CUS04-004-BE-04 | `backend/apps/customer-api/src/transformer/ask-speech.transformer.ts` | AskSpeechTransformer: toResponse | US-CUS04-004 | API-AST-04 | new |
| ST-CUS04-004-BE-05 | `backend/libs/assistant/src/services/speech-intake.service.ts` | SpeechIntakeService: ask | US-CUS04-004 | none | new |
| ST-CUS04-004-BE-06 | `backend/libs/assistant/src/policies/speech-clip.policy.ts` | SpeechClipPolicy: assertClip | US-CUS04-004 | none | new |
| ST-CUS04-004-BE-07 | `backend/libs/assistant/src/errors/speech-failed.exception.ts` | SpeechFailedException: (standard error with the try-again message) | US-CUS04-004 | none | new |
| ST-CUS04-004-IN-01 | `backend/tests/api/ask-speech.api.spec.ts` | AskSpeechApiSpec: run | US-CUS04-004 | API-AST-04 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AskSpeechController.ask | 1 Guards run first; the body size limit of the app answers 413 before the clip is read into memory. 2 IdempotencyInterceptor handles the key. 3 One call to SpeechIntakeService.ask. 4 Failures go to StandardErrorFilter. | SpeechIntakeService.ask, RequestLimitsPolicy.assertWithin, IdempotencyInterceptor.intercept, StandardErrorFilter.catch |
| SpeechIntakeService.ask | 1 **SpeechClipPolicy.assertClip checks the type by content (FileChecker.check), the length (30 seconds by default, the tenant's listening limit again on the server) and the size; a wrong clip is refused (422, or 413 for size) and is not kept.** 2 Send the clip to SpeechPort.toText (EPIC-CUS-05), which calls SpeechCallRunner.run (slice 16). **3 In a finally step ClipDisposer.dispose deletes the clip when the text is back or the call has failed, so no voice recording exists in storage, logs or backups.** 4 Pass the text to QuestionIntakeService.handleText. 5 Return the text and the answer. 6 A provider failure raises SpeechFailedException with the try-again message. | SpeechClipPolicy.assertClip, SpeechPort.toText, ClipDisposer.dispose, QuestionIntakeService.handleText, FileChecker.check |

### Slice 5: Signed, time-limited address of an answer video (US-CUS04-005)

Story: Platform gives a signed, time-limited address for an answer video. Type: BE. Size: Low. Contracts owned: API-AST-05. Screens: CUS-10. Layer and phase: back end, phase 1.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-005-BE-01 | `backend/apps/customer-api/src/controllers/assistant/answer-video.controller.ts` | AnswerVideoController: getAddress | US-CUS04-005 | API-AST-05 | new |
| ST-CUS04-005-BE-02 | `backend/apps/customer-api/src/dtos/assistant/answer-video-response.dto.ts` | AnswerVideoResponseDto: (dto: address, expires at) | US-CUS04-005 | API-AST-05 | new |
| ST-CUS04-005-BE-03 | `backend/apps/customer-api/src/transformer/answer-video.transformer.ts` | AnswerVideoTransformer: toResponse | US-CUS04-005 | API-AST-05 | new |
| ST-CUS04-005-BE-04 | `backend/libs/assistant/src/services/answer-video-signer.service.ts` | AnswerVideoSigner: sign | US-CUS04-005 | none | new |
| ST-CUS04-005-BE-05 | `backend/libs/assistant/src/ports/answer-video-source.port.ts` | AnswerVideoSourcePort: find | US-CUS04-005 | none | new |
| ST-CUS04-005-BE-06 | `backend/libs/assistant/src/ports/answer-video-source.fakes.ts` | InMemoryAnswerVideos: find, seed | US-CUS04-005 | none | new |
| ST-CUS04-005-BE-07 | `backend/libs/assistant/src/errors/video-not-found.exception.ts` | VideoNotFoundException: (404 standard error) | US-CUS04-005 | none | new |
| ST-CUS04-005-IN-01 | `backend/tests/api/answer-video.api.spec.ts` | AnswerVideoApiSpec: run | US-CUS04-005 | API-AST-05 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerVideoController.getAddress | 1 **Guards run first: no session is refused with the standard error and a security-log entry.** 2 StrictValidationPipe checks answerId. 3 One call to AnswerVideoSigner.sign. | AnswerVideoSigner.sign, RouteGuard.canActivate, SessionGuard.canActivate, StrictValidationPipe.transform |
| AnswerVideoSigner.sign | 1 **Find the answer's video inside the tenant (AnswerVideoSourcePort.find); an answer id of another tenant answers VideoNotFoundException (404) and returns no address.** 2 **Ask MediaAddressPort.signedAddress (LLD-EPIC-CUS-03) for an address with a short life; after it expires the video is not served (FileStore.get of EPIC-PLT-01).** 3 Return the address and its expiry. No video is a normal case, not a failure: the window reads the answer as text. | AnswerVideoSourcePort.find, MediaAddressPort.signedAddress, HmacSigner.sign, TenantContext.requireTenant |

### Slice 6: The tenant's waiting, refusal and error messages (US-CUS04-006)

Story: Platform gives the tenant's waiting, refusal and error messages in each language. Type: BE. Size: Medium. Contracts owned: API-AST-06. Screens: CUS-10. Layer and phase: back end, phase 1.

Default times are about 3, 8, 15 and 30 seconds (suggested, tenant settings). Default wording is the wording of the HF page (for example "Let me think about that.").

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-006-BE-01 | `backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.ts` | AssistantMessagesController: list | US-CUS04-006 | API-AST-06 | new |
| ST-CUS04-006-BE-02 | `backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts` | AssistantMessagesResponseDto: (dto: messages per language, times) | US-CUS04-006 | API-AST-06 | new |
| ST-CUS04-006-BE-03 | `backend/apps/customer-api/src/transformer/assistant-messages.transformer.ts` | AssistantMessagesTransformer: toResponse | US-CUS04-006 | API-AST-06 | new |
| ST-CUS04-006-BE-04 | `backend/libs/assistant/src/services/assistant-messages.service.ts` | AssistantMessagesService: read | US-CUS04-006 | none | new |
| ST-CUS04-006-BE-05 | `backend/libs/assistant/src/constants/standard-wording.ts` | StandardWording: (constant: default wording en, hi and times 3, 8, 15, 30 seconds) | US-CUS04-006 | none | new |
| ST-CUS04-006-BE-06 | `backend/libs/assistant/src/ports/tenant-messages.port.ts` | TenantMessagesPort: read | US-CUS04-006 | none | new |
| ST-CUS04-006-BE-07 | `backend/libs/assistant/src/ports/tenant-messages.fakes.ts` | InMemoryTenantMessages: read, seed | US-CUS04-006 | none | new |
| ST-CUS04-006-BE-08 | `backend/libs/assistant/src/errors/message-set-missing.exception.ts` | MessageSetMissingException: (signal: standard wording used) | US-CUS04-006 | none | new |
| ST-CUS04-006-IN-01 | `backend/tests/api/assistant-messages.api.spec.ts` | AssistantMessagesApiSpec: run | US-CUS04-006 | API-AST-06 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AssistantMessagesController.list | 1 **Guards run first (no session, refusal and log).** 2 One call to AssistantMessagesService.read. | AssistantMessagesService.read, RouteGuard.canActivate, SessionGuard.canActivate |
| AssistantMessagesService.read | 1 Read the tenant's messages and times through TenantMessagesPort.read (tenant only). 2 Fill every missing case from StandardWording; messages are never empty (a blank wording keeps the standard one). 3 Return both languages. | TenantMessagesPort.read, StandardWording, TenantContext.requireTenant |

### Slice 7: Record unanswered questions and the audit trail of answers (call site) (US-CUS04-007)

Story: Platform records unanswered questions and keeps an audit trail of answers. Type: BE. Size: Medium. Contracts owned: none. Screens: CUS-10. Layer and phase: back end, phase 1.

The two classes that write the record and the entry belong to EPIC-CUS-05 (US-CUS05-006, 007); this slice is the call site and the failure rule of the window. The list of unanswered questions for the content owner is phase 2 (TBD-CUS04-08).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-007-BE-01 | `backend/libs/assistant/src/services/answer-recording.service.ts` | AnswerRecordingService: afterAnswer | US-CUS04-007 | none | new |
| ST-CUS04-007-BE-02 | `backend/libs/assistant/src/errors/record-write.exception.ts` | RecordWriteException: (signal: alarm, answer still shown) | US-CUS04-007 | none | new |
| ST-CUS04-007-IN-01 | `backend/tests/api/answer-recording.api.spec.ts` | AnswerRecordingApiSpec: run | US-CUS04-007 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerRecordingService.afterAnswer | 1 When the answer has no approved match, call UnansweredQuestionRecorder.record (EPIC-CUS-05) with the question text; **the record holds no voice recording, name or mobile number: the text is masked before it is stored and every log line goes through LogMasker.mask.** 2 Call AssistantAnswerLog.append (EPIC-CUS-05): **one audit entry for each answer with the question, the answer version or model, the time and the result (AuditWriter of EPIC-PLT-01).** 3 When a write fails raise RecordWriteException, emit SecurityEventEmitter.emit (alarm) and let the answer still be shown. | UnansweredQuestionRecorder.record, AssistantAnswerLog.append, LogMasker.mask, AuditWriter.record, SecurityEventEmitter.emit |

### Slice 8: Ask button on every signed-in screen (US-CUS04-008)

Story: Customer taps the Ask button on any signed-in screen and comes back to the same place. Type: FE. Size: Medium. Contracts owned: none. Screens: CUS-10. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-008-FE-01 | `frontend/src/features/assistant/components/AskButton/AskButton.tsx` | AskButton: render, onTap | US-CUS04-008 | API-AST-01 | new |
| ST-CUS04-008-FE-02 | `frontend/src/features/assistant/hooks/useAssistantWindow.ts` | useAssistantWindow: useAssistantWindow | US-CUS04-008 | API-AST-01 | new |
| ST-CUS04-008-FE-03 | `frontend/src/features/assistant/hooks/assistant.keys.ts` | assistantKeys: all, window, questions, messages | US-CUS04-008 | none | new |
| ST-CUS04-008-FE-04 | `frontend/src/features/assistant/services/assistant-window.service.ts` | AssistantWindowClient: openWindow | US-CUS04-008 | API-AST-01 | new |
| ST-CUS04-008-FE-05 | `frontend/src/features/assistant/types/assistant.types.ts` | AssistantTypes: (types: WindowAnswer, Limits, Message) | US-CUS04-008 | none | new |
| ST-CUS04-008-FE-06 | `frontend/src/constants/addressMap.ts` | RoutesMap: (constant: assistant, assistant guide, review pages) | US-CUS04-008 | none | extend |
| ST-CUS04-008-FE-07 | `frontend/resources/{en,hi}/assistant-ask.ts` | AskButtonText: (text, both languages) | US-CUS04-008 | none | new |
| ST-CUS04-008-IN-01 | `frontend/tests/ux/ask-button.ux.spec.ts` | AskButtonUxSpec: run | US-CUS04-008 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-05, 06, 07, 08 Ask button | Round button with the assistant's picture and 'Ask <name>'; placed by the shell | AskButton (placed by CustomerShell, cited) |
| Hidden states | Hidden on consent, code and error screens and inside the window | AskButton (visible flag from the shell route) |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AskButton.onTap | 1 Open the window through useAssistantWindow (API-AST-01) with a new Idempotency-Key. 2 On success go to the window route and return to the same place on Close. **3 When the server refuses (session ended) the transcript is cleared and the session-ended screen of EPIC-CUS-02 is shown.** 4 When the window could not be opened show the tenant's try-again message. | useAssistantWindow, AssistantWindowClient.openWindow, SessionEnd, SessionEndedScreen |

### Slice 9: Expanded assistant card: transcript and the day's questions (US-CUS04-009)

Story: Customer reads the assistant card, the transcript and the day's questions. Type: FE. Size: Medium. Contracts owned: none. Screens: CUS-09. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-009-FE-01 | `frontend/src/app/(customer)/assistant/guide/page.tsx` | AssistantGuideRoute: default | US-CUS04-009 | none | new |
| ST-CUS04-009-FE-02 | `frontend/src/features/assistant/components/AssistantCard/AssistantCard.tsx` | AssistantCard: render | US-CUS04-009 | API-PRG-03 (read, EPIC-CUS-03) | new |
| ST-CUS04-009-FE-03 | `frontend/src/features/assistant/components/QuestionsToday/QuestionsToday.tsx` | QuestionsToday: render | US-CUS04-009 | none | new |
| ST-CUS04-009-FE-04 | `frontend/src/features/assistant/components/SoundSwitch/SoundSwitch.tsx` | SoundSwitch: render, onToggle | US-CUS04-009 | none | new |
| ST-CUS04-009-FE-05 | `frontend/src/features/assistant/components/UnavailableNotice/UnavailableNotice.tsx` | UnavailableNotice: render | US-CUS04-009 | none | new |
| ST-CUS04-009-FE-06 | `frontend/resources/{en,hi}/assistant-card.ts` | CardText: (text, both languages) | US-CUS04-009 | none | new |
| ST-CUS04-009-IN-01 | `frontend/tests/ux/assistant-card.ux.spec.ts` | AssistantCardUxSpec: run | US-CUS04-009 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-09 main | Guide for the lesson, Read aloud and Sound on, transcript lines, 'Your questions today', Ask a question and Close | AssistantCard, SoundSwitch, QuestionsToday |
| HF-CUS-09 speech not available, text only | Notice 'Speech is not available on this device', transcript lines | UnavailableNotice, AssistantCard |
| HF-CUS-09 no questions yet | 'No questions yet. Tap Ask a question.' | QuestionsToday (empty variant) |
| HF-CUS-09 Hindi transcript | Same card with the Hindi lesson text | AssistantCard with useText from `resources/hi` |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AssistantCard.render | 1 Read the lesson text lines through useLesson of EPIC-CUS-03 (the transcript is the lesson text read aloud). 2 Show every line through OutputEncoder.render (text, never markup). 3 On a phone show the smaller guide with the same behaviour (FR-023.4). 4 Ask a question opens the window. | useLesson, OutputEncoder.render, SoundSwitch.render, QuestionsToday.render |
| QuestionsToday.render | **List only the questions and answers of this customer's own session from the window's memory (TranscriptStore.listToday); nothing is read from the server and the list is cleared when the session ends.** | TranscriptStore.listToday, OutputEncoder.render |

### Slice 10: Avatar window: face, state line and controls (US-CUS04-010)

Story: Customer sees the avatar window with the face, the state line and the controls. Type: FE. Size: High. Contracts owned: none. Screens: CUS-10. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-010-FE-01 | `frontend/src/app/(customer)/assistant/page.tsx` | AssistantRoute: default | US-CUS04-010 | none | new |
| ST-CUS04-010-FE-02 | `frontend/src/features/assistant/components/ConversationWindow/ConversationWindow.tsx` | ConversationWindow: render, onClose, onNewChat | US-CUS04-010 | API-AST-01 | new |
| ST-CUS04-010-FE-03 | `frontend/src/features/assistant/components/AvatarStage/AvatarStage.tsx` | AvatarStage: render | US-CUS04-010 | none | new |
| ST-CUS04-010-FE-04 | `frontend/src/features/assistant/components/StateLine/StateLine.tsx` | StateLine: render | US-CUS04-010 | none | new |
| ST-CUS04-010-FE-05 | `frontend/src/features/assistant/components/WindowControls/WindowControls.tsx` | WindowControls: render | US-CUS04-010 | none | new |
| ST-CUS04-010-FE-06 | `frontend/src/features/assistant/components/Transcript/Transcript.tsx` | Transcript: render | US-CUS04-010 | none | new |
| ST-CUS04-010-FE-07 | `frontend/src/features/assistant/store/conversation.store.ts` | TranscriptStore: add, clear, listToday, setAvatarState | US-CUS04-010 | none | new |
| ST-CUS04-010-FE-08 | `frontend/src/features/assistant/utils/window-state-machine.ts` | WindowStateMachine: next, stateLabel | US-CUS04-010 | none | new |
| ST-CUS04-010-FE-09 | `frontend/resources/{en,hi}/assistant-window.ts` | WindowText: (text, both languages) | US-CUS04-010 | none | new |
| ST-CUS04-010-IN-01 | `frontend/tests/ux/avatar-window.ux.spec.ts` | AvatarWindowUxSpec: run | US-CUS04-010 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-10 first view | Header with the EN / Hindi switch, face (idle animation), label 'AI assistant', welcome message, first suggested questions, 'Guide and transcript' link, 'More questions (n)' button | ConversationWindow, AvatarStage, StateLine, Transcript, WindowControls |
| HF-CUS-10 answer finished | The answer text, related questions, Ask again and New chat | ConversationWindow, Transcript, WindowControls |
| HF-CUS-10 other states (23) | Drawn by slices 11 to 13 inside the same frame; the frame holds the idle animation and the answer video in the same place so nothing moves when they swap | AvatarStage, StateLine; WindowStateMachine holds the state |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConversationWindow.render | 1 Open from useAssistantWindow (AST-01). 2 AvatarStage keeps one frame for the idle animation and the answer video. 3 StateLine shows the label of the state from WindowStateMachine.stateLabel. 4 **Transcript shows every question and answer through OutputEncoder.render, as text only.** 5 Close and New chat call TranscriptStore.clear and release the microphone. | useAssistantWindow, WindowStateMachine.stateLabel, Transcript.render, TranscriptStore.clear, OutputEncoder.render |
| TranscriptStore.clear | **When the session ends (sign-out, idle time, administrator action) and the next assistant request is refused, clear the transcript and show the session-ended screen (EPIC-CUS-02).** | SessionEnd, SessionEndedScreen |

### Slice 11: Suggested questions, More questions and matching questions (US-CUS04-011)

Story: Customer taps a suggested question, searches More questions and sees matching ones. Type: FE. Size: Medium. Contracts owned: none. Screens: CUS-10. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-011-FE-01 | `frontend/src/features/assistant/components/FaqPicker/FaqPicker.tsx` | FaqPicker: render, onPick, onSearch | US-CUS04-011 | API-AST-02 | new |
| ST-CUS04-011-FE-02 | `frontend/src/features/assistant/components/RelatedQuestions/RelatedQuestions.tsx` | RelatedQuestions: render | US-CUS04-011 | none | new |
| ST-CUS04-011-FE-03 | `frontend/src/features/assistant/hooks/useFaqSearch.ts` | useFaqSearch: useFaqSearch | US-CUS04-011 | API-AST-02 | new |
| ST-CUS04-011-FE-04 | `frontend/src/features/assistant/services/faq.service.ts` | FaqClient: listQuestions | US-CUS04-011 | API-AST-02 | new |
| ST-CUS04-011-FE-05 | `frontend/resources/{en,hi}/assistant-questions.ts` | QuestionsText: (text, both languages) | US-CUS04-011 | none | new |
| ST-CUS04-011-IN-01 | `frontend/tests/ux/faq-picker.ux.spec.ts` | FaqPickerUxSpec: run | US-CUS04-011 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-10 suggested buttons | The first suggested questions as buttons | FaqPicker (first few) |
| HF-CUS-10 More questions list | Searchable, paged list; topics become a drop-down when there are many | FaqPicker (More questions), useFaqSearch |
| HF-CUS-10 matching under the box | Matching questions while the customer types | FaqPicker (matching) |
| HF-CUS-10 related after an answer | Related questions by topic | RelatedQuestions |
| HF-CUS-49 grows 4 to 400 | The list never scrolls sideways and never shows everything at once | FaqPicker fold and page |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| FaqPicker.render | 1 Show the first buttons from API-AST-01; More questions opens a paged list through useFaqSearch (limit at most 100, search at most 50 characters, as the server allows). 2 **Show every question through OutputEncoder.render as text, never markup.** 3 A failed list shows the tenant's try-again message. | useFaqSearch, FaqClient.listQuestions, OutputEncoder.render |

### Slice 12: Ask by typing or speaking; clear messages when the input cannot be used (US-CUS04-012)

Story: Customer asks by typing or speaking and is told clearly when the input cannot be used. Type: FE. Size: High. Contracts owned: none. Screens: CUS-10. Layer and phase: front end, phase 1 (customer).

The review aid under the HF window ("what the microphone hears") is a review tool and is not built.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-012-FE-01 | `frontend/src/features/assistant/components/AskBox/AskBox.tsx` | AskBox: render, onSubmit | US-CUS04-012 | API-AST-03 | new |
| ST-CUS04-012-FE-02 | `frontend/src/features/assistant/components/MicrophoneButton/MicrophoneButton.tsx` | MicrophoneButton: render, onPress | US-CUS04-012 | API-AST-04 | new |
| ST-CUS04-012-FE-03 | `frontend/src/features/assistant/hooks/useAsk.ts` | useAsk: useAsk | US-CUS04-012 | API-AST-03, API-AST-04 | new |
| ST-CUS04-012-FE-04 | `frontend/src/features/assistant/hooks/useVoiceCapture.ts` | useVoiceCapture: start, stop, release | US-CUS04-012 | none | new |
| ST-CUS04-012-FE-05 | `frontend/src/features/assistant/services/ask.service.ts` | AskClient: askText, askSpeech | US-CUS04-012 | API-AST-03, API-AST-04 | new |
| ST-CUS04-012-FE-06 | `frontend/src/features/assistant/schemas/askSchema.ts` | askSchema: (zod: text length from the window limits, language) | US-CUS04-012 | none | new |
| ST-CUS04-012-FE-07 | `frontend/resources/{en,hi}/assistant-input.ts` | InputText: (text, both languages) | US-CUS04-012 | none | new |
| ST-CUS04-012-IN-01 | `frontend/tests/ux/ask-input.ux.spec.ts` | AskInputUxSpec: run | US-CUS04-012 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-10 listening | Face listening, timer, Stop | MicrophoneButton, StateLine |
| HF-CUS-10 microphone blocked / no microphone / speech not clear | The avatar's message and typing stays available | MicrophoneButton, RefusalNotice (slice 13) |
| HF-CUS-10 empty / typed too long / spoken too long | The avatar's message; nothing is answered | AskBox, RefusalNotice |
| HF-CUS-10 another language or unreadable | The avatar's message | RefusalNotice |
| HF-CUS-10 voice time almost over | Count-down; the screen stops at the tenant limit and the server checks again | MicrophoneButton, StateLine |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AskBox.onSubmit | 1 Check the text against askSchema with the limits read from the window answer (never typed in the screen). **2 The server's refusal (422) names the field and the screen shows the avatar's message; nothing is answered.** 3 useAsk sends one Idempotency-Key for the action and disables sending until the answer arrives. 4 Echo the typed text through OutputEncoder.render. | askSchema, useAsk, AskClient.askText, StrictValidationPipe.transform, OutputEncoder.render |
| useVoiceCapture.release | Release the microphone on Close and on New chat; send the clip once to AskClient.askSpeech; stop at the listening limit. | AskClient.askSpeech |

### Slice 13: The answer: video, text, refusal or a waiting message in the avatar's words (US-CUS04-013)

Story: Customer gets the answer: video, text, refusal or a waiting message in the avatar's words. Type: FE. Size: High. Contracts owned: none. Screens: CUS-10. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-013-FE-01 | `frontend/src/features/assistant/components/AnswerBubble/AnswerBubble.tsx` | AnswerBubble: render | US-CUS04-013 | API-AST-03, API-AST-04 | new |
| ST-CUS04-013-FE-02 | `frontend/src/features/assistant/components/WaitingBubble/WaitingBubble.tsx` | WaitingBubble: render | US-CUS04-013 | API-AST-06 | new |
| ST-CUS04-013-FE-03 | `frontend/src/features/assistant/components/AnswerVideo/AnswerVideo.tsx` | AnswerVideo: render, onPlay, onBlocked | US-CUS04-013 | API-AST-05 | new |
| ST-CUS04-013-FE-04 | `frontend/src/features/assistant/components/RefusalNotice/RefusalNotice.tsx` | RefusalNotice: render | US-CUS04-013 | API-AST-06 | new |
| ST-CUS04-013-FE-05 | `frontend/src/features/assistant/hooks/useAnswerVideo.ts` | useAnswerVideo: useAnswerVideo | US-CUS04-013 | API-AST-05 | new |
| ST-CUS04-013-FE-06 | `frontend/src/features/assistant/hooks/useWaitingMessages.ts` | useWaitingMessages: useWaitingMessages | US-CUS04-013 | API-AST-06 | new |
| ST-CUS04-013-FE-07 | `frontend/src/features/assistant/services/answer.service.ts` | AnswerClient: getVideoAddress, getMessages | US-CUS04-013 | API-AST-05, API-AST-06 | new |
| ST-CUS04-013-FE-08 | `frontend/resources/{en,hi}/assistant-answer.ts` | AnswerText: (text, both languages) | US-CUS04-013 | none | new |
| ST-CUS04-013-IN-01 | `frontend/tests/ux/answer-states.ux.spec.ts` | AnswerStatesUxSpec: run | US-CUS04-013 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-10 thinking 3 s, 8 s, 15 s, 30 s | Waiting message of the tenant at each time | WaitingBubble, useWaitingMessages, StateLine |
| HF-CUS-10 answer video playing / finished / sound blocked | Video in the same frame; sound-blocked notice; related questions | AnswerVideo, AvatarStage, AnswerBubble |
| HF-CUS-10 language-model answer, no video | Text read aloud with the model label shown as on the HF page | AnswerBubble (model variant) |
| HF-CUS-10 outside the guardrails (typed, spoken, again and again), rude, needs a person | The tenant's refusal wording; the contact for a person | RefusalNotice |
| HF-CUS-10 video cannot be loaded / offline / too slow (30 s) | Text read aloud with a note; system messages | AnswerVideo (404 variant), RefusalNotice, StateMessage (cited) |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerBubble.render | **1 Show the question, the answer and the label through OutputEncoder.render: text only, never markup.** 2 For an approved answer show the label as on the HF page; for a model answer show the model label (TBD-CUS04-02). 3 Speak and show the same words in the customer's language. | OutputEncoder.render, WindowStateMachine.next |
| RefusalNotice.render | **1 When the server limits the question (429) or the chat did not answer (503) show only the tenant's try-again message from AST-06; nothing unchecked is shown.** 2 Pick the wording by the answer kind (outside, rude, empty, language, person). | AnswerClient.getMessages, RateLimitGuard.canActivate, FailClosedRunner.run |
| AnswerVideo.onPlay | 1 Ask AnswerClient.getVideoAddress for the signed address when the answer has a video id. 2 A 404 (no video) is a normal case: read the text aloud with a note. 3 Play in the same frame as the idle animation; a browser that blocks sound shows the sound-blocked notice. | useAnswerVideo, AnswerClient.getVideoAddress |

### Slice 14: Review pages: every window state and how the lists grow (US-CUS04-014)

Story: Reviewer opens the review pages of every window state and of how the lists grow. Type: FE. Size: Low. Contracts owned: none. Screens: CUS-47, CUS-49. Layer and phase: front end, review build only.

Review pages show sample content only. {blue}Suggested: a build flag keeps the `(review)` routes out of the customer build.{/blue}

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-014-FE-01 | `frontend/src/app/(review)/review/window-states/page.tsx` | WindowStatesRoute: default | US-CUS04-014 | none | new |
| ST-CUS04-014-FE-02 | `frontend/src/app/(review)/review/how-screens-grow/page.tsx` | GrowthRoute: default | US-CUS04-014 | none | new |
| ST-CUS04-014-FE-03 | `frontend/src/features/assistant/components/WindowStateCards/WindowStateCards.tsx` | WindowStateCards: render | US-CUS04-014 | none (fixed sample content) | new |
| ST-CUS04-014-FE-04 | `frontend/src/features/assistant/components/GrowthPreview/GrowthPreview.tsx` | GrowthPreview: render | US-CUS04-014 | none (fixed sample content) | new |
| ST-CUS04-014-IN-01 | `frontend/tests/ux/review-pages.ux.spec.ts` | ReviewPagesUxSpec: run | US-CUS04-014 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-47 every state | The window in each of its 25 states | WindowStateCards (one card per state, each exactly once) |
| HF-CUS-47 one card per state | A card for each state with its name | WindowStateCards |
| HF-CUS-49 questions 4 to 400 | The suggested-question area for 4, 10, 30, 100 and 400 questions on a phone and a kiosk | GrowthPreview, FaqPicker |
| HF-CUS-49 stages 3 to 15 | The stage list for 3, 6, 10 and 15 stages | GrowthPreview, StageList (EPIC-CUS-03, cited) |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| WindowStateCards.render | Draw each of the 25 states from the same `WindowStateMachine.stateLabel` list as the window, with fixed sample content and no customer data; the cards equal the 25 states, each once. The routes exist only in the review build. | WindowStateMachine.stateLabel |

### Slice 15: Platform side of the hand-off to the chat component (US-CUS04-015)

Story: Platform passes the question to the chat component and shows what it returns. Type: INT. Size: High. Contracts owned: none. Screens: CUS-10. Layer and phase: back end adapter, phase 1.

The chat's own matching, routing, prompts and guardrail logic are not built here. `ChatGatewayAdapter` (EPIC-CUS-05) is the one class that calls the chat. The chat receives text only; speech belongs to the platform (open point P-1 of the story file, TBD-CUS04-01, 02, 11).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-015-BE-01 | `backend/libs/assistant/src/interfaces/chat-answer.interface.ts` | ChatAnswer: (interface: text, video id or none, fallback flag, label, unanswered record) | US-CUS04-015 | none | new |
| ST-CUS04-015-BE-02 | `backend/libs/assistant/src/services/chat-result-validator.service.ts` | ChatResultValidator: assertComplete | US-CUS04-015 | none | new |
| ST-CUS04-015-BE-03 | `backend/libs/assistant/src/services/chat-answer-mapper.service.ts` | ChatAnswerMapper: toWindowAnswer | US-CUS04-015 | none | new |
| ST-CUS04-015-BE-04 | `backend/libs/assistant/src/errors/chat-unavailable.exception.ts` | ChatUnavailableException: (503 with the try-again message) | US-CUS04-015 | none | new |
| ST-CUS04-015-BE-05 | `backend/libs/assistant/src/errors/chat-answer-invalid.exception.ts` | ChatAnswerInvalidException: (nothing shown) | US-CUS04-015 | none | new |
| ST-CUS04-015-BE-06 | `backend/config/assistant-outside-calls.ts` | AssistantOutsideCalls: chatRule, speechRule, keyNames | US-CUS04-015 | none | new |
| ST-CUS04-015-IN-01 | `docs/foundation/threat-notes/THREAT-NOTE-assistant.md` | AssistantThreatNote: walkThrough | US-CUS04-015 | none (document) | new |
| ST-CUS04-015-IN-02 | `backend/tests/api/chat-handoff.api.spec.ts` | ChatHandoffApiSpec: run | US-CUS04-015 | API-AST-03 (stand-in chat) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ChatResultValidator.assertComplete | **1 Check that the answer has its text, video id or none, the fallback flag, the label and the record. 2 When a field is missing throw ChatAnswerInvalidException: nothing is shown and the tenant's try-again message is returned (fail closed through FailClosedRunner.run).** | FailClosedRunner.run |
| ChatAnswerMapper.toWindowAnswer | 1 Map the kind of the answer (approved answer, model answer, outside, rude, empty, language, person) to the tenant's message key (AssistantMessagesService.read) and never to the chat's own wording. 2 Update the rude and outside counters (QuestionStateStore.countRude, countOutside). 3 Pass the unanswered record to AnswerRecordingService (slice 7). | AssistantMessagesService.read, QuestionStateStore.countRude, QuestionStateStore.countOutside |
| AssistantOutsideCalls.chatRule | **Give the target name, the time limit and the number of tries for the chat call: the adapter calls OutsideCallClient.call with a name from OutsideAddresses, so the call times out, backs off (RetryPolicy, CircuitBreaker) and stops after the stated number; no provider or internal detail reaches the customer.** | OutsideCallClient.call, AddressAllowList.assertAllowed, RetryPolicy.nextDelay, CircuitBreaker.allow |
| AssistantOutsideCalls.keyNames | **Name the keys of the chat and the speech service; the values are read only from the key service (KeyServicePort.getKey), never from the repository, logs or responses.** | KeyServicePort.getKey, EnvSchema.parse |
| AssistantThreatNote.walkThrough | **One short note from ThreatNoteTemplate for the assistant: abuse cases (prompt injection, flooding, personal data in questions) and the control that answers each (guardrails on typed and spoken input, rate limit, masking, fail-closed hand-off).** | ThreatNoteTemplate |

### Slice 16: Platform side of the speech call: keys, limits and no recording (US-CUS04-016)

Story: Platform turns speech into text with the tenant's speech service and keeps no recording. Type: INT. Size: Medium. Contracts owned: none. Screens: CUS-10. Layer and phase: back end adapter, phase 1.

The provider is chosen and paid for by the tenant with its keys (FR-025.2). The platform owns speech to text and text to speech. `SpeechAdapter` in `libs/assistant` (EPIC-CUS-05) delegates to `SpeechCallRunner`; the provider adapters under `libs/speech/src/adapters/` follow structure rule T3 and are written by EPIC-CUS-05 and the integrations epic.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS04-016-BE-01 | `backend/libs/speech/src/services/speech-call-runner.service.ts` | SpeechCallRunner: run | US-CUS04-016 | none | new |
| ST-CUS04-016-BE-02 | `backend/libs/speech/src/services/clip-disposer.service.ts` | ClipDisposer: dispose | US-CUS04-016 | none | new |
| ST-CUS04-016-BE-03 | `backend/libs/speech/src/errors/provider-failed.exception.ts` | ProviderFailedException: (standard error and the try-again message) | US-CUS04-016 | none | new |
| ST-CUS04-016-IN-01 | `backend/tests/api/speech-call.api.spec.ts` | SpeechCallApiSpec: run | US-CUS04-016 | API-AST-04 (stand-in provider) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SpeechCallRunner.run | 1 **Read the tenant's provider key from KeyServicePort.getKey; the key is never in the repository, logs or responses.** 2 Call the provider through OutsideCallClient.call with the time limit of AssistantOutsideCalls.speechRule. 3 **In a finally step call ClipDisposer.dispose.** 4 Return the text; **log nothing personal (MaskedLogger, LogMasker.mask)**. 5 A provider error or timeout raises ProviderFailedException. | KeyServicePort.getKey, OutsideCallClient.call, ClipDisposer.dispose, MaskedLogger.log, LogMasker.mask |
| ClipDisposer.dispose | **Delete the clip (memory buffer or temporary file) when the text is back or the call has failed, so no voice recording exists in storage, logs or backups; write a count only, never the content.** | none |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-AST-01 POST /assistant/window | US-CUS04-001 | AssistantWindowController, AssistantWindowService (slice 1); used by US-CUS04-008, 010, 012. |
| API-AST-02 GET /assistant/questions | US-CUS04-002 | SuggestedQuestionController (slice 2); used by US-CUS04-011. |
| API-AST-03 POST /assistant/ask/text | US-CUS04-003 | AskTextController, QuestionIntakeService (slice 3); used by US-CUS04-012, 013. |
| API-AST-04 POST /assistant/ask/speech | US-CUS04-004 | AskSpeechController, SpeechIntakeService (slice 4); used by US-CUS04-012. |
| API-AST-05 GET /assistant/answers/{answerId}/video | US-CUS04-005 | AnswerVideoController, AnswerVideoSigner (slice 5); used by US-CUS04-013. |
| API-AST-06 GET /assistant/messages | US-CUS04-006 | AssistantMessagesController (slice 6); used by US-CUS04-013. |
| API-PRG-03 lesson read | US-CUS03-003 (EPIC-CUS-03) | Used, not owned: the transcript lines of the expanded card. |
| Hand-off to the chat component (no contract file) | EPIC-CUS-05 (US-CUS05-005) | {blue}The platform side of the hand-off is `ConversationPort` and `ChatGatewayAdapter` there; the shape of the answer (`ChatAnswer`) is fixed here in slice 15 (TBD-CUS04-01).{/blue} |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10; one row for each story and criterion. All 18 criteria of the stories are here. The security controls of the platform are not written again: the last column names the class of EPIC-PLT-01 that gives the control, and the class and sub-task of the row are the ones of this epic that call or configure it. Codes with no control in this epic are shown as N/A with the reason.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | The card lists only this customer's own session questions | US-CUS04-009 | QuestionsToday.render | ST-CUS04-009-FE-03 | AC-SEC-CUS-09-01 | Reuse SessionGuard (LLD-EPIC-PLT-01); the list is memory of this session only |
| A01 | Every assistant operation is refused without a customer session, and the refusal is logged | US-CUS04-001 | AssistantWindowController.open | ST-CUS04-001-BE-01 | AC-SEC-CUS-10-01 | Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01) |
| A01 | A video address is refused without a customer session | US-CUS04-005 | AnswerVideoController.getAddress | ST-CUS04-005-BE-01 | AC-SEC-CUS-10-01 | Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01) |
| A01 | The message set is refused without a customer session | US-CUS04-006 | AssistantMessagesController.list | ST-CUS04-006-BE-01 | AC-SEC-CUS-10-01 | Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01) |
| A01 | Another tenant's question or video address is never returned | US-CUS04-001 | AssistantWindowService.open | ST-CUS04-001-BE-05 | AC-SEC-CUS-10-02 | Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01) |
| A01 | The question list is read inside the caller's tenant only | US-CUS04-002 | SuggestedQuestionService.page | ST-CUS04-002-BE-05 | AC-SEC-CUS-10-02 | Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01) |
| A01 | An answer id of another tenant returns no address | US-CUS04-005 | AnswerVideoSigner.sign | ST-CUS04-005-BE-04 | AC-SEC-CUS-10-02 | Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01) |
| A01 | The video address is signed and time-limited; after expiry the video is not served | US-CUS04-005 | AnswerVideoSigner.sign | ST-CUS04-005-BE-04 | AC-SEC-CUS-10-10 | Reuse HmacSigner, FileStore (LLD-EPIC-PLT-01) |
| A02 | Chat and speech keys are read from the key service only | US-CUS04-015 | AssistantOutsideCalls.keyNames | ST-CUS04-015-BE-06 | AC-SEC-CUS-04-X-02 | Reuse KeyServicePort, EnvSchema (LLD-EPIC-PLT-01) |
| A02 | The speech key is read from the key service only | US-CUS04-016 | SpeechCallRunner.run | ST-CUS04-016-BE-01 | AC-SEC-CUS-04-X-02 | Reuse KeyServicePort (LLD-EPIC-PLT-01) |
| A02 | The clip is deleted when the text is back or the call has failed | US-CUS04-004 | SpeechIntakeService.ask | ST-CUS04-004-BE-05 | AC-SEC-CUS-04-X-03 | New (epic-specific clip disposal, ClipDisposer of slice 16; action: add to platform) |
| A02 | The clip is deleted after the call | US-CUS04-016 | ClipDisposer.dispose | ST-CUS04-016-BE-02 | AC-SEC-CUS-04-X-03 | New (epic-specific clip disposal; action: add to platform) |
| A02 | No voice, name or mobile number is stored with the unanswered question; log lines are masked | US-CUS04-007 | AnswerRecordingService.afterAnswer | ST-CUS04-007-BE-01 | AC-SEC-CUS-10-12 | Reuse LogMasker, MaskedLogger (LLD-EPIC-PLT-01) |
| A02 | No voice recording, name or number is stored; log lines are masked | US-CUS04-016 | SpeechCallRunner.run | ST-CUS04-016-BE-01 | AC-SEC-CUS-10-12 | Reuse LogMasker, MaskedLogger (LLD-EPIC-PLT-01) |
| A03 | An empty, too long or wrong-language question is refused naming the field | US-CUS04-003 | QuestionLimitsPolicy.assertLength | ST-CUS04-003-BE-07 | AC-SEC-CUS-10-03 | Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01) |
| A03 | The server's refusal of an empty or long question is shown as the avatar's message | US-CUS04-012 | AskBox.onSubmit | ST-CUS04-012-FE-01 | AC-SEC-CUS-10-03 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A03 | Questions and answers in the transcript are shown as text; script does not run | US-CUS04-010 | Transcript.render | ST-CUS04-010-FE-06 | AC-SEC-CUS-10-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A typed question that holds markup is shown as text | US-CUS04-012 | AskBox.onSubmit | ST-CUS04-012-FE-01 | AC-SEC-CUS-10-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A spoken or typed question or an answer with markup is shown as text | US-CUS04-013 | AnswerBubble.render | ST-CUS04-013-FE-01 | AC-SEC-CUS-10-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A clip of the wrong type, too long or too large is refused and not kept | US-CUS04-004 | SpeechClipPolicy.assertClip | ST-CUS04-004-BE-06 | AC-SEC-CUS-10-05 | Reuse FileChecker, RequestLimitsPolicy (LLD-EPIC-PLT-01) |
| A04 | A threat note for the assistant exists with the control for each abuse case | US-CUS04-015 | AssistantThreatNote.walkThrough | ST-CUS04-015-IN-01 | AC-SEC-CUS-04-X-01 | Reuse ThreatNoteTemplate (LLD-EPIC-PLT-01) |
| A04 | The same question with the same key has no second effect and no second log | US-CUS04-003 | QuestionIntakeService.handleText | ST-CUS04-003-BE-05 | AC-SEC-CUS-10-06 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | Questions above the stated rate in a minute are limited | US-CUS04-003 | AskTextController.ask | ST-CUS04-003-BE-01 | AC-SEC-CUS-10-07 | Reuse RateLimitGuard (LLD-EPIC-PLT-01) |
| A04 | A limited question shows the tenant's try-again message | US-CUS04-013 | RefusalNotice.render | ST-CUS04-013-FE-04 | AC-SEC-CUS-10-07 | Reuse RateLimitGuard (LLD-EPIC-PLT-01) |
| A04 | When the chat fails or does not answer, nothing unchecked is shown; the try-again message is returned | US-CUS04-003 | QuestionIntakeService.handleText | ST-CUS04-003-BE-05 | AC-SEC-CUS-10-08 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A04 | A chat failure shows the tenant's try-again message and nothing unchecked | US-CUS04-013 | RefusalNotice.render | ST-CUS04-013-FE-04 | AC-SEC-CUS-10-08 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A04 | An incomplete chat answer shows nothing and returns the try-again message | US-CUS04-015 | ChatResultValidator.assertComplete | ST-CUS04-015-BE-02 | AC-SEC-CUS-10-08 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A05 | A failure answers with the standard body, no stack, provider name or path | US-CUS04-001 | AssistantWindowController.open | ST-CUS04-001-BE-01 | AC-SEC-CUS-10-14 | Reuse StandardErrorFilter (LLD-EPIC-PLT-01) |
| A05 | A failure answers with the standard body | US-CUS04-002 | SuggestedQuestionController.list | ST-CUS04-002-BE-01 | AC-SEC-CUS-10-14 | Reuse StandardErrorFilter (LLD-EPIC-PLT-01) |
| A05 | A failure answers with the standard body | US-CUS04-003 | AskTextController.ask | ST-CUS04-003-BE-01 | AC-SEC-CUS-10-14 | Reuse StandardErrorFilter (LLD-EPIC-PLT-01) |
| A07 | When the session ends the next request is refused and the screen shows the session-ended screen | US-CUS04-008 | AskButton.onTap | ST-CUS04-008-FE-01 | AC-SEC-CUS-10-11 | Reuse SessionEnd, SessionGuard (LLD-EPIC-PLT-01) |
| A07 | When the session ends the transcript is cleared | US-CUS04-010 | TranscriptStore.clear | ST-CUS04-010-FE-07 | AC-SEC-CUS-10-11 | Reuse SessionEnd (LLD-EPIC-PLT-01) |
| A09 | Each answer writes an audit entry with question, answer version or model, time and result | US-CUS04-007 | AnswerRecordingService.afterAnswer | ST-CUS04-007-BE-01 | AC-SEC-CUS-10-13 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A10 | The chat call times out, backs off and stops after a stated number of tries; no provider detail reaches the customer | US-CUS04-015 | AssistantOutsideCalls.chatRule | ST-CUS04-015-BE-06 | AC-SEC-CUS-10-09 | Reuse OutsideCallClient, AddressAllowList, RetryPolicy, CircuitBreaker (LLD-EPIC-PLT-01) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable here: this epic adds no new third-party package; the dependency and version gates are those of EPIC-PLT-01. The speech and chat providers are reached over HTTP through the outside-call client, not through a provider package |
| A08 | Integrity of files, updates and data in transit between parts | none | N/A | none | none | Not applicable here: this epic stores and accepts no file; the answer videos are checked and signed by the file service (EPIC-CNT-01, EPIC-CNT-04) and a voice clip is deleted after one call; the signed-call check of the chat is in EPIC-CUS-05 |

The classes in the last column belong to the LLD of EPIC-PLT-01 (section 3 there, the table Platform security classes). The one control written here is the clip disposal rule (`ClipDisposer`, rows New): the platform does not give it and the integrations epic needs it for every speech provider, so it is listed with the action "add to platform". A criterion that appears in a back-end story and again in a front-end story has one row for each, because each story proves a different place (the server refuses; the screen shows the refusal). The chat component's own checks (prompt injection, output check) are the chat team's; the platform side keeps the call safe and shows nothing unchecked.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Conversation port, chat adapter, speech port and adapter, unanswered recorder, answer log, assistant settings | Confirmed, LLD-EPIC-CUS-05 written (ST-CUS05-005-BE-01, ST-CUS05-003-BE-01, ST-CUS05-006-BE-06, ST-CUS05-007-BE-04) | Slices 1, 3, 4, 7, 15, 16 | `ConversationPort.ask`, `SpeechPort.toText`, `UnansweredQuestionRecorder.record`, `AssistantAnswerLog.append`, `TenantSettingsReader.assistant` (through `AssistantSettingsPort`) | Stubs of the same ports in tests; `InMemoryAssistantSettings` |
| Chat component | TBD-Future, TBD-CUS04-01 (separate code base) | Slices 3, 15 | Only through `ConversationPort` | A stand-in chat in `ChatHandoffApiSpec` |
| Approved questions with video, answer video record, shown-first list | Confirmed, LLD-EPIC-CNT-03 (ST-CNT03-002-BE-02) and LLD-EPIC-CNT-04 (ST-CNT04-003-BE-02, ST-CNT04-004-BE-03) written | Slices 1, 2, 5 | `ApprovedQuestionSourcePort`, `AnswerVideoSourcePort` | `InMemoryApprovedQuestions`, `InMemoryAnswerVideos` |
| Tenant waiting, refusal and error wording, times | Confirmed epic, LLD exists (EPIC-TEN-01); admin screens phase 2 | Slice 6 | `TenantMessagesPort` | `InMemoryTenantMessages` with the standard wording |
| Signed address for a file | Confirmed (EPIC-CUS-03 port, EPIC-CNT-01 service) | Slice 5 | `MediaAddressPort.signedAddress` | `FakeMediaAddress` |
| Speech service of the tenant | External, confirmed; provider awaiting customer input (TBD-CUS04-06) | Slices 4, 16 | `SpeechCallRunner` through `OutsideCallClient` | A stand-in provider in tests |
| Unanswered-question list for the content owner | TBD-Future, TBD-CUS04-08 (admin epics, phase 2) | Slice 7 | Reads the records written through EPIC-CUS-05 | none; the records are only kept |
| Lesson text for the transcript | Confirmed (EPIC-CUS-03) | Slice 9 | `useLesson` through the `programme` feature door | A fixed array of lines |
| Session end, session-ended screen, offline and failure cards | Confirmed (LLD-EPIC-PLT-01, LLD-EPIC-CUS-02 written) | Slices 8, 10, 13 | `SessionEnd`, `SessionEndedScreen`, `StateMessage` | Plain message boxes |
| Platform security classes | Confirmed, LLD-EPIC-PLT-01 | All slices | Section 7a names each | Stand-ins of that LLD |

### 8.2 What other epics need from this one

EPIC-CUS-05 uses `ChatAnswer` (shape of the chat answer), `AssistantOutsideCalls` (call rules and key names), `SpeechCallRunner` and `ClipDisposer` (speech call), and the exceptions `ChatUnavailableException` and `ChatAnswerInvalidException`. EPIC-CUS-03 opens `AssistantCard` and the window from `GuideCardSlot`. The integrations epic (EPIC-INT-02) reuses `SpeechCallRunner` and `ClipDisposer` for any speech provider. Reports (EPIC-DLR-01) read the unanswered records written through slice 7. The class names and methods of section 3.4 are fixed once this LLD is accepted.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| EPIC-CUS-05 and this epic name the same classes (`ChatGatewayAdapter`, `SpeechPort`, `UnansweredQuestionRecorder`, `AssistantAnswerLog`) | Two versions of one class | This LLD writes only the window-side classes and cites the others; the owner confirms the split (P-1) |
| The chat answer shape is not yet fixed by the chat team (TBD-CUS04-01, 02) | Fields differ at integration | `ChatAnswer` and `ChatResultValidator` fail closed on a missing field; the contract test runs against the stand-in chat |
| A question in progress flag is kept in the cache | A lost flag allows two answers at once | The flag expires with the session and the idempotency key already stops a repeat; the flag is a second line of defence |
| 25 window states in one frame | A state is missed or two states clash | `WindowStateMachine` holds all 25 in one table; the review page draws the same table (slice 14) |
| Voice clip in memory while a slow provider answers | Memory use under load | Clip size and length are limited before the read (slice 4); the finally step always deletes |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Ports and stand-ins, settings read, default character | 1, 6 | EPIC-PLT-01 classes; EPIC-CUS-05 settings port |
| 2 | Window open, suggested questions, messages | 1, 2, 6 | step 1 |
| 3 | Chat answer shape, validator, mapper, call rules, threat note | 15 | step 1 |
| 4 | Speech call runner and clip disposer | 16 | step 1 |
| 5 | Typed question intake and counters | 3, 7 | steps 2, 3; ConversationPort of EPIC-CUS-05 |
| 6 | Spoken question intake | 4 | steps 4, 5 |
| 7 | Answer video address | 5 | step 1; MediaAddressPort of EPIC-CUS-03 |
| 8 | Window frame, transcript store, state machine, Ask button | 8, 10 | step 2 |
| 9 | Suggested questions, input, answer states | 11, 12, 13 | steps 5, 6, 7, 8 |
| 10 | Expanded card | 9 | step 8; lesson text of EPIC-CUS-03 |
| 11 | Review pages | 14 | steps 8, 9 |

## 10. Test plan summary

Counted from the stories: 16 stories, 134 acceptance criteria, of which 18 different ones are security criteria (AC-SEC). The security tests (S) come one per control row of section 7a (34).

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class (back end) and `*.test.tsx` beside the component (front end) | 73 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 38 (one per contract operation and one per documented error code) | same |
| Contract (C) | contract test against the files in `docs/openapi` | 6 (one per owned contract) | same |
| Security (S) | tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy`, header and text-display tests | 34 (one per control row) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 6 journeys: open the window and tap a suggested question; type a question and get an approved answer video; speak a question with a stand-in speech service; outside question refused with the tenant's wording; chat does not answer and the try-again message shows; session ends while the window is open | same |
| UX | Playwright and axe, `frontend/tests/ux`, one per HF screen and state | 9: HF-CUS-09 main; HF-CUS-09 speech not available; HF-CUS-09 no questions yet; HF-CUS-09 Hindi transcript; HF-CUS-10 first view and the 24 other states (25 in all); HF-CUS-47 every state; HF-CUS-47 one card per state; HF-CUS-49 questions 4 to 400; HF-CUS-49 stages 3 to 15 | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF-09 and WF-10 (assistant card and window) and IT journeys with the chat component and the speech service; counted by EPIC-CUS-05 and the owning journeys | - |

{blue}The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed here by name once their skills exist: O: one per security criterion; N: one per refusal row of the steps tables (outside, rude, empty, language, too long, in progress); F: ask-text rate, speech clip memory, 25-state window{/blue}

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Both EPIC-CUS-04 (US-CUS04-007, 015, 016) and EPIC-CUS-05 (US-CUS05-003 to 007) name `ChatGatewayAdapter`, `SpeechPort`/`SpeechAdapter`, `UnansweredQuestionRecorder` and `AssistantAnswerLog` | {blue}EPIC-CUS-05 owns these classes (it is the assistant-engine epic); this epic writes the window-side call sites, checks and call rules; `SpeechAdapter` delegates to `SpeechCallRunner`. The owner confirms{/blue} |
| P-2 | `ChatUnavailableException` is defined here (slice 15) but thrown by the adapter of EPIC-CUS-05 | Accept; EPIC-CUS-05 cites it |
| P-3 | Who owns the speech provider adapters (`libs/speech/src/adapters/`) | {blue}EPIC-CUS-05 for the first provider, the integrations epic for the rest; the runner of this epic is the one door{/blue} |
| P-4 | The answer label for a model answer (TBD-CUS04-02) and the Hinglish rule (TBD-CUS04-05) | Show as on the HF page; accept Hinglish as typed text under en or hi |
| P-5 | Rude and outside counters kept in the cache per session, not in a table | {blue}Accept; they are not needed after the session ends{/blue} |
| P-6 | Review pages in a route group `(review)` outside the customer build | {blue}Add the group to rule F16 and a build flag at the next structure version{/blue} |
| P-7 | `useLesson` of EPIC-CUS-03 must be exported through the `programme` feature door for the card | Ask the CUS-03 owner to export it |
| P-8 | Folder of the customer text and the UX tests: the structure document says `src/resources` and `tests/ux`; the scaffold has `resources` and `tests/accessibility` | {blue}Follow the scaffold for text; keep `tests/ux` and rename the empty scaffold folder at project set-up{/blue} |
| P-9 | The live voice gateway (`apps/voice-gateway`) | Not built; one question per request through `customer-api`; decided at the HLD |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 30 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S19 | 28 Dec 2026 | Two ports for EPIC-CUS-05, audit entry and masking decisions (see "Changed on 28 Dec 2026 (S19)") |
| 0.1 rev. S20 | 29 Dec 2026 | Typed and spoken questions built against stand-ins for chat and speech (see "Changed on 29 Dec 2026 (S20)") |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |

**Changed on 28 Dec 2026 (S19).**

- **Two ports for the classes of EPIC-CUS-05.** `UnansweredQuestionPort` (`record`) and `AnswerLogPort` (`append`), with `InMemoryUnansweredQuestions` and `InMemoryAnswerLog`, in `backend/libs/assistant/src/ports/`. They let `AnswerRecordingService` be built before US-CUS05-006 and 007 (sprint S23).
- **The audit entry is written by AnswerRecordingService** through AuditWriter. When US-CUS05-007 builds `AssistantAnswerLog.append`, it must not write a second entry for the same answer, or this call is removed then.
- **Personal details.** The service removes mobile and other long numbers, e-mail addresses and the customer's own name. Names of other people are removed only by `FreeTextMasker` of US-CUS05-006.
- **No tenant message set.** `MessageSetMissingException` is caught inside `AssistantMessagesService`: the standard wording is returned and an alarm is raised, so API-AST-06 does not answer 404 (story: "the standard wording of the platform is used").
- **Message cases** are the keys of `StandardWording` (mock-up HF-CUS-10); a wording over 500 characters keeps the standard one.

**Changed on 29 Dec 2026 (S20).**

| Item | Change | Why |
|---|---|---|
| `ConversationPort`, `InMemoryConversation` (libs/assistant), `SpeechPort`, `InMemorySpeech`, `AudioClip` (libs/speech) | Written in S20 as ports and stand-ins; `ChatGatewayAdapter` and `SpeechAdapter` stay with EPIC-CUS-05 | Owner, 29 Dec 2026 |
| `QuestionRefusedException`, `ClipRefusedException` | New | A refusal names the field and repeats nothing typed |
| Empty text | An empty string is refused (422). A box with only blanks answers kind `empty` without calling the chat | AC-SEC-CUS-10-03 and TC-CUS04-003-J03 both hold |
| Other script, marks only | The platform answers `wrong-language` or `unreadable` itself; the chat is not called | TC-CUS04-003-J04 |
| Clip type and length | `SpeechClipPolicy` reads the type from the first bytes itself; `FileChecker` knows no sound types. The length is read from WAV only; for WebM, Ogg, MP4 and MP3 the size limit (100,000 bytes for each allowed second, at most 6 MB) bounds the clip | No reliable length in those headers without a new package |
| `AssistantAnswer` of API-AST-03 and 04 | Two optional fields: `suggestions` (questions to tap after too many outside or rude messages) and, for API-AST-04, `question` (the words heard) | TC-CUS04-003-J06, J07, C04 |
| Session of the question state | Tenant and customer (the verified caller carries no session id) | |
| `CachePort.delete` | New method (platform, EPIC-PLT-01) | The in-progress mark must be cleared, and outside questions are counted in a row |
| Language of a spoken question | Hindi when the words are in Devanagari, else English | API-AST-04 has no language field |
| `AssistantModule` | Now provides `AssistantMessagesService` (it exported it without providing it since S19, so the module could not start) and the two intake services | Found by the new module test |
| Unit tests | Grouped as `question-rules.spec.ts`, `speech-call.spec.ts` and `assistant-outside-calls.spec.ts` in place of one spec file for each class | |
