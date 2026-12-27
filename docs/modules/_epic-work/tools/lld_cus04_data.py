# -*- coding: utf-8 -*-
"""Data of the EPIC-CUS-04 LLD (avatar card and conversation window). Read by build_lld_cus04.py through lld_cus0304_lib.py."""

EPIC_ID = "EPIC-CUS-04"
EPIC_SHORT = "CUS04"
TITLE = "Avatar card and conversation window"
VERSION = "0.1"
DATE = "30 Dec 2026"
STORIES_PATH = "docs/modules/CUS/stories/EPIC-CUS-04-avatar-card-window/stories.json"
OUT = "docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md"

BE = "backend/"
FE = "frontend/src/"
API = BE + "apps/customer-api/src/"
AST = BE + "libs/assistant/src/"
SPE = BE + "libs/speech/src/"
FA = FE + "features/assistant/"


def R(path, cls, meths, kind="BE", use="", ext=False, contract="none"):
    return (path, cls, meths, kind, use, ext, contract)


SCREENS_TEXT = "CUS-09 Assistant card expanded (4 states), CUS-10 Avatar conversation window (25 states), CUS-47 and CUS-49 review pages (build for reviewers only)"

PURPOSE = ("This is the Low-Level Design of **EPIC-CUS-04**. It designs the customer side of the assistant: the six operations that open the conversation window, list suggested questions, take a typed or spoken question, "
           "give a signed address for an answer video and give the tenant's waiting, refusal and error messages; the call sites of the answer record and audit entry; the platform side of the hand-off to the chat component and to the speech service; "
           "and the screens (Ask button, expanded assistant card, avatar window with its 25 states, suggested questions, input, answer states, and two review pages). "
           "The chat component is **another code base**: this epic builds only the platform-side adapters and the window. The engine classes that belong to the assistant-engine epic (EPIC-CUS-05) are cited, not rewritten. The security controls of the platform are reused from the LLD of EPIC-PLT-01.")

APPROACH = [
    "**Reuse first.** The back end is an empty skeleton. The platform classes of EPIC-PLT-01 (guards, validation, idempotency, rate limit, fail-closed runner, outside-call client, key service, audit, masking, error body) are cited by name; this LLD writes only what is specific to the window.",
    "**The chat is another code base (rule B18).** The platform reaches it only through `ConversationPort` and its adapter, both written by EPIC-CUS-05. This epic adds the window side: the intake of a question, the check of what comes back, the mapping to the tenant's own wording, and the call rules.",
    "**One owner per class.** The classes that EPIC-CUS-05 owns (`ChatGatewayAdapter`, `SpeechPort`, `SpeechAdapter`, `UnansweredQuestionRecorder`, `AssistantAnswerLog`) are written once there. The stories of this epic that name the same classes (US-CUS04-007, 015, 016) are given the call sites, checks and call rules that belong to the window, and the decision is listed for the owner (section 11, P-1).",
    "**Thin controllers, small classes.** One controller per contract with one service call (B4, folder `controllers/assistant/` by B15). Classes stay within 250 lines and methods within 30.",
    "**Text, never markup.** Every question, answer, message and name is shown through `OutputEncoder`; the avatar speaks the tenant's wording read from the server, never wording written in a component (F19, F20).",
    "**Nothing unchecked is shown.** When the chat or a check inside it fails, does not answer, or returns an incomplete answer, the window shows the tenant's try-again message and nothing else (fail closed).",
    "**No recording is kept.** A voice clip lives in memory for one call and is deleted when the text is back or the call has failed (FR-025.3).",
    "**Assume, never block.** Approved questions, videos, tenant messages and settings belong to other epics; each is reached through a named port with a stand-in. Phase 2 admin screens are not in this epic.",
    "**Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.",
]

REG_SRC = [
    ("backend/libs/assistant (`src/index.ts`, `src/module.ts`)", "Empty export and empty module; listed in `structure.config.json` (domain layer)", "Keep, extend", "Home of the window, intake and recording call-site classes; folders `services policies ports errors interfaces constants` are added as files arrive"),
    ("backend/libs/speech (`src/index.ts`, `src/module.ts`)", "Empty export and empty module (technical layer)", "Keep, extend", "Two small classes for a speech call: `SpeechCallRunner` and `ClipDisposer`; the provider adapters and factory of structure rule T3 are written by EPIC-CUS-05 and the integrations epic"),
    ("backend/libs/language-model", "Empty module", "Keep, not touched", "The language model sits behind the chat component; this epic never calls it"),
    ("backend/libs/audit, observability, common, security, core, infrastructure, database, messaging", "Empty modules, filled by EPIC-PLT-01", "Keep", "Used through the platform classes; nothing is added here"),
    ("backend/apps/customer-api (`main.ts`, `module.ts`, folders with `.gitkeep`)", "Empty app", "Keep, extend", "Adds `controllers/assistant/` (six controllers), `dtos/assistant/`, transformers; each `.gitkeep` goes when its first file arrives (G5)"),
    ("backend/apps/voice-gateway", "Planned app with empty `main.ts` and `module.ts`", "Keep, not used", "One question is answered per request through `customer-api`; the voice gateway is built only if the HLD chooses a streaming conversation (structure section 2.4)"),
    ("backend/services/conversation-service", "Not in the scaffold", "Not created here", "Created by EPIC-CUS-05 only if the chat is confirmed as a separate code base (B18)"),
    ("backend/config/", "Only `.gitkeep`", "Extend", "One new file `assistant-outside-calls.ts` (target names, time limits, tries, key names for chat and speech)"),
    ("backend/tests/api, tests/tenancy, tests/rbac", "Only `.gitkeep`", "Extend", "API cases for the six contracts; the assistant resources are added to the tenancy probe of EPIC-PLT-01"),
    ("docs/foundation/threat-notes/", "Template from EPIC-PLT-01", "Extend", "One threat note for the assistant (abuse cases: prompt injection, flooding, personal data in questions)"),
    ("frontend/src/features/assistant (`components hooks schemas services types`, `index.ts`)", "Empty folders; `index.ts` exports nothing", "Keep, extend", "Home of every screen of this epic; `store` and `utils` are added (client-only conversation state, window state machine)"),
    ("frontend/src/app", "Generator sample", "Keep, extend", "Adds `(customer)/assistant/page.tsx` (window), `(customer)/assistant/guide/page.tsx` (card), and the review routes"),
    ("frontend/src/constants/addressMap.ts", "Empty `ROUTES`", "Extend", "Addresses of the window, the card and the two review pages (F18)"),
    ("frontend/src/components/shared", "Only `.gitkeep`", "Cite", "`GuideCardSlot` is written by EPIC-CUS-03; the expanded card of this epic is `AssistantCard` in the feature"),
    ("frontend/resources/en, resources/hi", "Only `.gitkeep`", "Extend", "Text files for the card and for the window messages that are fixed in the product (labels, button names); the avatar's wording comes from the server (AST-06)"),
    ("frontend/tests (`unit`, `e2e`, `accessibility`), stories", "Only `.gitkeep`", "Extend", "End-to-end and UX specs per screen and state; stories for shared blocks (F12)"),
]

PLATFORM_DOMAIN = ("**Platform classes reused (not written here):** RouteGuard, SessionGuard, RateLimitGuard, StrictValidationPipe, ValidationFailedException, SortFilterWhitelist, RequestLimitsPolicy, IdempotencyInterceptor, FailClosedRunner, "
                   "StandardErrorFilter, ResponseMapper, NoStoreInterceptor, MaskedLogger, LogMasker, AuditWriter, SecurityEventEmitter, BaseModel, TenantContext, CachePort, FileChecker, HmacSigner, FileStore, OutsideCallClient, AddressAllowList, RetryPolicy, CircuitBreaker, KeyServicePort, EnvSchema, SessionEnd, OutputEncoder, ThreatNoteTemplate (all in the register of LLD-EPIC-PLT-01). "
                   "**Domain items written here:** the window, suggested-question, intake, video-address, message and recording call-site classes in `libs/assistant`, the speech call runner and clip disposer in `libs/speech`, the customer-api controllers, and the customer screens. "
                   "**Epic-specific controls (New in section 7a):** the clip disposal rule (`ClipDisposer`, action: add to platform, because the integrations epic reuses it for any speech provider).")

HINTS = [
    ("AssistantWindowService (open, question handling, speech handling)", "AssistantWindowService (open, limits), QuestionIntakeService (typed text and the shared check), SpeechIntakeService (speech)", "Three jobs in one class would pass 250 lines; the speech path reuses the typed path"),
    ("SuggestedQuestionService (libs/assistant)", "Same name; approved questions come through `ApprovedQuestionSourcePort`", "The approved answers and videos are owned by EPIC-CNT-03 and EPIC-CNT-04"),
    ("AnswerVideoSigner (libs/assistant)", "Same name; it signs through `MediaAddressPort` of LLD-EPIC-CUS-03", "One signed-address port for the customer journey; the file service of EPIC-CNT-01 stands behind it"),
    ("AssistantMessagesService (libs/assistant; libs/settings)", "Same name in `libs/assistant`; the tenant wording is read through `TenantMessagesPort`", "The settings library of the stories is not in the scaffold; settings sit in `libs/tenants` (rule T4) and are written by EPIC-TEN-01"),
    ("UnansweredQuestionRecorder and AssistantAnswerLog (libs/assistant; libs/audit)", "Written by EPIC-CUS-05 (US-CUS05-006, 007); this epic writes `AnswerRecordingService`, the call site", "Both epics name the classes; one owner avoids two versions (P-1)"),
    ("ChatGatewayAdapter (libs/assistant)", "Written by EPIC-CUS-05 (US-CUS05-005); this epic writes `ChatAnswerMapper`, `ChatResultValidator`, `AssistantOutsideCalls`", "Same reason (P-1)"),
    ("SpeechPortAdapter (libs/assistant; speech port)", "`SpeechCallRunner` and `ClipDisposer` in `libs/speech`; the port `SpeechPort` and `SpeechAdapter` are written by EPIC-CUS-05", "The runner is the platform side of the call (key, time limit, deletion, masked log) and `SpeechAdapter` delegates to it (P-1)"),
    ("AskButton, ConversationWindow, TranscriptStore, VoiceCapture, AssistantCard", "Same names; also AvatarStage, StateLine, WindowControls, Transcript, FaqPicker, AskBox, MicrophoneButton, AnswerBubble, WaitingBubble, AnswerVideo, RefusalNotice", "Each HF block gets its own component folder (F2)"),
    ("Review pages (frontend, review build only)", "WindowStateCards and GrowthPreview in `features/assistant/components`, routes in `app/(review)`", "A route group for reviewers only; not in the customer build (point P-6)"),
]

CITED = [
    ("ConversationPort, ChatGatewayAdapter, InMemoryConversation", "EPIC-CUS-05 (US-CUS05-005), LLD-EPIC-CUS-05 (to come)", "The one door to the chat component; the question intake calls `ConversationPort.ask`", "`InMemoryConversation` of that LLD, or a stub of the same port in tests"),
    ("SpeechPort, SpeechAdapter", "EPIC-CUS-05 (US-CUS05-003, 004), LLD-EPIC-CUS-05 (to come)", "Turning the clip into text; `SpeechAdapter` calls `SpeechCallRunner` of slice 16", "A stub that returns fixed text"),
    ("UnansweredQuestionRecorder", "EPIC-CUS-05 (US-CUS05-006), LLD-EPIC-CUS-05 (to come)", "Writing the masked record of a question with no approved answer; called by `AnswerRecordingService`", "A stub that keeps the record in memory"),
    ("AssistantAnswerLog", "EPIC-CUS-05 (US-CUS05-007), LLD-EPIC-CUS-05 (to come)", "The audit entry of each answer; called by `AnswerRecordingService`", "A stub that keeps the entry in memory"),
    ("TenantSettingsReader (assistant, messages)", "EPIC-TEN-01 (US-TEN01-001, 004), LLD-EPIC-TEN-01", "Implements `AssistantSettingsPort` (name, picture, label, limits, waiting times) and `TenantMessagesPort` (waiting, refusal and error wording); `AssistantSettingsProvider` of EPIC-CUS-05 (US-CUS05-001) may wrap it for the fallback switch and limit", "`InMemoryAssistantSettings`, `InMemoryTenantMessages` (slices 1, 6)"),
    ("ApprovedAnswerService, AnswerVideoService, ShownFirstService", "EPIC-CNT-03 (US-CNT03-001), EPIC-CNT-04 (US-CNT04-001, 004), LLDs to come ({blue}TEN-01 already names `ApprovedAnswerReaderPort.withVideo` for the same data{/blue})", "Published approved questions that have an answer video, and the answer video record; behind `ApprovedQuestionSourcePort` and `AnswerVideoSourcePort`", "`InMemoryApprovedQuestions`, `InMemoryAnswerVideos`"),
        ("MediaAddressPort, FakeMediaAddress", "EPIC-CUS-03 (slice 3), LLD-EPIC-CUS-03", "Signed, time-limited address for an answer video", "`FakeMediaAddress` of that LLD"),
    ("useLesson (lesson text for the transcript)", "EPIC-CUS-03 (slice 9), LLD-EPIC-CUS-03; exported through the `programme` feature door", "The transcript lines of the expanded card are the lesson text", "A fixed array of lines in a story"),
    ("StageList", "EPIC-CUS-03 (slice 8), LLD-EPIC-CUS-03", "Preview of 3 to 15 stages on the review page", "none needed; it is in the same build"),
    ("GuideCardSlot", "EPIC-CUS-03 (slice 12), LLD-EPIC-CUS-03", "The compact card on lesson screens; its Expand event opens `AssistantCard` and its Ask event opens the window", "The slot raises the event only"),
    ("CustomerShell, CustomerHeader, LanguageSwitch, stylesheet port", "Customer shell foundation, {blue}suggested owner EPIC-CUS-02 or the first customer LLD that writes it{/blue}", "The frame and header of every screen; the shell places the Ask button", "A bare page wrapper in tests"),
    ("SessionEndedScreen, IdleNotice, SystemStateCards (StateMessage), OfflineAnswerQueue", "EPIC-CUS-02 (US-CUS02-008 to 011), LLD-EPIC-CUS-02 (to come)", "Session-ended screen after a refusal; offline and failure cards", "Plain message boxes"),
]

ARCH = [
    "### 4.1 Back-end layers and classes",
    """```mermaid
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
```""",
    "An arrow means \"may import\". The chat component itself is outside this diagram: only `ConversationPort` of EPIC-CUS-05 reaches it. `libs/speech` is a technical library below `assistant`, so the speech adapter in `assistant` may call it.",
    "### 4.2 Question life (the one lifecycle on the server)",
    """```mermaid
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
```""",
    "### 4.3 Window life on the screen (25 states, grouped)",
    """```mermaid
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
```""",
    "The groups are the shared states of the window: first view and finished (slice 10), input states (slice 12), waiting, answer, refusal and error states (slice 13). The review page of all 25 is slice 14.",
    "### 4.4 Front-end folders",
    "`frontend/src/features/assistant/` holds: `components/` (AskButton, ConversationWindow, AvatarStage, StateLine, WindowControls, Transcript, FaqPicker, AskBox, MicrophoneButton, AnswerBubble, WaitingBubble, AnswerVideo, RefusalNotice, AssistantCard, QuestionsToday, SoundSwitch, WindowStateCards, GrowthPreview), `hooks/` (useAssistantWindow, useFaqSearch, useAsk, useVoiceCapture, useAnswerVideo, useWaitingMessages, `assistant.keys.ts`), `services/` (one client per contract), `store/conversation.store.ts` (client-only state), `utils/window-state-machine.ts`, `types/`, `index.ts`. Routes: `app/(customer)/assistant/page.tsx`, `app/(customer)/assistant/guide/page.tsx`, `app/(review)/review/...`. Text: `frontend/resources/en` and `hi`.",
]

DATA_INTRO = ("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: this epic adds **no table**. The one-question-in-progress flag and the rude and outside counters are small values kept per session in the cache behind `CachePort` and removed with the session. "
              "The approved questions, answer videos, tenant messages and settings belong to EPIC-CNT-03, EPIC-CNT-04, EPIC-TEN-01 and EPIC-CUS-05; the unanswered record and the answer log to EPIC-CUS-05; this epic reads and writes them only through ports.{/blue}")

TABLES = [
    ("(none)", "-", "Cache keys per session: question in progress (set if absent), rude count, outside count; removed when the session ends", "No personal field, no question text, no voice", "AC-SEC-CUS-10-06, 10-07"),
]

RW = [
    ("001", "tenant assistant settings (through `AssistantSettingsPort`); approved questions that have a video (through `ApprovedQuestionSourcePort`)", "none (idempotency record by `IdempotencyInterceptor`)"),
    ("002", "published approved questions with a video, by text and topic", "none"),
    ("003", "session question state (cache); tenant settings and messages", "session question state (cache); unanswered record and audit entry through slice 7 (EPIC-CUS-05 classes)"),
    ("004", "clip (memory only)", "none; the clip is deleted after use; then as 003"),
    ("005", "answer video record (through `AnswerVideoSourcePort`)", "none"),
    ("006", "tenant messages and times (through `TenantMessagesPort`)", "none"),
    ("007", "none", "unanswered question and audit entry, through `UnansweredQuestionRecorder` and `AssistantAnswerLog` (EPIC-CUS-05)"),
    ("008 to 014", "none directly: the screens read through AST-01 to AST-06 and the lesson text of EPIC-CUS-03", "none; the transcript is kept in memory of the window only"),
    ("015, 016", "none", "none (the clip is held in memory only)"),
]

FOUNDATION = (
    "- **Stylesheet port and frame.** The high-fidelity pages use `hf-tokens.css`, `hf-ui.css`, `customer-b.css` and `customer.css` (prefix `cx-`). The port into Tailwind tokens and the customer frame (`CustomerShell`, `CustomerHeader`, `LanguageSwitch`) are made once for the customer interface by the shell foundation; this epic cites them (section 3.5). The Ask button is placed by the shell, not by each screen.\n"
    "- **API client.** `lib/api-client.ts` adds the session cookie, the language and an `Idempotency-Key` on a POST. Each service of this epic calls it; no component imports it (F8).\n"
    "- **Text.** Fixed labels (button names, \"AI assistant\") are read through `useText()` from `frontend/resources/<language>/`. The avatar's own wording (welcome, waiting, refusal, error) comes from the server (AST-06) in each language and is both spoken and shown as text.\n"
    "- **Client-only state.** The open conversation, the avatar state and the sound switch live in `conversation.store.ts` (Zustand, F9) and are cleared on Close, New chat and session end. Server lists are never copied into it.\n"
    "- **Growing lists.** The suggested-question list is paged on the server and shown a few at a time with a searchable More questions list (F22, B19).\n"
    "- **Touch targets** are 48 px on a phone and 72 px on a kiosk; colour is never the only signal; the label \"AI assistant\" is always shown; subtitles are always on."
)

SLICES = {}


def sl(no, title, phase, rows, steps=None, note="", hf=None, diagram=""):
    SLICES[no] = dict(title=title, phase=phase, rows=rows, steps=steps or [], note=note, hf=hf or [], diagram=diagram)


# ---- 1
sl(1, "Open the conversation window", "back end, phase 1", [
    R(API + "controllers/assistant/assistant-window.controller.ts", "AssistantWindowController", "open", contract="API-AST-01"),
    R(API + "dtos/assistant/assistant-window-request.dto.ts", "AssistantWindowRequestDto", "(dto: language, Idempotency-Key header)", contract="API-AST-01"),
    R(API + "dtos/assistant/assistant-window-response.dto.ts", "AssistantWindowResponseDto", "(dto: name, picture, label, welcome, suggested, limits)", contract="API-AST-01"),
    R(API + "transformer/assistant-window.transformer.ts", "AssistantWindowTransformer", "toResponse", contract="API-AST-01"),
    R(AST + "services/assistant-window.service.ts", "AssistantWindowService", "open, limitsFor", use="The ask routes read the tenant limits through limitsFor(tenant)."),
    R(AST + "services/default-character.service.ts", "DefaultCharacter", "forTenant"),
    R(AST + "interfaces/assistant-limits.interface.ts", "AssistantLimits", "(interface: characters, rude, outside, listening seconds, wait times)", use="The shape of the tenant limits; import it from the library door."),
    R(AST + "ports/assistant-settings.port.ts", "AssistantSettingsPort", "read", use="Implemented over TenantSettingsReader.assistant of EPIC-TEN-01; tests use InMemoryAssistantSettings."),
    R(AST + "ports/assistant-settings.fakes.ts", "InMemoryAssistantSettings", "read, seed"),
    R(AST + "ports/approved-question-source.port.ts", "ApprovedQuestionSourcePort", "firstChosen, page", use="Implemented over the approved answers and videos of EPIC-CNT-03 and EPIC-CNT-04; tests use InMemoryApprovedQuestions."),
    R(AST + "ports/approved-question-source.fakes.ts", "InMemoryApprovedQuestions", "firstChosen, page, seed"),
    R(AST + "errors/settings-missing.exception.ts", "SettingsMissingException", "(signal: defaults used, alarm raised)"),
    R(BE + "tests/api/assistant-window.api.spec.ts", "AssistantWindowApiSpec", "run", "IN", contract="API-AST-01"),
], steps=[
    ("AssistantWindowController.open", "1 Guards run first: **RouteGuard needs the Customer permission, SessionGuard a valid session; a caller with no session is refused with the standard error and a security-log entry (same for every assistant operation, API-AST-01 to 06).** 2 IdempotencyInterceptor handles the key (16 to 64 characters). 3 StrictValidationPipe checks the language (en or hi). 4 One call to AssistantWindowService.open. **5 Any failure goes to StandardErrorFilter: the standard body with no stack, provider name or path.**", "AssistantWindowService.open, RouteGuard.canActivate, SessionGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform, StandardErrorFilter.catch"),
    ("AssistantWindowService.open", "1 **Take the tenant from TenantContext.requireTenant; a settings or question read is always inside that tenant, so another tenant's question or video is never returned.** 2 Read the settings through AssistantSettingsPort.read; when missing use DefaultCharacter.forTenant and raise SecurityEventEmitter.emit (alarm). 3 Read the chosen suggested questions that have a video, cut to the setting (ApprovedQuestionSourcePort.firstChosen). 4 Build the welcome message and the limits. 5 The label \"AI assistant\" is always returned. 6 Return.", "AssistantSettingsPort.read, ApprovedQuestionSourcePort.firstChosen, DefaultCharacter.forTenant, TenantContext.requireTenant, SecurityEventEmitter.emit"),
], note="Name, picture and the label are tenant settings (FR-023.5, FR-004). Phase 1 uses an illustrated default character; the look and voice are set per tenant from the catalogue. The avatar is a swappable part kept apart from content and records (FR-023.3).")

# ---- 2
sl(2, "More questions and matching questions, a page at a time", "back end, phase 1", [
    R(API + "controllers/assistant/suggested-question.controller.ts", "SuggestedQuestionController", "list", contract="API-AST-02"),
    R(API + "dtos/assistant/suggested-question-query.dto.ts", "SuggestedQuestionQueryDto", "(dto: limit, cursor, search, topic)", contract="API-AST-02"),
    R(API + "dtos/assistant/suggested-question-response.dto.ts", "SuggestedQuestionResponseDto", "(dto: questions, topics, next cursor, total)", contract="API-AST-02"),
    R(API + "transformer/suggested-question.transformer.ts", "SuggestedQuestionTransformer", "toResponse", contract="API-AST-02"),
    R(AST + "services/suggested-question.service.ts", "SuggestedQuestionService", "page, relatedFor", use="Related questions after an answer (FR-054.13) call relatedFor(answerId)."),
    R(BE + "tests/api/suggested-question.api.spec.ts", "SuggestedQuestionApiSpec", "run", "IN", contract="API-AST-02"),
], steps=[
    ("SuggestedQuestionController.list", "1 Guards run first. **2 SortFilterWhitelist.assertFilter and RequestLimitsPolicy.assertWithin refuse a page size above 100 or a search above 50 characters (422).** 3 One call to SuggestedQuestionService.page. **4 Failures go to StandardErrorFilter.**", "SuggestedQuestionService.page, SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin, StandardErrorFilter.catch"),
    ("SuggestedQuestionService.page", "1 **Read the page of published questions that have an answer video for the tenant only (ApprovedQuestionSourcePort.page, by search text or topic).** 2 Leave out the first buttons already given by API-AST-01. 3 Return the page with the next cursor, the total and the topics.", "ApprovedQuestionSourcePort.page, TenantContext.requireTenant"),
], note="Only published questions that have an answer video are listed. A list that can grow is paged on the server (B19); the screen never receives all of it.")

# ---- 3
sl(3, "A typed question: check it and hand it to the chat", "back end, phase 1", [
    R(API + "controllers/assistant/ask-text.controller.ts", "AskTextController", "ask", contract="API-AST-03"),
    R(API + "dtos/assistant/ask-text-request.dto.ts", "AskTextRequestDto", "(dto: text, language, Idempotency-Key header)", contract="API-AST-03"),
    R(API + "dtos/assistant/ask-text-response.dto.ts", "AskTextResponseDto", "(dto: answer kind, text, video id, label, message)", contract="API-AST-03"),
    R(API + "transformer/ask-text.transformer.ts", "AskTextTransformer", "toResponse", contract="API-AST-03"),
    R(AST + "services/question-intake.service.ts", "QuestionIntakeService", "askTyped, handleText", use="The speech intake passes recognised text to handleText so that a typed and a spoken question follow the same rules (FR-056.9)."),
    R(AST + "services/question-state.service.ts", "QuestionStateStore", "begin, finish, countOutside, countRude"),
    R(AST + "policies/question-limits.policy.ts", "QuestionLimitsPolicy", "assertLength, assertLanguage"),
    R(AST + "errors/question-in-progress.exception.ts", "QuestionInProgressException", "(409 standard error)"),
    R(BE + "tests/api/ask-text.api.spec.ts", "AskTextApiSpec", "run", "IN", contract="API-AST-03"),
], steps=[
    ("AskTextController.ask", "1 Guards run first; **RateLimitGuard limits the questions in a minute for one session and the window shows the try-again message of the tenant.** 2 IdempotencyInterceptor handles the key. 3 StrictValidationPipe checks the DTO. 4 One call to QuestionIntakeService.askTyped. **5 Failures go to StandardErrorFilter.**", "QuestionIntakeService.askTyped, RateLimitGuard.canActivate, IdempotencyInterceptor.intercept, StandardErrorFilter.catch"),
    ("QuestionIntakeService.handleText", "1 **QuestionLimitsPolicy.assertLength and assertLanguage refuse an empty text, a text above the tenant limit (300 by default) or a language other than en or hi, naming the field; nothing is answered.** 2 QuestionStateStore.begin sets the in-progress flag; when it is already set throw QuestionInProgressException (409). 3 **A repeated key returns the first result with no second effect and no second answer is logged (IdempotencyInterceptor).** 4 Call ConversationPort.ask under FailClosedRunner.run. 5 ChatResultValidator.assertComplete and ChatAnswerMapper.toWindowAnswer (slice 15) map the result to the tenant's own wording and update the rude and outside counters. 6 AnswerRecordingService.afterAnswer (slice 7). 7 QuestionStateStore.finish. **8 When the chat or a check inside it fails or does not answer, return the tenant's try-again message (503); nothing unchecked is shown.** 9 Log nothing personal (MaskedLogger).", "QuestionLimitsPolicy.assertLength, QuestionStateStore.begin, ConversationPort.ask, ChatResultValidator.assertComplete, ChatAnswerMapper.toWindowAnswer, AnswerRecordingService.afterAnswer, FailClosedRunner.run, MaskedLogger.log"),
], note="The limits are tenant settings (300 characters, 3 rude messages, 2 outside questions). Hinglish is accepted as typed text understood under English or Hindi (TBD-CUS04-05); the screen language stays en or hi. Messages for refusals come from the tenant's message set (slice 6), never from the chat's own wording.",
   diagram="""Sequence of a typed question:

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
```""")

# ---- 4
sl(4, "A spoken question: turn it into text, then the same checks", "back end, phase 1", [
    R(API + "controllers/assistant/ask-speech.controller.ts", "AskSpeechController", "ask", contract="API-AST-04"),
    R(API + "dtos/assistant/ask-speech-request.dto.ts", "AskSpeechRequestDto", "(dto: clip, language, Idempotency-Key header)", contract="API-AST-04"),
    R(API + "dtos/assistant/ask-speech-response.dto.ts", "AskSpeechResponseDto", "(dto: recognised text, answer)", contract="API-AST-04"),
    R(API + "transformer/ask-speech.transformer.ts", "AskSpeechTransformer", "toResponse", contract="API-AST-04"),
    R(AST + "services/speech-intake.service.ts", "SpeechIntakeService", "ask"),
    R(AST + "policies/speech-clip.policy.ts", "SpeechClipPolicy", "assertClip"),
    R(AST + "errors/speech-failed.exception.ts", "SpeechFailedException", "(standard error with the try-again message)"),
    R(BE + "tests/api/ask-speech.api.spec.ts", "AskSpeechApiSpec", "run", "IN", contract="API-AST-04"),
], steps=[
    ("AskSpeechController.ask", "1 Guards run first; the body size limit of the app answers 413 before the clip is read into memory. 2 IdempotencyInterceptor handles the key. 3 One call to SpeechIntakeService.ask. 4 Failures go to StandardErrorFilter.", "SpeechIntakeService.ask, RequestLimitsPolicy.assertWithin, IdempotencyInterceptor.intercept, StandardErrorFilter.catch"),
    ("SpeechIntakeService.ask", "1 **SpeechClipPolicy.assertClip checks the type by content (FileChecker.check), the length (30 seconds by default, the tenant's listening limit again on the server) and the size; a wrong clip is refused (422, or 413 for size) and is not kept.** 2 Send the clip to SpeechPort.toText (EPIC-CUS-05), which calls SpeechCallRunner.run (slice 16). **3 In a finally step ClipDisposer.dispose deletes the clip when the text is back or the call has failed, so no voice recording exists in storage, logs or backups.** 4 Pass the text to QuestionIntakeService.handleText. 5 Return the text and the answer. 6 A provider failure raises SpeechFailedException with the try-again message.", "SpeechClipPolicy.assertClip, SpeechPort.toText, ClipDisposer.dispose, QuestionIntakeService.handleText, FileChecker.check"),
], note="No audio is kept (FR-025.3). The platform owns speech to text and text to speech with the tenant's keys; the chat component receives and returns text only (open point P-1 of the story file, TBD-CUS04-06). The listening limit is the tenant setting; the screen stops at it and the server checks it again.")

# ---- 5
sl(5, "Signed, time-limited address of an answer video", "back end, phase 1", [
    R(API + "controllers/assistant/answer-video.controller.ts", "AnswerVideoController", "getAddress", contract="API-AST-05"),
    R(API + "dtos/assistant/answer-video-response.dto.ts", "AnswerVideoResponseDto", "(dto: address, expires at)", contract="API-AST-05"),
    R(API + "transformer/answer-video.transformer.ts", "AnswerVideoTransformer", "toResponse", contract="API-AST-05"),
    R(AST + "services/answer-video-signer.service.ts", "AnswerVideoSigner", "sign"),
    R(AST + "ports/answer-video-source.port.ts", "AnswerVideoSourcePort", "find", use="Implemented over the answer video record of EPIC-CNT-04; tests use InMemoryAnswerVideos."),
    R(AST + "ports/answer-video-source.fakes.ts", "InMemoryAnswerVideos", "find, seed"),
    R(AST + "errors/video-not-found.exception.ts", "VideoNotFoundException", "(404 standard error)"),
    R(BE + "tests/api/answer-video.api.spec.ts", "AnswerVideoApiSpec", "run", "IN", contract="API-AST-05"),
], steps=[
    ("AnswerVideoController.getAddress", "1 **Guards run first: no session is refused with the standard error and a security-log entry.** 2 StrictValidationPipe checks answerId. 3 One call to AnswerVideoSigner.sign.", "AnswerVideoSigner.sign, RouteGuard.canActivate, SessionGuard.canActivate, StrictValidationPipe.transform"),
    ("AnswerVideoSigner.sign", "1 **Find the answer's video inside the tenant (AnswerVideoSourcePort.find); an answer id of another tenant answers VideoNotFoundException (404) and returns no address.** 2 **Ask MediaAddressPort.signedAddress (LLD-EPIC-CUS-03) for an address with a short life; after it expires the video is not served (FileStore.get of EPIC-PLT-01).** 3 Return the address and its expiry. No video is a normal case, not a failure: the window reads the answer as text.", "AnswerVideoSourcePort.find, MediaAddressPort.signedAddress, HmacSigner.sign, TenantContext.requireTenant"),
])

# ---- 6
sl(6, "The tenant's waiting, refusal and error messages", "back end, phase 1", [
    R(API + "controllers/assistant/assistant-messages.controller.ts", "AssistantMessagesController", "list", contract="API-AST-06"),
    R(API + "dtos/assistant/assistant-messages-response.dto.ts", "AssistantMessagesResponseDto", "(dto: messages per language, times)", contract="API-AST-06"),
    R(API + "transformer/assistant-messages.transformer.ts", "AssistantMessagesTransformer", "toResponse", contract="API-AST-06"),
    R(AST + "services/assistant-messages.service.ts", "AssistantMessagesService", "read", use="Question intake picks a message by key (try-again, outside, rude, empty) through read(tenant)."),
    R(AST + "constants/standard-wording.ts", "StandardWording", "(constant: default wording en, hi and times 3, 8, 15, 30 seconds)"),
    R(AST + "ports/tenant-messages.port.ts", "TenantMessagesPort", "read", use="Implemented over TenantSettingsReader.messages of EPIC-TEN-01; tests use InMemoryTenantMessages."),
    R(AST + "ports/tenant-messages.fakes.ts", "InMemoryTenantMessages", "read, seed"),
    R(AST + "errors/message-set-missing.exception.ts", "MessageSetMissingException", "(signal: standard wording used)"),
    R(BE + "tests/api/assistant-messages.api.spec.ts", "AssistantMessagesApiSpec", "run", "IN", contract="API-AST-06"),
], steps=[
    ("AssistantMessagesController.list", "1 **Guards run first (no session, refusal and log).** 2 One call to AssistantMessagesService.read.", "AssistantMessagesService.read, RouteGuard.canActivate, SessionGuard.canActivate"),
    ("AssistantMessagesService.read", "1 Read the tenant's messages and times through TenantMessagesPort.read (tenant only). 2 Fill every missing case from StandardWording; messages are never empty (a blank wording keeps the standard one). 3 Return both languages.", "TenantMessagesPort.read, StandardWording, TenantContext.requireTenant"),
], note="Default times are about 3, 8, 15 and 30 seconds (suggested, tenant settings). Default wording is the wording of the HF page (for example \"Let me think about that.\").")

# ---- 7
sl(7, "Record unanswered questions and the audit trail of answers (call site)", "back end, phase 1", [
    R(AST + "services/answer-recording.service.ts", "AnswerRecordingService", "afterAnswer", use="Not used by another epic; the question intake calls afterAnswer after each answer."),
    R(AST + "errors/record-write.exception.ts", "RecordWriteException", "(signal: alarm, answer still shown)"),
    R(BE + "tests/api/answer-recording.api.spec.ts", "AnswerRecordingApiSpec", "run", "IN", contract="none (internal)"),
], steps=[
    ("AnswerRecordingService.afterAnswer", "1 When the answer has no approved match, call UnansweredQuestionRecorder.record (EPIC-CUS-05) with the question text; **the record holds no voice recording, name or mobile number: the text is masked before it is stored and every log line goes through LogMasker.mask.** 2 Call AssistantAnswerLog.append (EPIC-CUS-05): **one audit entry for each answer with the question, the answer version or model, the time and the result (AuditWriter of EPIC-PLT-01).** 3 When a write fails raise RecordWriteException, emit SecurityEventEmitter.emit (alarm) and let the answer still be shown.", "UnansweredQuestionRecorder.record, AssistantAnswerLog.append, LogMasker.mask, AuditWriter.record, SecurityEventEmitter.emit"),
], note="The two classes that write the record and the entry belong to EPIC-CUS-05 (US-CUS05-006, 007); this slice is the call site and the failure rule of the window. The list of unanswered questions for the content owner is phase 2 (TBD-CUS04-08).")

# ---- 8 FE ask button
sl(8, "Ask button on every signed-in screen", "front end, phase 1 (customer)", [
    R(FA + "components/AskButton/AskButton.tsx", "AskButton", "render, onTap", "FE", contract="API-AST-01"),
    R(FA + "hooks/useAssistantWindow.ts", "useAssistantWindow", "useAssistantWindow", "FE", contract="API-AST-01"),
    R(FA + "hooks/assistant.keys.ts", "assistantKeys", "all, window, questions, messages", "FE"),
    R(FA + "services/assistant-window.service.ts", "AssistantWindowClient", "openWindow", "FE", contract="API-AST-01"),
    R(FA + "types/assistant.types.ts", "AssistantTypes", "(types: WindowAnswer, Limits, Message)", "FE"),
    R(FE + "constants/addressMap.ts", "RoutesMap", "(constant: assistant, assistant guide, review pages)", "FE", ext=True),
    R("frontend/resources/{en,hi}/assistant-ask.ts", "AskButtonText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/ask-button.ux.spec.ts", "AskButtonUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-05, 06, 07, 08 Ask button", "Round button with the assistant's picture and 'Ask <name>'; placed by the shell", "AskButton (placed by CustomerShell, cited)"),
    ("Hidden states", "Hidden on consent, code and error screens and inside the window", "AskButton (visible flag from the shell route)"),
], steps=[
    ("AskButton.onTap", "1 Open the window through useAssistantWindow (API-AST-01) with a new Idempotency-Key. 2 On success go to the window route and return to the same place on Close. **3 When the server refuses (session ended) the transcript is cleared and the session-ended screen of EPIC-CUS-02 is shown.** 4 When the window could not be opened show the tenant's try-again message.", "useAssistantWindow, AssistantWindowClient.openWindow, SessionEnd, SessionEndedScreen"),
])

# ---- 9 FE assistant card
sl(9, "Expanded assistant card: transcript and the day's questions", "front end, phase 1 (customer)", [
    R(FE + "app/(customer)/assistant/guide/page.tsx", "AssistantGuideRoute", "default", "FE"),
    R(FA + "components/AssistantCard/AssistantCard.tsx", "AssistantCard", "render", "FE", contract="API-PRG-03 (read, EPIC-CUS-03)"),
    R(FA + "components/QuestionsToday/QuestionsToday.tsx", "QuestionsToday", "render", "FE"),
    R(FA + "components/SoundSwitch/SoundSwitch.tsx", "SoundSwitch", "render, onToggle", "FE"),
    R(FA + "components/UnavailableNotice/UnavailableNotice.tsx", "UnavailableNotice", "render", "FE"),
    R("frontend/resources/{en,hi}/assistant-card.ts", "CardText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/assistant-card.ux.spec.ts", "AssistantCardUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-09 main", "Guide for the lesson, Read aloud and Sound on, transcript lines, 'Your questions today', Ask a question and Close", "AssistantCard, SoundSwitch, QuestionsToday"),
    ("HF-CUS-09 speech not available, text only", "Notice 'Speech is not available on this device', transcript lines", "UnavailableNotice, AssistantCard"),
    ("HF-CUS-09 no questions yet", "'No questions yet. Tap Ask a question.'", "QuestionsToday (empty variant)"),
    ("HF-CUS-09 Hindi transcript", "Same card with the Hindi lesson text", "AssistantCard with useText from `resources/hi`"),
], steps=[
    ("AssistantCard.render", "1 Read the lesson text lines through useLesson of EPIC-CUS-03 (the transcript is the lesson text read aloud). 2 Show every line through OutputEncoder.render (text, never markup). 3 On a phone show the smaller guide with the same behaviour (FR-023.4). 4 Ask a question opens the window.", "useLesson, OutputEncoder.render, SoundSwitch.render, QuestionsToday.render"),
    ("QuestionsToday.render", "**List only the questions and answers of this customer's own session from the window's memory (TranscriptStore.listToday); nothing is read from the server and the list is cleared when the session ends.**", "TranscriptStore.listToday, OutputEncoder.render"),
])

# ---- 10 FE window
sl(10, "Avatar window: face, state line and controls", "front end, phase 1 (customer)", [
    R(FE + "app/(customer)/assistant/page.tsx", "AssistantRoute", "default", "FE"),
    R(FA + "components/ConversationWindow/ConversationWindow.tsx", "ConversationWindow", "render, onClose, onNewChat", "FE", contract="API-AST-01"),
    R(FA + "components/AvatarStage/AvatarStage.tsx", "AvatarStage", "render", "FE"),
    R(FA + "components/StateLine/StateLine.tsx", "StateLine", "render", "FE"),
    R(FA + "components/WindowControls/WindowControls.tsx", "WindowControls", "render", "FE"),
    R(FA + "components/Transcript/Transcript.tsx", "Transcript", "render", "FE"),
    R(FA + "store/conversation.store.ts", "TranscriptStore", "add, clear, listToday, setAvatarState", "FE", use="The expanded card (slice 9) lists today's questions from it."),
    R(FA + "utils/window-state-machine.ts", "WindowStateMachine", "next, stateLabel", "FE", use="The input and answer slices (12, 13) send events to it; it holds the 25 states of the window."),
    R("frontend/resources/{en,hi}/assistant-window.ts", "WindowText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/avatar-window.ux.spec.ts", "AvatarWindowUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-10 first view", "Header with the EN / Hindi switch, face (idle animation), label 'AI assistant', welcome message, first suggested questions, 'Guide and transcript' link, 'More questions (n)' button", "ConversationWindow, AvatarStage, StateLine, Transcript, WindowControls"),
    ("HF-CUS-10 answer finished", "The answer text, related questions, Ask again and New chat", "ConversationWindow, Transcript, WindowControls"),
    ("HF-CUS-10 other states (23)", "Drawn by slices 11 to 13 inside the same frame; the frame holds the idle animation and the answer video in the same place so nothing moves when they swap", "AvatarStage, StateLine; WindowStateMachine holds the state"),
], steps=[
    ("ConversationWindow.render", "1 Open from useAssistantWindow (AST-01). 2 AvatarStage keeps one frame for the idle animation and the answer video. 3 StateLine shows the label of the state from WindowStateMachine.stateLabel. 4 **Transcript shows every question and answer through OutputEncoder.render, as text only.** 5 Close and New chat call TranscriptStore.clear and release the microphone.", "useAssistantWindow, WindowStateMachine.stateLabel, Transcript.render, TranscriptStore.clear, OutputEncoder.render"),
    ("TranscriptStore.clear", "**When the session ends (sign-out, idle time, administrator action) and the next assistant request is refused, clear the transcript and show the session-ended screen (EPIC-CUS-02).**", "SessionEnd, SessionEndedScreen"),
])

# ---- 11 FE suggested questions
sl(11, "Suggested questions, More questions and matching questions", "front end, phase 1 (customer)", [
    R(FA + "components/FaqPicker/FaqPicker.tsx", "FaqPicker", "render, onPick, onSearch", "FE", use="Shared list pattern for a list that can grow (F22); other screens use the same component.", contract="API-AST-02"),
    R(FA + "components/RelatedQuestions/RelatedQuestions.tsx", "RelatedQuestions", "render", "FE"),
    R(FA + "hooks/useFaqSearch.ts", "useFaqSearch", "useFaqSearch", "FE", contract="API-AST-02"),
    R(FA + "services/faq.service.ts", "FaqClient", "listQuestions", "FE", contract="API-AST-02"),
    R("frontend/resources/{en,hi}/assistant-questions.ts", "QuestionsText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/faq-picker.ux.spec.ts", "FaqPickerUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-10 suggested buttons", "The first suggested questions as buttons", "FaqPicker (first few)"),
    ("HF-CUS-10 More questions list", "Searchable, paged list; topics become a drop-down when there are many", "FaqPicker (More questions), useFaqSearch"),
    ("HF-CUS-10 matching under the box", "Matching questions while the customer types", "FaqPicker (matching)"),
    ("HF-CUS-10 related after an answer", "Related questions by topic", "RelatedQuestions"),
    ("HF-CUS-49 grows 4 to 400", "The list never scrolls sideways and never shows everything at once", "FaqPicker fold and page"),
], steps=[
    ("FaqPicker.render", "1 Show the first buttons from API-AST-01; More questions opens a paged list through useFaqSearch (limit at most 100, search at most 50 characters, as the server allows). 2 **Show every question through OutputEncoder.render as text, never markup.** 3 A failed list shows the tenant's try-again message.", "useFaqSearch, FaqClient.listQuestions, OutputEncoder.render"),
])

# ---- 12 FE input
sl(12, "Ask by typing or speaking; clear messages when the input cannot be used", "front end, phase 1 (customer)", [
    R(FA + "components/AskBox/AskBox.tsx", "AskBox", "render, onSubmit", "FE", contract="API-AST-03"),
    R(FA + "components/MicrophoneButton/MicrophoneButton.tsx", "MicrophoneButton", "render, onPress", "FE", contract="API-AST-04"),
    R(FA + "hooks/useAsk.ts", "useAsk", "useAsk", "FE", contract="API-AST-03, API-AST-04"),
    R(FA + "hooks/useVoiceCapture.ts", "useVoiceCapture", "start, stop, release", "FE"),
    R(FA + "services/ask.service.ts", "AskClient", "askText, askSpeech", "FE", contract="API-AST-03, API-AST-04"),
    R(FA + "schemas/askSchema.ts", "askSchema", "(zod: text length from the window limits, language)", "FE"),
    R("frontend/resources/{en,hi}/assistant-input.ts", "InputText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/ask-input.ux.spec.ts", "AskInputUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-10 listening", "Face listening, timer, Stop", "MicrophoneButton, StateLine"),
    ("HF-CUS-10 microphone blocked / no microphone / speech not clear", "The avatar's message and typing stays available", "MicrophoneButton, RefusalNotice (slice 13)"),
    ("HF-CUS-10 empty / typed too long / spoken too long", "The avatar's message; nothing is answered", "AskBox, RefusalNotice"),
    ("HF-CUS-10 another language or unreadable", "The avatar's message", "RefusalNotice"),
    ("HF-CUS-10 voice time almost over", "Count-down; the screen stops at the tenant limit and the server checks again", "MicrophoneButton, StateLine"),
], steps=[
    ("AskBox.onSubmit", "1 Check the text against askSchema with the limits read from the window answer (never typed in the screen). **2 The server's refusal (422) names the field and the screen shows the avatar's message; nothing is answered.** 3 useAsk sends one Idempotency-Key for the action and disables sending until the answer arrives. 4 Echo the typed text through OutputEncoder.render.", "askSchema, useAsk, AskClient.askText, StrictValidationPipe.transform, OutputEncoder.render"),
    ("useVoiceCapture.release", "Release the microphone on Close and on New chat; send the clip once to AskClient.askSpeech; stop at the listening limit.", "AskClient.askSpeech"),
], note="The review aid under the HF window (\"what the microphone hears\") is a review tool and is not built.")

# ---- 13 FE answer states
sl(13, "The answer: video, text, refusal or a waiting message in the avatar's words", "front end, phase 1 (customer)", [
    R(FA + "components/AnswerBubble/AnswerBubble.tsx", "AnswerBubble", "render", "FE", contract="API-AST-03, API-AST-04"),
    R(FA + "components/WaitingBubble/WaitingBubble.tsx", "WaitingBubble", "render", "FE", contract="API-AST-06"),
    R(FA + "components/AnswerVideo/AnswerVideo.tsx", "AnswerVideo", "render, onPlay, onBlocked", "FE", contract="API-AST-05"),
    R(FA + "components/RefusalNotice/RefusalNotice.tsx", "RefusalNotice", "render", "FE", contract="API-AST-06"),
    R(FA + "hooks/useAnswerVideo.ts", "useAnswerVideo", "useAnswerVideo", "FE", contract="API-AST-05"),
    R(FA + "hooks/useWaitingMessages.ts", "useWaitingMessages", "useWaitingMessages", "FE", contract="API-AST-06"),
    R(FA + "services/answer.service.ts", "AnswerClient", "getVideoAddress, getMessages", "FE", contract="API-AST-05, API-AST-06"),
    R("frontend/resources/{en,hi}/assistant-answer.ts", "AnswerText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/answer-states.ux.spec.ts", "AnswerStatesUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-10 thinking 3 s, 8 s, 15 s, 30 s", "Waiting message of the tenant at each time", "WaitingBubble, useWaitingMessages, StateLine"),
    ("HF-CUS-10 answer video playing / finished / sound blocked", "Video in the same frame; sound-blocked notice; related questions", "AnswerVideo, AvatarStage, AnswerBubble"),
    ("HF-CUS-10 language-model answer, no video", "Text read aloud with the model label shown as on the HF page", "AnswerBubble (model variant)"),
    ("HF-CUS-10 outside the guardrails (typed, spoken, again and again), rude, needs a person", "The tenant's refusal wording; the contact for a person", "RefusalNotice"),
    ("HF-CUS-10 video cannot be loaded / offline / too slow (30 s)", "Text read aloud with a note; system messages", "AnswerVideo (404 variant), RefusalNotice, StateMessage (cited)"),
], steps=[
    ("AnswerBubble.render", "**1 Show the question, the answer and the label through OutputEncoder.render: text only, never markup.** 2 For an approved answer show the label as on the HF page; for a model answer show the model label (TBD-CUS04-02). 3 Speak and show the same words in the customer's language.", "OutputEncoder.render, WindowStateMachine.next"),
    ("RefusalNotice.render", "**1 When the server limits the question (429) or the chat did not answer (503) show only the tenant's try-again message from AST-06; nothing unchecked is shown.** 2 Pick the wording by the answer kind (outside, rude, empty, language, person).", "AnswerClient.getMessages, RateLimitGuard.canActivate, FailClosedRunner.run"),
    ("AnswerVideo.onPlay", "1 Ask AnswerClient.getVideoAddress for the signed address when the answer has a video id. 2 A 404 (no video) is a normal case: read the text aloud with a note. 3 Play in the same frame as the idle animation; a browser that blocks sound shows the sound-blocked notice.", "useAnswerVideo, AnswerClient.getVideoAddress"),
])

# ---- 14 FE review pages
sl(14, "Review pages: every window state and how the lists grow", "front end, review build only", [
    R(FE + "app/(review)/review/window-states/page.tsx", "WindowStatesRoute", "default", "FE"),
    R(FE + "app/(review)/review/how-screens-grow/page.tsx", "GrowthRoute", "default", "FE"),
    R(FA + "components/WindowStateCards/WindowStateCards.tsx", "WindowStateCards", "render", "FE", contract="none (fixed sample content)"),
    R(FA + "components/GrowthPreview/GrowthPreview.tsx", "GrowthPreview", "render", "FE", contract="none (fixed sample content)"),
    R("frontend/tests/ux/review-pages.ux.spec.ts", "ReviewPagesUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-47 every state", "The window in each of its 25 states", "WindowStateCards (one card per state, each exactly once)"),
    ("HF-CUS-47 one card per state", "A card for each state with its name", "WindowStateCards"),
    ("HF-CUS-49 questions 4 to 400", "The suggested-question area for 4, 10, 30, 100 and 400 questions on a phone and a kiosk", "GrowthPreview, FaqPicker"),
    ("HF-CUS-49 stages 3 to 15", "The stage list for 3, 6, 10 and 15 stages", "GrowthPreview, StageList (EPIC-CUS-03, cited)"),
], steps=[
    ("WindowStateCards.render", "Draw each of the 25 states from the same `WindowStateMachine.stateLabel` list as the window, with fixed sample content and no customer data; the cards equal the 25 states, each once. The routes exist only in the review build.", "WindowStateMachine.stateLabel"),
], note="Review pages show sample content only. {blue}Suggested: a build flag keeps the `(review)` routes out of the customer build.{/blue}")

# ---- 15 INT chat
sl(15, "Platform side of the hand-off to the chat component", "back end adapter, phase 1", [
    R(AST + "interfaces/chat-answer.interface.ts", "ChatAnswer", "(interface: text, video id or none, fallback flag, label, unanswered record)", use="The shape that ConversationPort returns to the window side; the chat team and the platform both build against it."),
    R(AST + "services/chat-result-validator.service.ts", "ChatResultValidator", "assertComplete"),
    R(AST + "services/chat-answer-mapper.service.ts", "ChatAnswerMapper", "toWindowAnswer"),
    R(AST + "errors/chat-unavailable.exception.ts", "ChatUnavailableException", "(503 with the try-again message)", use="Thrown when the chat does not answer in time; the adapter of EPIC-CUS-05 throws it too."),
    R(AST + "errors/chat-answer-invalid.exception.ts", "ChatAnswerInvalidException", "(nothing shown)"),
    R(BE + "config/assistant-outside-calls.ts", "AssistantOutsideCalls", "chatRule, speechRule, keyNames", use="The adapters of EPIC-CUS-05 read their time limit, tries and key names from it; a new provider is added here and in OutsideAddresses."),
    R("docs/foundation/threat-notes/THREAT-NOTE-assistant.md", "AssistantThreatNote", "walkThrough", "IN", contract="none (document)"),
    R(BE + "tests/api/chat-handoff.api.spec.ts", "ChatHandoffApiSpec", "run", "IN", contract="API-AST-03 (stand-in chat)"),
], steps=[
    ("ChatResultValidator.assertComplete", "**1 Check that the answer has its text, video id or none, the fallback flag, the label and the record. 2 When a field is missing throw ChatAnswerInvalidException: nothing is shown and the tenant's try-again message is returned (fail closed through FailClosedRunner.run).**", "FailClosedRunner.run"),
    ("ChatAnswerMapper.toWindowAnswer", "1 Map the kind of the answer (approved answer, model answer, outside, rude, empty, language, person) to the tenant's message key (AssistantMessagesService.read) and never to the chat's own wording. 2 Update the rude and outside counters (QuestionStateStore.countRude, countOutside). 3 Pass the unanswered record to AnswerRecordingService (slice 7).", "AssistantMessagesService.read, QuestionStateStore.countRude, QuestionStateStore.countOutside"),
    ("AssistantOutsideCalls.chatRule", "**Give the target name, the time limit and the number of tries for the chat call: the adapter calls OutsideCallClient.call with a name from OutsideAddresses, so the call times out, backs off (RetryPolicy, CircuitBreaker) and stops after the stated number; no provider or internal detail reaches the customer.**", "OutsideCallClient.call, AddressAllowList.assertAllowed, RetryPolicy.nextDelay, CircuitBreaker.allow"),
    ("AssistantOutsideCalls.keyNames", "**Name the keys of the chat and the speech service; the values are read only from the key service (KeyServicePort.getKey), never from the repository, logs or responses.**", "KeyServicePort.getKey, EnvSchema.parse"),
    ("AssistantThreatNote.walkThrough", "**One short note from ThreatNoteTemplate for the assistant: abuse cases (prompt injection, flooding, personal data in questions) and the control that answers each (guardrails on typed and spoken input, rate limit, masking, fail-closed hand-off).**", "ThreatNoteTemplate"),
], note="The chat's own matching, routing, prompts and guardrail logic are not built here. `ChatGatewayAdapter` (EPIC-CUS-05) is the one class that calls the chat. The chat receives text only; speech belongs to the platform (open point P-1 of the story file, TBD-CUS04-01, 02, 11).")

# ---- 16 INT speech
sl(16, "Platform side of the speech call: keys, limits and no recording", "back end adapter, phase 1", [
    R(SPE + "services/speech-call-runner.service.ts", "SpeechCallRunner", "run", use="SpeechAdapter of EPIC-CUS-05 (and the integrations epic for another provider) calls run(tenant, clip, operation) for every speech call."),
    R(SPE + "services/clip-disposer.service.ts", "ClipDisposer", "dispose", use="Delete a clip held in memory or in a temporary file; call it in a finally step after any use of a voice clip."),
    R(SPE + "errors/provider-failed.exception.ts", "ProviderFailedException", "(standard error and the try-again message)"),
    R(BE + "tests/api/speech-call.api.spec.ts", "SpeechCallApiSpec", "run", "IN", contract="API-AST-04 (stand-in provider)"),
], steps=[
    ("SpeechCallRunner.run", "1 **Read the tenant's provider key from KeyServicePort.getKey; the key is never in the repository, logs or responses.** 2 Call the provider through OutsideCallClient.call with the time limit of AssistantOutsideCalls.speechRule. 3 **In a finally step call ClipDisposer.dispose.** 4 Return the text; **log nothing personal (MaskedLogger, LogMasker.mask)**. 5 A provider error or timeout raises ProviderFailedException.", "KeyServicePort.getKey, OutsideCallClient.call, ClipDisposer.dispose, MaskedLogger.log, LogMasker.mask"),
    ("ClipDisposer.dispose", "**Delete the clip (memory buffer or temporary file) when the text is back or the call has failed, so no voice recording exists in storage, logs or backups; write a count only, never the content.**", "none"),
], note="The provider is chosen and paid for by the tenant with its keys (FR-025.2). The platform owns speech to text and text to speech. `SpeechAdapter` in `libs/assistant` (EPIC-CUS-05) delegates to `SpeechCallRunner`; the provider adapters under `libs/speech/src/adapters/` follow structure rule T3 and are written by EPIC-CUS-05 and the integrations epic.")

# ---------------------------------------------------------------- 7a
P = " (LLD-EPIC-PLT-01)"
CONTROLS = [
    (1, "AC-SEC-CUS-10-01", "Every assistant operation is refused without a customer session, and the refusal is logged", "AssistantWindowController", "open", "Reuse RouteGuard, SessionGuard" + P),
    (1, "AC-SEC-CUS-10-02", "Another tenant's question or video address is never returned", "AssistantWindowService", "open", "Reuse TenantContext, BaseModel" + P),
    (1, "AC-SEC-CUS-10-14", "A failure answers with the standard body, no stack, provider name or path", "AssistantWindowController", "open", "Reuse StandardErrorFilter" + P),
    (2, "AC-SEC-CUS-10-02", "The question list is read inside the caller's tenant only", "SuggestedQuestionService", "page", "Reuse TenantContext, BaseModel" + P),
    (2, "AC-SEC-CUS-10-14", "A failure answers with the standard body", "SuggestedQuestionController", "list", "Reuse StandardErrorFilter" + P),
    (3, "AC-SEC-CUS-10-03", "An empty, too long or wrong-language question is refused naming the field", "QuestionLimitsPolicy", "assertLength", "Reuse StrictValidationPipe, ValidationFailedException" + P),
    (3, "AC-SEC-CUS-10-06", "The same question with the same key has no second effect and no second log", "QuestionIntakeService", "handleText", "Reuse IdempotencyInterceptor" + P),
    (3, "AC-SEC-CUS-10-07", "Questions above the stated rate in a minute are limited", "AskTextController", "ask", "Reuse RateLimitGuard" + P),
    (3, "AC-SEC-CUS-10-08", "When the chat fails or does not answer, nothing unchecked is shown; the try-again message is returned", "QuestionIntakeService", "handleText", "Reuse FailClosedRunner" + P),
    (3, "AC-SEC-CUS-10-14", "A failure answers with the standard body", "AskTextController", "ask", "Reuse StandardErrorFilter" + P),
    (4, "AC-SEC-CUS-10-05", "A clip of the wrong type, too long or too large is refused and not kept", "SpeechClipPolicy", "assertClip", "Reuse FileChecker, RequestLimitsPolicy" + P),
    (4, "AC-SEC-CUS-04-X-03", "The clip is deleted when the text is back or the call has failed", "SpeechIntakeService", "ask", "New (epic-specific clip disposal, ClipDisposer of slice 16; action: add to platform)"),
    (5, "AC-SEC-CUS-10-01", "A video address is refused without a customer session", "AnswerVideoController", "getAddress", "Reuse RouteGuard, SessionGuard" + P),
    (5, "AC-SEC-CUS-10-02", "An answer id of another tenant returns no address", "AnswerVideoSigner", "sign", "Reuse TenantContext, BaseModel" + P),
    (5, "AC-SEC-CUS-10-10", "The video address is signed and time-limited; after expiry the video is not served", "AnswerVideoSigner", "sign", "Reuse HmacSigner, FileStore" + P),
    (6, "AC-SEC-CUS-10-01", "The message set is refused without a customer session", "AssistantMessagesController", "list", "Reuse RouteGuard, SessionGuard" + P),
    (7, "AC-SEC-CUS-10-12", "No voice, name or mobile number is stored with the unanswered question; log lines are masked", "AnswerRecordingService", "afterAnswer", "Reuse LogMasker, MaskedLogger" + P),
    (7, "AC-SEC-CUS-10-13", "Each answer writes an audit entry with question, answer version or model, time and result", "AnswerRecordingService", "afterAnswer", "Reuse AuditWriter" + P),
    (8, "AC-SEC-CUS-10-11", "When the session ends the next request is refused and the screen shows the session-ended screen", "AskButton", "onTap", "Reuse SessionEnd, SessionGuard" + P),
    (9, "AC-SEC-CUS-09-01", "The card lists only this customer's own session questions", "QuestionsToday", "render", "Reuse SessionGuard" + P + "; the list is memory of this session only"),
    (10, "AC-SEC-CUS-10-04", "Questions and answers in the transcript are shown as text; script does not run", "Transcript", "render", "Reuse OutputEncoder" + P),
    (10, "AC-SEC-CUS-10-11", "When the session ends the transcript is cleared", "TranscriptStore", "clear", "Reuse SessionEnd" + P),
    (12, "AC-SEC-CUS-10-03", "The server's refusal of an empty or long question is shown as the avatar's message", "AskBox", "onSubmit", "Reuse StrictValidationPipe" + P),
    (12, "AC-SEC-CUS-10-04", "A typed question that holds markup is shown as text", "AskBox", "onSubmit", "Reuse OutputEncoder" + P),
    (13, "AC-SEC-CUS-10-04", "A spoken or typed question or an answer with markup is shown as text", "AnswerBubble", "render", "Reuse OutputEncoder" + P),
    (13, "AC-SEC-CUS-10-07", "A limited question shows the tenant's try-again message", "RefusalNotice", "render", "Reuse RateLimitGuard" + P),
    (13, "AC-SEC-CUS-10-08", "A chat failure shows the tenant's try-again message and nothing unchecked", "RefusalNotice", "render", "Reuse FailClosedRunner" + P),
    (15, "AC-SEC-CUS-10-08", "An incomplete chat answer shows nothing and returns the try-again message", "ChatResultValidator", "assertComplete", "Reuse FailClosedRunner" + P),
    (15, "AC-SEC-CUS-10-09", "The chat call times out, backs off and stops after a stated number of tries; no provider detail reaches the customer", "AssistantOutsideCalls", "chatRule", "Reuse OutsideCallClient, AddressAllowList, RetryPolicy, CircuitBreaker" + P),
    (15, "AC-SEC-CUS-04-X-01", "A threat note for the assistant exists with the control for each abuse case", "AssistantThreatNote", "walkThrough", "Reuse ThreatNoteTemplate" + P),
    (15, "AC-SEC-CUS-04-X-02", "Chat and speech keys are read from the key service only", "AssistantOutsideCalls", "keyNames", "Reuse KeyServicePort, EnvSchema" + P),
    (16, "AC-SEC-CUS-04-X-02", "The speech key is read from the key service only", "SpeechCallRunner", "run", "Reuse KeyServicePort" + P),
    (16, "AC-SEC-CUS-04-X-03", "The clip is deleted after the call", "ClipDisposer", "dispose", "New (epic-specific clip disposal; action: add to platform)"),
    (16, "AC-SEC-CUS-10-12", "No voice recording, name or number is stored; log lines are masked", "SpeechCallRunner", "run", "Reuse LogMasker, MaskedLogger" + P),
]

NA = {
    "A06": ("Libraries and their versions", "Not applicable here: this epic adds no new third-party package; the dependency and version gates are those of EPIC-PLT-01. The speech and chat providers are reached over HTTP through the outside-call client, not through a provider package"),
    "A08": ("Integrity of files, updates and data in transit between parts", "Not applicable here: this epic stores and accepts no file; the answer videos are checked and signed by the file service (EPIC-CNT-01, EPIC-CNT-04) and a voice clip is deleted after one call; the signed-call check of the chat is in EPIC-CUS-05"),
}

SEC_NOTE = ("The classes in the last column belong to the LLD of EPIC-PLT-01 (section 3 there, the table Platform security classes). The one control written here is the clip disposal rule (`ClipDisposer`, rows New): the platform does not give it and the integrations epic needs it for every speech provider, so it is listed with the action \"add to platform\". "
            "A criterion that appears in a back-end story and again in a front-end story has one row for each, because each story proves a different place (the server refuses; the screen shows the refusal). "
            "The chat component's own checks (prompt injection, output check) are the chat team's; the platform side keeps the call safe and shows nothing unchecked.")

CONTRACTS = [
    ("API-AST-01 POST /assistant/window", "US-CUS04-001", "AssistantWindowController, AssistantWindowService (slice 1); used by US-CUS04-008, 010, 012."),
    ("API-AST-02 GET /assistant/questions", "US-CUS04-002", "SuggestedQuestionController (slice 2); used by US-CUS04-011."),
    ("API-AST-03 POST /assistant/ask/text", "US-CUS04-003", "AskTextController, QuestionIntakeService (slice 3); used by US-CUS04-012, 013."),
    ("API-AST-04 POST /assistant/ask/speech", "US-CUS04-004", "AskSpeechController, SpeechIntakeService (slice 4); used by US-CUS04-012."),
    ("API-AST-05 GET /assistant/answers/{answerId}/video", "US-CUS04-005", "AnswerVideoController, AnswerVideoSigner (slice 5); used by US-CUS04-013."),
    ("API-AST-06 GET /assistant/messages", "US-CUS04-006", "AssistantMessagesController (slice 6); used by US-CUS04-013."),
    ("API-PRG-03 lesson read", "US-CUS03-003 (EPIC-CUS-03)", "Used, not owned: the transcript lines of the expanded card."),
    ("Hand-off to the chat component (no contract file)", "EPIC-CUS-05 (US-CUS05-005)", "{blue}The platform side of the hand-off is `ConversationPort` and `ChatGatewayAdapter` there; the shape of the answer (`ChatAnswer`) is fixed here in slice 15 (TBD-CUS04-01).{/blue}"),
]

NEEDS = [
    ("Conversation port, chat adapter, speech port and adapter, unanswered recorder, answer log, assistant settings", "Confirmed epic, LLD to come (EPIC-CUS-05)", "Slices 1, 3, 4, 7, 15, 16", "`ConversationPort.ask`, `SpeechPort.toText`, `UnansweredQuestionRecorder.record`, `AssistantAnswerLog.append`, `TenantSettingsReader.assistant` (through `AssistantSettingsPort`)", "Stubs of the same ports in tests; `InMemoryAssistantSettings`"),
    ("Chat component", "TBD-Future, TBD-CUS04-01 (separate code base)", "Slices 3, 15", "Only through `ConversationPort`", "A stand-in chat in `ChatHandoffApiSpec`"),
    ("Approved questions with video, answer video record, shown-first list", "Confirmed epics, LLDs to come (EPIC-CNT-03, EPIC-CNT-04)", "Slices 1, 2, 5", "`ApprovedQuestionSourcePort`, `AnswerVideoSourcePort`", "`InMemoryApprovedQuestions`, `InMemoryAnswerVideos`"),
    ("Tenant waiting, refusal and error wording, times", "Confirmed epic, LLD exists (EPIC-TEN-01); admin screens phase 2", "Slice 6", "`TenantMessagesPort`", "`InMemoryTenantMessages` with the standard wording"),
    ("Signed address for a file", "Confirmed (EPIC-CUS-03 port, EPIC-CNT-01 service)", "Slice 5", "`MediaAddressPort.signedAddress`", "`FakeMediaAddress`"),
    ("Speech service of the tenant", "External, confirmed; provider awaiting customer input (TBD-CUS04-06)", "Slices 4, 16", "`SpeechCallRunner` through `OutsideCallClient`", "A stand-in provider in tests"),
    ("Unanswered-question list for the content owner", "TBD-Future, TBD-CUS04-08 (admin epics, phase 2)", "Slice 7", "Reads the records written through EPIC-CUS-05", "none; the records are only kept"),
    ("Lesson text for the transcript", "Confirmed (EPIC-CUS-03)", "Slice 9", "`useLesson` through the `programme` feature door", "A fixed array of lines"),
    ("Session end, session-ended screen, offline and failure cards", "Confirmed (EPIC-PLT-01, EPIC-CUS-02, LLD to come)", "Slices 8, 10, 13", "`SessionEnd`, `SessionEndedScreen`, `StateMessage`", "Plain message boxes"),
    ("Platform security classes", "Confirmed, LLD-EPIC-PLT-01", "All slices", "Section 7a names each", "Stand-ins of that LLD"),
]

NEEDED_BY = ("EPIC-CUS-05 uses `ChatAnswer` (shape of the chat answer), `AssistantOutsideCalls` (call rules and key names), `SpeechCallRunner` and `ClipDisposer` (speech call), and the exceptions `ChatUnavailableException` and `ChatAnswerInvalidException`. "
             "EPIC-CUS-03 opens `AssistantCard` and the window from `GuideCardSlot`. The integrations epic (EPIC-INT-02) reuses `SpeechCallRunner` and `ClipDisposer` for any speech provider. "
             "Reports (EPIC-DLR-01) read the unanswered records written through slice 7. The class names and methods of section 3.4 are fixed once this LLD is accepted.")

RISKS = [
    ("EPIC-CUS-05 and this epic name the same classes (`ChatGatewayAdapter`, `SpeechPort`, `UnansweredQuestionRecorder`, `AssistantAnswerLog`)", "Two versions of one class", "This LLD writes only the window-side classes and cites the others; the owner confirms the split (P-1)"),
    ("The chat answer shape is not yet fixed by the chat team (TBD-CUS04-01, 02)", "Fields differ at integration", "`ChatAnswer` and `ChatResultValidator` fail closed on a missing field; the contract test runs against the stand-in chat"),
    ("A question in progress flag is kept in the cache", "A lost flag allows two answers at once", "The flag expires with the session and the idempotency key already stops a repeat; the flag is a second line of defence"),
    ("25 window states in one frame", "A state is missed or two states clash", "`WindowStateMachine` holds all 25 in one table; the review page draws the same table (slice 14)"),
    ("Voice clip in memory while a slow provider answers", "Memory use under load", "Clip size and length are limited before the read (slice 4); the finally step always deletes"),
]

BUILD = [
    ("1", "Ports and stand-ins, settings read, default character", "1, 6", "EPIC-PLT-01 classes; EPIC-CUS-05 settings port"),
    ("2", "Window open, suggested questions, messages", "1, 2, 6", "step 1"),
    ("3", "Chat answer shape, validator, mapper, call rules, threat note", "15", "step 1"),
    ("4", "Speech call runner and clip disposer", "16", "step 1"),
    ("5", "Typed question intake and counters", "3, 7", "steps 2, 3; ConversationPort of EPIC-CUS-05"),
    ("6", "Spoken question intake", "4", "steps 4, 5"),
    ("7", "Answer video address", "5", "step 1; MediaAddressPort of EPIC-CUS-03"),
    ("8", "Window frame, transcript store, state machine, Ask button", "8, 10", "step 2"),
    ("9", "Suggested questions, input, answer states", "11, 12, 13", "steps 5, 6, 7, 8"),
    ("10", "Expanded card", "9", "step 8; lesson text of EPIC-CUS-03"),
    ("11", "Review pages", "14", "steps 8, 9"),
]

E2E = ["open the window and tap a suggested question", "type a question and get an approved answer video", "speak a question with a stand-in speech service", "outside question refused with the tenant's wording", "chat does not answer and the try-again message shows", "session ends while the window is open"]
UX = ["HF-CUS-09 main", "HF-CUS-09 speech not available", "HF-CUS-09 no questions yet", "HF-CUS-09 Hindi transcript", "HF-CUS-10 first view and the 24 other states (25 in all)", "HF-CUS-47 every state", "HF-CUS-47 one card per state", "HF-CUS-49 questions 4 to 400", "HF-CUS-49 stages 3 to 15"]
WF = "WF-09 and WF-10 (assistant card and window) and IT journeys with the chat component and the speech service; counted by EPIC-CUS-05 and the owning journeys"
SUITES = "O: one per security criterion; N: one per refusal row of the steps tables (outside, rude, empty, language, too long, in progress); F: ask-text rate, speech clip memory, 25-state window"

OPEN = [
    ("P-1", "Both EPIC-CUS-04 (US-CUS04-007, 015, 016) and EPIC-CUS-05 (US-CUS05-003 to 007) name `ChatGatewayAdapter`, `SpeechPort`/`SpeechAdapter`, `UnansweredQuestionRecorder` and `AssistantAnswerLog`", "{blue}EPIC-CUS-05 owns these classes (it is the assistant-engine epic); this epic writes the window-side call sites, checks and call rules; `SpeechAdapter` delegates to `SpeechCallRunner`. The owner confirms{/blue}"),
    ("P-2", "`ChatUnavailableException` is defined here (slice 15) but thrown by the adapter of EPIC-CUS-05", "Accept; EPIC-CUS-05 cites it"),
    ("P-3", "Who owns the speech provider adapters (`libs/speech/src/adapters/`)", "{blue}EPIC-CUS-05 for the first provider, the integrations epic for the rest; the runner of this epic is the one door{/blue}"),
    ("P-4", "The answer label for a model answer (TBD-CUS04-02) and the Hinglish rule (TBD-CUS04-05)", "Show as on the HF page; accept Hinglish as typed text under en or hi"),
    ("P-5", "Rude and outside counters kept in the cache per session, not in a table", "{blue}Accept; they are not needed after the session ends{/blue}"),
    ("P-6", "Review pages in a route group `(review)` outside the customer build", "{blue}Add the group to rule F16 and a build flag at the next structure version{/blue}"),
    ("P-7", "`useLesson` of EPIC-CUS-03 must be exported through the `programme` feature door for the card", "Ask the CUS-03 owner to export it"),
    ("P-8", "Folder of the customer text and the UX tests: the structure document says `src/resources` and `tests/ux`; the scaffold has `resources` and `tests/accessibility`", "{blue}Follow the scaffold for text; keep `tests/ux` and rename the empty scaffold folder at project set-up{/blue}"),
    ("P-9", "The live voice gateway (`apps/voice-gateway`)", "Not built; one question per request through `customer-api`; decided at the HLD"),
]
