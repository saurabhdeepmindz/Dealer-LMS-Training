# -*- coding: utf-8 -*-
"""Data of LLD-EPIC-CUS-05 (assistant engine, interface epic). Read by build_lld_cus05.py through lld_cus567_lib.py."""
from lld_cus567_lib import R

EPIC = dict(id="EPIC-CUS-05", short="CUS05", folder="EPIC-CUS-05", title="Assistant engine: speech, languages, answer safety rules and fallback (interface epic)",
            name="assistant-engine", stories_json="docs/modules/CUS/stories/EPIC-CUS-05-assistant-engine/stories.json",
            out_dir="docs/modules/CUS/lld/EPIC-CUS-05",
            purpose="This is the Low-Level Design of **EPIC-CUS-05**. The conversation chat is a **separate code base** (rule B18), so this is an **interface epic**: it designs only the platform side. That is the tenant's assistant settings, the decision whether the fallback answer may be used, speech to text and back through the tenant's own speech service, the one door to the chat (a port with an adapter), the record of questions with no approved answer, the answer log, the review of fallback answers and the pre-launch audit sample. The chat's own matching, prompts and guardrail logic are not designed here. The routes that customers call (API-AST-01 to 06) belong to EPIC-CUS-04; this epic gives them the classes behind the routes.")

SEC1 = [
    ("Stories", "9 (US-CUS05-001 to 009): 6 Backend, 3 Integration; no Frontend story"),
    ("Epic criteria", "{blue}15 distinct security criteria (AC-SEC-CUS-05-X-...) in section 7a; all A01 to A10 present (3 N/A with reasons){/blue}"),
    ("Contracts", "None owned. The operations that use these classes (API-AST-03 typed question, API-AST-04 spoken question) are owned by US-CUS04-003 and 004; the setting operations by EPIC-TEN-01 and EPIC-CNT-03"),
    ("Screens", "None (the screens of the assistant are EPIC-CUS-04; the admin screens are phase 2)"),
    ("Sources read", "The epic and its stories; the project structure v0.6 (sections 2.4 and 4.2, rules B18, T3); the back-end scaffold; the stories of EPIC-CUS-04, CNT-03 and INT-02 for overlapping classes; LLD-EPIC-PLT-01 (reuse register)"),
]

APPROACH = [
    "**Interface epic: the platform side only.** The chat component is another code base in `backend/services/conversation-service/` (B18). We build the port `ConversationPort`, one adapter `ChatGatewayAdapter` that calls it, a factory that picks the engine from `config/assistant.ts`, and a stand-in `InMemoryConversation` for tests. The built-in answer path and the chat's rules are not designed here (TBD-Future).",
    "**One door each way.** Questions leave through `ConversationPort.ask` (called by `QuestionIntakeService` of EPIC-CUS-04); speech goes through `SpeechPort.toText` (called by `SpeechIntakeService` of EPIC-CUS-04); every outside call goes through `OutsideCallClient` (timeout, back-off, breaker). A slow or failing service never stops typing or approved answers.",
    "**Fail closed on the fallback.** The language-model fallback is used only when the tenant's switch is on, its usage limit is not reached (the limit and the count belong to EPIC-TNT-02) and its acceptance is recorded; any error in that check means not allowed (AC-SEC-CUS-05-X-11).",
    "**No personal details kept.** A voice clip lives in memory only and is removed whatever the result (the call runner and disposer of EPIC-CUS-04); stored questions are masked first; the record of unanswered questions has no customer id.",
    "**Cite, do not copy.** The window side (question intake, clip rules, answer shape `ChatAnswer`, result check, answer recording, outside-call rules, assistant settings port) is written in LLD-EPIC-CUS-04; the saving of assistant settings is in LLD-EPIC-TEN-01; the usage limit and count are in LLD-EPIC-TNT-02. This LLD adds the adapters, the fallback decision, the recorder, the answer log, the review queue and the audit sample (section 3.4).",
]


SCAFFOLD = [
    ("backend/libs/assistant", "`src/index.ts` and `src/module.ts` only (empty); domain layer", "Keep, extend", "Services, policies, ports, adapters, factory, repositories, models, errors of this epic (structure module M004)"),
    ("backend/libs/speech", "`src/index.ts`, `src/module.ts` only; technical layer (EPIC-CUS-04 adds `SpeechCallRunner` and `ClipDisposer`)", "Keep, extend", "`ports/speech.port.ts`, `adapters/speech.adapter.ts`, `factory/speech.factory.ts` (rule T3)"),
    ("backend/libs/language-model", "Empty module", "Keep, not touched", "The language model sits behind the chat component; no class here"),
    ("backend/libs/common", "Empty module; LLD-EPIC-PLT-01 fills it", "Extend", "One new class `FreeTextMasker` (section 3.6)"),
    ("backend/apps/customer-api, apps/voice-gateway", "Empty apps (`.gitkeep` folders)", "Keep, not touched here", "The routes are EPIC-CUS-04's; `voice-gateway` is a planned app, built only if the HLD chooses a streaming conversation (structure 2.4)"),
    ("backend/apps/control-panel", "`main.ts`, `module.ts`, no `commands` folder", "Extend", "`commands/answer-audit.command.ts` (slice 9)"),
    ("backend/services/conversation-service", "Not created (planned folder)", "Keep as planned", "Created by the chat team if the engine is confirmed to be a separate code base; our side is the adapter only"),
    ("backend/config/", "`.gitkeep`; LLD-EPIC-PLT-01 adds `outside-addresses.ts`", "Extend", "New `assistant.ts` (platform defaults, `conversation.engine`; B12); add the chat and speech addresses to `outside-addresses.ts`"),
    ("backend/migrations/, tests/tenancy, tests/rbac", "`.gitkeep` only", "Extend", "Four migrations; entries for the tenancy probe and direct-call matrix"),
    ("docs/foundation/threat-notes/", "Created by LLD-EPIC-PLT-01 (`ThreatNoteTemplate`)", "Extend", "The assistant interface threat note (slice 5)"),
]

PLATFORM_DOMAIN = "Almost everything is **domain** code in `libs/assistant`, plus the technical port, adapter and factory of the speech provider in `libs/speech`. One small **platform** class is added: `FreeTextMasker` in `libs/common` (names and numbers in free text, which `LogMasker` does not cover because it masks by field name). It is a request to the platform owner (section 3.6) and is written here once for EPIC-CUS-04 and EPIC-CNT-03 to cite."

HINTS = [
    ("AssistantSettingsProvider (libs/settings)", "AssistantSettingsProvider in `libs/assistant`, reading through `AssistantSettingsPort` of EPIC-CUS-04 (over `TenantSettingsReader.assistant` of EPIC-TEN-01)", "There is no `libs/settings` in the project structure; tenant values are read through one reader (rule T4)"),
    ("SpeechPort and SpeechAdapter (libs/assistant)", "SpeechPort, SpeechAdapter, SpeechFactory in `libs/speech`; the call itself is `SpeechCallRunner` of EPIC-CUS-04", "Rule T3: the technical lib holds the port, the adapter and the factory; the domain lib imports the port only"),
    ("ChatGatewayAdapter (libs/assistant)", "ConversationPort, ChatGatewayAdapter, InMemoryConversation, ConversationFactory", "Rule B18 names a port, an adapter and a factory; EPIC-CUS-04 already cites these names"),
    ("UnansweredQuestionRecorder, AssistantAnswerLog (also in EPIC-CUS-04 story 007)", "Same names, designed in this LLD; the log method is `append`, as EPIC-CUS-04 calls it", "One owner: written once here, cited in the LLD of EPIC-CUS-04"),
    ("SpeechPortAdapter and ChatGatewayAdapter (EPIC-CUS-04 stories 015, 016)", "SpeechAdapter and ChatGatewayAdapter of this LLD", "Same job, same owner; the call rules are `AssistantOutsideCalls` and `SpeechCallRunner` of EPIC-CUS-04"),
    ("QuestionHandoffService, SpeechInputService, ClipPolicy, ClipHolder (story hints)", "Not built here: `QuestionIntakeService`, `SpeechIntakeService`, `SpeechClipPolicy` and `ClipDisposer` of EPIC-CUS-04 do the same jobs", "Already written in LLD-EPIC-CUS-04; no second class"),
    ("AssistantSettingsProvider save (phase 2)", "Not built here: `AssistantSettingsService.save` of EPIC-TEN-01", "The contract API-SET-05 and 06 and its audit entry are owned there"),
    ("ReviewForbiddenException, ReviewClosedException", "AccessDeniedException and IllegalTransitionException of LLD-EPIC-PLT-01", "The platform already has both cases"),
    ("RecordNotFoundException", "Not needed in this epic", "No route here reads a record by id; the admin reading (EPIC-CNT-03) has its own not-found case"),
    ("SessionInvalidException (CUS-04 stories)", "SessionGuard refusal of LLD-EPIC-PLT-01", "Platform class"),
    ("AnswerAuditSample (name from the story)", "AnswerAuditSample with AnswerAuditCommand in `apps/control-panel`", "The audit is a run before launch, not a request; a command is the home for it ({blue}to confirm{/blue})"),
]


CITED = [
    ("AssistantSettingsPort, ChatAnswer, ChatResultValidator, ChatUnavailableException, AssistantOutsideCalls, SpeechCallRunner, ClipDisposer, SpeechClipPolicy, QuestionIntakeService, SpeechIntakeService, AnswerRecordingService", "LLD-EPIC-CUS-04", "Written", "`AssistantSettingsProvider.read` reads through `AssistantSettingsPort`; `ChatGatewayAdapter.ask` returns `ChatAnswer`, reads its call rule from `AssistantOutsideCalls` and throws `ChatUnavailableException`; `SpeechAdapter.toText` calls `SpeechCallRunner.run`", "Stubs of the same ports in tests"),
    ("TenantSettingsReader.assistant, AssistantSettingsService (read, save; API-SET-05, 06)", "LLD-EPIC-TEN-01", "Written", "`AssistantSettingsPort` is implemented over the reader; the saving and audit of a setting is theirs", "`InMemoryAssistantSettings` (EPIC-CUS-04)"),
    ("ChatPolicyService (mayUse, reportUse), LimitChecker (mayUse), UsageMeter (record)", "LLD-EPIC-TNT-02", "Written", "`FallbackLimitPolicy.isAllowed` asks `ChatPolicyService.mayUse` for the capability `model_calls`; `recordUse` calls `ChatPolicyService.reportUse`", "`InMemoryChatPolicy` in the fakes of this epic"),
    ("FileAddressService, SignedFileAddressAdapter (answer videos)", "LLD-EPIC-CNT-01", "Written", "Not used here; the video address belongs to EPIC-CUS-04", "None needed"),
    ("ConnectorSecretStore (tenant provider keys)", "LLD-EPIC-INT-02", "Written", "The speech key is read through `KeyServicePort.getKey` by `SpeechCallRunner` (EPIC-CUS-04); see open point P-11 for the second path", "Stand-in key reader in the speech fakes"),
    ("ApprovedAnswerService, UnansweredQuestionService, ConversationAdapter (platform side, gives the chat its content)", "LLD-EPIC-CNT-03 (to come)", "To come", "The chat gets content through that epic; `UnansweredQuestionService` reads `UnansweredQuestionRepository` of this LLD", "None needed"),
    ("Chat component", "Separate code base (`backend/services/conversation-service`)", "Outside this project", "Reached only through `ConversationPort`", "`InMemoryConversation`"),
    ("Dealer console (FR-040)", "Later epic", "To come", "Reads counts of unanswered questions per dealer", "None needed"),
    ("StatusTransitionPolicy, PermissionResolver, HolderPolicy, FileChecker, OutsideCallClient, KeyServicePort, PlainDataReader and others", "LLD-EPIC-PLT-01", "Written", "Section 3.5", "None needed"),
]




PLT_USED = [
    ("RouteGuard", "On the routes of EPIC-CUS-04 that call this epic; the services refuse a missing caller too"),
    ("SessionGuard", "Refuses a call without a valid session"),
    ("BaseModel", "Every model extends it; reads go through `forTenant`"),
    ("TenantContext", "`requireTenant` gives the tenant to the settings provider and repositories"),
    ("TenantPolicyBuilder", "Called in each migration"),
    ("StrictValidationPipe", "Checks the question text and clip fields on the routes of EPIC-CUS-04"),
    ("IdempotencyInterceptor", "On the ask routes: the key reaches `AssistantAnswerLog.append`, so one entry is made for one question"),
    ("RateLimiter", "Counts fallback answers per session for the fallback rate"),
    ("RateLimitGuard", "Rule on the ask routes"),
    ("FailClosedRunner", "Wraps the fallback decision"),
    ("StatusTransitionPolicy", "`assertAllowed(ReviewTransitions.table, from, to)`"),
    ("PermissionResolver", "`has(caller, 'assistant.review')` in `FallbackReviewQueue.decide`"),
    ("HolderPolicy", "`assertHolder(review, caller)`: only the named reviewer acts"),
    ("TransactionHelper", "Unanswered record with audit; review step with audit"),
    ("AuditWriter", "One entry per review step and per limit reached"),
    ("LogMasker", "Masks any record logged by hand"),
    ("MaskedLogger", "All log lines of this epic"),
    ("FileChecker", "Second check of the real type, size and length of a speech clip inside `SpeechAdapter.toText`"),
    ("OutsideCallClient", "Every call to the chat (the speech call goes through `SpeechCallRunner`, which uses it)"),
    ("KeyServicePort", "Gives the speech key to `SpeechCallRunner` (EPIC-CUS-04); no key is read by this epic"),
    ("PlainDataReader", "Reads the body of the chat answer as plain data under a schema"),
    ("AddressAllowList", "Allowed addresses of the chat and speech services"),
    ("OutsideAddresses", "Gets three lines (chat, speech, language-model entry point)"),
    ("StandardErrorFilter", "Standard failure body without stack, provider name or key"),
    ("ThreatNoteTemplate", "Copied to make the assistant interface threat note"),
    ("TenancyProbe", "Entries for unanswered questions, answer log, usage and review"),
    ("RbacMatrix", "Entries for the review operation"),
    ("SecurityEventEmitter", "Alarm line when the chat or speech breaker opens"),
]

MISSING = [
    ("`FreeTextMasker` (libs/common): mask numbers and names in free text", "`LogMasker` masks values of named fields; a question typed or spoken by a customer is free text and can hold a name or a mobile number (AC-SEC-CUS-05-X-05)", "Class added by this LLD in `libs/common/src/services/free-text-masker.service.ts` (epic-specific, add to platform)"),
    ("Audio kinds in the allowed list of `FileChecker`", "A speech clip is not a stored upload but must be checked by content, length and size like one", "Add the audio kinds and the limits to the checker's settings (`AssistantConfig.clipKinds`); no new method"),
]



ARCH = """
flowchart TB
  subgraph APP["apps (routes are EPIC-CUS-04)"]
    WIN["QuestionIntakeService, SpeechIntakeService, AnswerRecordingService (EPIC-CUS-04, cited)"]
    CMD["apps/control-panel: AnswerAuditCommand"]
  end
  subgraph AST["libs/assistant (domain)"]
    SET["AssistantSettingsProvider"]
    FLB["FallbackLimitPolicy, FallbackReviewQueue, ReviewTransitions"]
    REC["UnansweredQuestionRecorder, QuestionNormaliser, AssistantAnswerLog, AnswerAuditSample"]
    PRT["ConversationPort, ChatGatewayAdapter, InMemoryConversation, ConversationFactory"]
    REP["Repositories: UnansweredQuestion, AnswerLog, FallbackReview, AnswerAudit"]
  end
  subgraph SPC["libs/speech (technical)"]
    SP["SpeechPort, SpeechAdapter, SpeechFactory; SpeechCallRunner (EPIC-CUS-04, cited)"]
  end
  subgraph TEN["libs/tenants (EPIC-TEN-01, TNT-02, cited)"]
    TS["TenantSettingsReader, ChatPolicyService"]
  end
  subgraph MSG["libs/messaging (LLD-EPIC-PLT-01)"]
    OCC["OutsideCallClient, AddressAllowList, CircuitBreaker"]
  end
  subgraph CMN["libs/common"]
    MSK["FreeTextMasker, LogMasker"]
  end
  CHAT["Chat component: separate code base"]
  SPEECH["Tenant's speech service"]
  WIN --> PRT
  WIN --> SP
  WIN --> SET
  WIN --> REC
  PRT --> FLB
  PRT --> SET
  FLB --> TS
  FLB --> REP
  SET --> TS
  PRT --> OCC
  SP --> OCC
  OCC -.-> CHAT
  OCC -.-> SPEECH
  REC --> MSK
  REC --> REP
  CMD --> REC
"""
ARCH_NOTE = "An arrow means \"may import\"; a dotted arrow is a call to an outside address through the platform client. `libs/assistant` (domain) imports `libs/speech` and `libs/messaging` (technical, lower layers); no app code is imported by a lib (B3)."

LIFE = [
    ("Fallback review life (the one lifecycle of this epic)", """
stateDiagram-v2
  [*] --> Flagged: FallbackReviewQueue.flag (a fallback answer was given)
  Flagged --> Approved: decide approve (named reviewer)
  Flagged --> Unsafe: decide unsafe (named reviewer)
  Approved --> [*]
  Unsafe --> [*]
"""),
]

FE_FOLDERS = "None. This epic has no front-end slice; the assistant card and the conversation window are EPIC-CUS-04, and the admin screens for settings, unanswered questions and review are phase 2 (EPIC-CNT-03)."

TABLES = [
    ("unanswered_question", "libs/assistant", "id, tenant_id, normalised_text, text_masked, dealer_id, count, first_seen, last_seen, status", "No customer id; unique on tenant and normalised text; read by EPIC-CNT-03 through the repository", "05-X-02, 05-X-05, 05-X-08"),
    ("answer_log", "libs/assistant", "id, tenant_id, idempotency_key, question_masked, answer_kind (approved, fallback, refusal), approved_answer_id and version or model reference, fallback, unsafe, language, created_at", "Insert only (the application user has no update or delete right); unique on tenant and key", "05-X-09, 05-X-14"),
    ("fallback_review", "libs/assistant", "id, tenant_id, answer_log_id, status (flagged, approved, unsafe), reviewer_id, decided_at", "Moves only along the allowed steps", "05-X-03, 05-X-04"),
    ("answer_audit", "libs/assistant", "id, tenant_id, sample (answer ids), marks, correct_share, unsafe_count, signer, signed_on, result", "Kept after the run; never changed", "none"),
    ("assistant_settings, tenant limit and usage tables", "libs/tenants (owners: EPIC-TEN-01, EPIC-TNT-02)", "as in their LLD", "Read here through `AssistantSettingsPort` and `ChatPolicyService`; not created by this epic; the fallback usage count is `UsageMeter` of EPIC-TNT-02", "05-X-02, 05-X-10"),
    ("idempotency_record, audit_entry", "libs/core, libs/audit (LLD-EPIC-PLT-01)", "as in the platform LLD", "Reused", "05-X-09, 05-X-14"),
]

RW = [
    ("001", "assistant_settings (through the port)", "none"),
    ("002", "assistant_settings, tenant limit and live counter (EPIC-TNT-02)", "usage record through ChatPolicyService, audit_entry (limit reached)"),
    ("003", "assistant_settings (clip limits)", "none (the clip is never stored)"),
    ("004", "tenant speech mapping, keys (key service)", "none"),
    ("005", "assistant_settings, limit answer", "fallback_review (through slice 8)"),
    ("006", "unanswered_question", "unanswered_question, audit_entry"),
    ("007", "answer_log", "answer_log (insert only), audit_entry"),
    ("008", "fallback_review, answer_log", "fallback_review, audit_entry"),
    ("009", "answer_log", "answer_audit"),
]



SVC = "libs/assistant/src/services/"
SLICES = {}

SLICES[1] = dict(story=1, title="Tenant's assistant settings and wording for the chat", rows=[
    R("libs/assistant/src/interfaces/assistant-settings.interface.ts", "AssistantSettings", "(interface)", 1, "BE", ""),
    R(SVC + "assistant-settings-provider.service.ts", "AssistantSettingsProvider", "read", 1, "BE", "05-X-02", "", "new", "The adapters of this epic call read; the window of EPIC-CUS-04 reads the settings through AssistantSettingsPort directly and does not need it."),
    R("libs/assistant/src/errors/settings-not-found.exception.ts", "SettingsNotFoundException", "toBody", 1, "BE", ""),
    R("config/assistant.ts", "AssistantConfig", "defaults, engine, clipKinds", 1, "BE", "", "", "new"),
    R("libs/assistant/src/module.ts", "AssistantModule", "providers", 1, "BE", "", "", "extend"),
    R("libs/assistant/src/index.ts", "AssistantIndex", "exports", 1, "BE", "", "", "extend"),
    R("tests/tenancy/assistant.tenancy.ts", "AssistantTenancyEntries", "register", 1, "BE", "05-X-02"),
], steps=[
    ("AssistantSettingsProvider.read", "1 TenantContext.requireTenant (the tenant is the session's, never the request's; **control**: another tenant's values are never returned). 2 AssistantSettingsPort.read (EPIC-CUS-04, over TenantSettingsReader.assistant of EPIC-TEN-01) for the fallback switch, the label, the limits and the recorded acceptance. 3 Fill each empty value from AssistantConfig.defaults: voice conversation 300 seconds, spoken question 30 seconds, fallback label Agent response, assistant label AI assistant. 4 The fallback stays off until its acceptance with the guardrails is recorded for the tenant (FR-026.9). 5 Hinglish is not a setting: it is a speech-input mode under Hindi or English; the screen language stays English or Hindi.", "TenantContext.requireTenant, AssistantSettingsPort.read, AssistantConfig.defaults"),
])

SLICES[2] = dict(story=2, title="May the fallback answer be used, and count its use", rows=[
    R("libs/assistant/src/policies/fallback-limit.policy.ts", "FallbackLimitPolicy", "isAllowed, recordUse", 2, "BE", "05-X-10, 05-X-11", "", "new", "Called by ChatGatewayAdapter.ask; no other epic calls it."),
    R("libs/assistant/src/ports/chat-policy.port.ts", "ChatPolicyPort", "mayUse, reportUse", 2, "BE", "", "", "new", "Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy."),
    R("libs/assistant/src/ports/chat-policy.fakes.ts", "InMemoryChatPolicy", "mayUse, reportUse, seed", 2, "BE", ""),
    R("libs/assistant/src/errors/fallback-not-allowed.exception.ts", "FallbackNotAllowedException", "toBody", 2, "BE", "05-X-11"),
], steps=[
    ("FallbackLimitPolicy.isAllowed", "1 Run inside FailClosedRunner.run (**control**: any error in this check or in the settings lookup means not allowed, the failure is logged without personal data and nothing is counted). 2 AssistantSettingsProvider.read for the switch and the recorded acceptance; switch off or no acceptance means not allowed. 3 RateLimiter.hit on the session's fallback rule (**control**: a rate beyond the stated rate means not allowed). 4 ChatPolicyPort.mayUse(tenant, 'model_calls') answers from the live counter of EPIC-TNT-02; at the limit answer not allowed and write AuditWriter.record. 5 Otherwise allowed.", "FailClosedRunner.run, AssistantSettingsProvider.read, RateLimiter.hit, ChatPolicyPort.mayUse, AuditWriter.record"),
    ("FallbackLimitPolicy.recordUse", "ChatPolicyPort.reportUse with the use id of the answer when the fallback answer is actually given; the same id twice counts once (UsageMeter of EPIC-TNT-02). This epic keeps no count of its own.", "ChatPolicyPort.reportUse"),
], note="The limit and the count are owned by EPIC-TNT-02 (the limit and usage tables, `LimitChecker`, `UsageMeter`, `ChatPolicyService`). This epic adds only the decision, which also needs the tenant's switch and acceptance, and the rate rule per session (TBD-CUS05-04).")


SLICES[3] = dict(story=3, title="Speech to text; the clip is discarded", rows=[
    R("libs/speech/src/ports/speech.port.ts", "SpeechPort", "toText, toSpeech", 3, "BE", "", "", "new", "Domain code and the intake service of EPIC-CUS-04 import the port only."),
    R("libs/speech/src/adapters/speech.adapter.ts", "SpeechAdapter", "toText, toSpeech", 3, "BE", "05-X-05, 05-X-06, 05-X-07", "", "new", "Called through SpeechPort by SpeechIntakeService of EPIC-CUS-04; it delegates the outside call to SpeechCallRunner."),
    R("libs/assistant/src/policies/voice-budget.policy.ts", "VoiceBudgetPolicy", "assertWithinBudget", 3, "BE", ""),
    R("libs/speech/src/errors/speech-unavailable.exception.ts", "SpeechUnavailableException", "toBody", 3, "BE", ""),
], steps=[
    ("SpeechAdapter.toText", "1 FileChecker.check again on the clip (**control**: real type read from the first bytes, length and size against the tenant's spoken-question limit; the first check is `SpeechClipPolicy` of EPIC-CUS-04, this one stops a clip that reaches the adapter another way). 2 VoiceBudgetPolicy.assertWithinBudget against the tenant's voice conversation length; when used up speech is refused and typing works. 3 SpeechCallRunner.run(tenant, clip, 'toText') of EPIC-CUS-04: it reads the key through KeyServicePort.getKey (**control**: the key is never in code, logs or responses), calls the provider through OutsideCallClient, disposes of the clip in a `finally` step through ClipDisposer (**control**: no recording stored) and logs through MaskedLogger and LogMasker (**control**: no clip, name or number in any log). 4 Return the text; on failure SpeechUnavailableException (state speech-not-available).", "FileChecker.check, VoiceBudgetPolicy.assertWithinBudget, SpeechCallRunner.run, KeyServicePort.getKey, ClipDisposer.dispose, MaskedLogger.log"),
])


SLICES[4] = dict(story=4, title="The tenant's own speech service (speech to text, text to speech)", rows=[
    R("libs/speech/src/factory/speech.factory.ts", "SpeechFactory", "forTenant", 4, "BE", ""),
    R("libs/speech/src/ports/speech.fakes.ts", "InMemorySpeech", "toText, toSpeech", 4, "BE", ""),
    R("libs/speech/src/errors/speech-not-configured.exception.ts", "SpeechNotConfiguredException", "toBody", 4, "BE", ""),
    R("libs/speech/src/errors/speech-provider-failed.exception.ts", "SpeechProviderFailedException", "toBody", 4, "BE", ""),
    R("config/outside-addresses.ts", "OutsideAddresses", "list", 4, "BE", "", "", "extend"),
], steps=[
    ("SpeechFactory.forTenant", "Read the tenant's speech mapping (language to voice and recogniser) through AssistantSettingsProvider.read; no mapping means SpeechNotConfiguredException; return `SpeechAdapter` set up for the tenant's provider. {blue}The provider is not chosen yet (OI-002): one provider entry (address, call rule, key name) is added to OutsideAddresses and AssistantOutsideCalls when it is chosen{/blue}. A provider failure becomes SpeechProviderFailedException without provider detail (no key, no provider message).", "AssistantSettingsProvider.read, AddressAllowList.assertAllowed"),
])


SLICES[5] = dict(story=5, title="Hand the question to the chat component and take back the answer", rows=[
    R("libs/assistant/src/ports/conversation.port.ts", "ConversationPort", "ask", 5, "BE", "", "", "new", "The one door to the conversation engine (B18); QuestionIntakeService of EPIC-CUS-04 calls ask."),
    R("libs/assistant/src/adapters/chat-gateway.adapter.ts", "ChatGatewayAdapter", "ask", 5, "BE", "05-X-01, 05-X-12, 05-X-13"),
    R("libs/assistant/src/adapters/in-memory-conversation.adapter.ts", "InMemoryConversation", "ask, seed", 5, "BE", ""),
    R("libs/assistant/src/factory/conversation.factory.ts", "ConversationFactory", "pick", 5, "BE", ""),
    R("config/outside-addresses.ts", "OutsideAddresses", "list", 5, "BE", "", "", "extend"),
    R("docs/foundation/threat-notes/ASSISTANT-INTERFACE-THREAT-NOTE.md", "AssistantThreatNote", "copyFor", 5, "IN", "05-X-15"),
], steps=[
    ("ChatGatewayAdapter.ask", "1 Refuse when the caller context holds no signed-in customer (AccessDeniedException; **control**, on top of the route guards of EPIC-CUS-04). 2 AssistantSettingsProvider.read, then FallbackLimitPolicy.isAllowed gives the fallback flag to the chat. 3 OutsideCallClient.call to the chat address on the allowed list, with the time limit, tries and key name of AssistantOutsideCalls.chatRule (EPIC-CUS-04) (**control**: a slow or failing chat becomes ChatUnavailableException, the tenant's try-again message, typing and approved answers still work; the call uses the breaker). 4 The tenant goes in a header, never in the body (T2). 5 PlainDataReader.parse reads the answer under the shape of ChatAnswer (EPIC-CUS-04); ChatResultValidator of EPIC-CUS-04 checks it, and a failed check is treated as a failure. 6 On a fallback answer FallbackLimitPolicy.recordUse and FallbackReviewQueue.flag. 7 Return the ChatAnswer. Any failure maps to ChatUnavailableException with the standard failure body without stack, provider name or key (**control**). The record of the answer is made by AnswerRecordingService of EPIC-CUS-04, which calls UnansweredQuestionRecorder.record and AssistantAnswerLog.append.", "AssistantSettingsProvider.read, FallbackLimitPolicy.isAllowed, OutsideCallClient.call, AddressAllowList.assertAllowed, PlainDataReader.parse, ChatResultValidator.validate, FallbackLimitPolicy.recordUse, FallbackReviewQueue.flag"),
    ("AssistantThreatNote.copyFor", "**control** Copy ThreatNoteTemplate for the assistant interface (gap G8): what crosses the boundary, who can send what, what is checked on each side; reviewed before launch.", "ThreatNoteTemplate.copyFor"),
], seq="""
sequenceDiagram
  participant Q as QuestionIntakeService (EPIC-CUS-04)
  participant C as ChatGatewayAdapter
  participant F as FallbackLimitPolicy
  participant T as ChatPolicyService (EPIC-TNT-02)
  participant O as OutsideCallClient
  participant R as FallbackReviewQueue
  participant A as AnswerRecordingService (EPIC-CUS-04)
  Q->>C: ask (question text)
  C->>F: isAllowed
  F->>T: mayUse (model_calls)
  T-->>F: allowed or not
  F-->>C: fallback allowed or not
  C->>O: call chat component (time limit, retry, breaker)
  O-->>C: answer or failure
  C->>F: recordUse (fallback answer only)
  C->>R: flag (fallback answer only)
  C-->>Q: ChatAnswer or ChatUnavailableException
  Q->>A: afterAnswer (records the question and the answer)
""", seq_title="Sequence of a question (the key flow of this epic):")


SLICES[6] = dict(story=6, title="Record a question with no approved answer, without personal details", rows=[
    R("migrations/YYYYMMDDHHmm_create_unanswered_question.ts", "CreateUnansweredQuestionMigration", "up, down", 6, "BE", "05-X-02"),
    R("libs/assistant/src/models/unanswered-question.model.ts", "UnansweredQuestionModel", "(model, extends BaseModel)", 6, "BE", ""),
    R("libs/assistant/src/repositories/unanswered-question/contract.ts", "UnansweredQuestionRepository", "findByNormalised, insert, increment, listPaged", 6, "BE", "05-X-02", "", "new", "The content epic (EPIC-CNT-03) lists unanswered questions through listPaged (paged, B19)."),
    R("libs/common/src/services/free-text-masker.service.ts", "FreeTextMasker", "mask", 6, "BE", "05-X-05", "", "new", "Mask names and numbers in any free text before it is stored or logged."),
    R(SVC + "question-normaliser.service.ts", "QuestionNormaliser", "normalise", 6, "BE", ""),
    R(SVC + "unanswered-question-recorder.service.ts", "UnansweredQuestionRecorder", "record", 6, "BE", "05-X-08", "", "new", "Called by AnswerRecordingService of EPIC-CUS-04; the window service does not call it."),
    R("libs/assistant/src/errors/masking-failed.exception.ts", "MaskingFailedException", "toBody", 6, "BE", "05-X-05"),
], steps=[
    ("UnansweredQuestionRecorder.record", "1 Take the question text, dealer and date from the answered question; there is no customer id. 2 FreeTextMasker.mask removes numbers and names (**control**: when masking fails nothing is stored, MaskingFailedException). 3 QuestionNormaliser.normalise (trim and lower-case, {blue}exact match after that, to confirm{/blue}). 4 In TransactionHelper.run: UnansweredQuestionRepository.findByNormalised for the tenant; add one to the count, or insert a record with count 1 (the text is kept as plain data and never interpreted; **control**). 5 AuditWriter.record. Nothing is returned to the customer.", "FreeTextMasker.mask, QuestionNormaliser.normalise, UnansweredQuestionRepository.findByNormalised, UnansweredQuestionRepository.insert, UnansweredQuestionRepository.increment, TransactionHelper.run, AuditWriter.record"),
    ("UnansweredQuestionRepository.findByNormalised", "Built from UnansweredQuestionModel through BaseModel.forTenant (**control**: only the tenant's own records; row-level policy by TenantPolicyBuilder.apply in the migration).", "BaseModel.forTenant, TenantContext.requireTenant"),
])

SLICES[7] = dict(story=7, title="Log every answer with its source for audit", rows=[
    R("migrations/YYYYMMDDHHmm_create_answer_log.ts", "CreateAnswerLogMigration", "up, down", 7, "BE", "05-X-09"),
    R("libs/assistant/src/models/answer-log.model.ts", "AnswerLogModel", "(model, extends BaseModel)", 7, "BE", ""),
    R("libs/assistant/src/repositories/answer-log/contract.ts", "AnswerLogRepository", "insert, findByKey, sample, markUnsafe", 7, "BE", "05-X-09", "", "new", "The audit sample and the review queue read it; no route changes or deletes an entry."),
    R(SVC + "assistant-answer-log.service.ts", "AssistantAnswerLog", "append", 7, "BE", "05-X-14, 05-X-09", "", "new", "Called by AnswerRecordingService of EPIC-CUS-04."),
    R("libs/assistant/src/errors/answer-log-write.exception.ts", "AnswerLogWriteException", "toBody", 7, "BE", ""),
], steps=[
    ("AssistantAnswerLog.append", "1 FreeTextMasker.mask on the question (**control**: no name, number or recording in the entry). 2 AnswerLogRepository.findByKey with the idempotency key: when seen, return the first entry (**control**: one entry and one count for the same question sent twice). 3 AnswerLogRepository.insert with the answer kind and the version of the approved answer or the model reference (insert only: the application user has no update or delete right). 4 AuditWriter.record who, what, when, result (**control**, also for a fallback review in slice 8). 5 A write error throws AnswerLogWriteException and the answer is not shown as logged.", "FreeTextMasker.mask, AnswerLogRepository.findByKey, AnswerLogRepository.insert, AuditWriter.record"),
])

SLICES[8] = dict(story=8, title="Safety team reviews fallback answers (unsafe or approved)", rows=[
    R("migrations/YYYYMMDDHHmm_create_fallback_review.ts", "CreateFallbackReviewMigration", "up, down", 8, "BE", "05-X-03"),
    R("libs/assistant/src/models/fallback-review.model.ts", "FallbackReviewModel", "(model, extends BaseModel)", 8, "BE", ""),
    R("libs/assistant/src/repositories/fallback-review/contract.ts", "FallbackReviewRepository", "insert, findForReviewer, setDecision", 8, "BE", ""),
    R("libs/assistant/src/policies/review-transitions.policy.ts", "ReviewTransitions", "table", 8, "BE", "05-X-03"),
    R(SVC + "fallback-review-queue.service.ts", "FallbackReviewQueue", "flag, decide, nextForReviewer, isBlocked", 8, "BE", "05-X-03, 05-X-04", "", "new", "ChatGatewayAdapter.ask calls flag; the content administration epic (EPIC-CNT-03, phase 2) calls nextForReviewer and decide from its routes."),
    R("tests/rbac/assistant.rbac.ts", "AssistantRbacEntries", "register", 8, "BE", "05-X-03"),
], steps=[
    ("FallbackReviewQueue.decide", "1 PermissionResolver.has(caller, 'assistant.review') (**control**: a person without the role is refused and logged). 2 FallbackReviewRepository.findForReviewer for the tenant; HolderPolicy.assertHolder (**control**: only the named reviewer acts, others are refused and logged). 3 StatusTransitionPolicy.assertAllowed(ReviewTransitions.table, FLAGGED, decision); a closed review gives the illegal-step error. 4 FallbackReviewRepository.setDecision and, on unsafe, AnswerLogRepository.markUnsafe so that isBlocked stops that answer being shown or promoted for that question. 5 AuditWriter.record each step in the same transaction.", "PermissionResolver.has, HolderPolicy.assertHolder, StatusTransitionPolicy.assertAllowed, FallbackReviewRepository.setDecision, AnswerLogRepository.markUnsafe, AuditWriter.record"),
    ("FallbackReviewQueue.flag", "Insert a FLAGGED review for each fallback answer when it is given; {blue}who the named reviewer is, and how an answer is assigned, is not stated in the FRD: suggested, the safety team of the tenant, assigned in turn (TBD-CUS05-03){/blue}.", "FallbackReviewRepository.insert"),
])

SLICES[9] = dict(story=9, title="Audit the answers before launch", rows=[
    R("migrations/YYYYMMDDHHmm_create_answer_audit.ts", "CreateAnswerAuditMigration", "up, down", 9, "BE", ""),
    R("libs/assistant/src/models/answer-audit.model.ts", "AnswerAuditModel", "(model, extends BaseModel)", 9, "BE", ""),
    R("libs/assistant/src/repositories/answer-audit/contract.ts", "AnswerAuditRepository", "insert, find", 9, "BE", ""),
    R(SVC + "answer-audit-sample.service.ts", "AnswerAuditSample", "draw, mark, close", 9, "BE", ""),
    R("libs/assistant/src/errors/audit-not-passed.exception.ts", "AuditNotPassedException", "toBody", 9, "BE", ""),
    R("apps/control-panel/src/commands/answer-audit.command.ts", "AnswerAuditCommand", "run", 9, "BE", ""),
    R("docs/foundation/answer-audit-sheet.md", "AnswerAuditSheet", "record", 9, "IN", ""),
], steps=[
    ("AnswerAuditSample.draw / mark / close", "draw: AnswerLogRepository.sample of at least the agreed number of answers ({blue}100, tenant confirms, P-8 of the stories{/blue}), masked. mark: record each answer as correct, wrong or unsafe. close: compute the share of correct answers and the number of unsafe ones, keep the sample, the result, the signer and the date; the stored result is never changed; a failed audit raises AuditNotPassedException and the launch waits. The run is repeated when the content or the fallback changes materially.", "AnswerLogRepository.sample, AnswerAuditRepository.insert"),
])

CONTRACTS = [
    ("API-AST-03 typed question, API-AST-04 spoken question", "US-CUS04-003, 004 (EPIC-CUS-04)", "Their `QuestionIntakeService` and `SpeechIntakeService` call `ConversationPort.ask` and `SpeechPort.toText` of this LLD; the routes and DTOs are not written here"),
    ("API-AST-01 window, API-AST-06 messages", "US-CUS04-001, 006 (EPIC-CUS-04)", "The window reads `AssistantSettingsPort`; this epic does not change those routes"),
    ("API-SET-05, API-SET-06 assistant settings", "US-TEN01-006 (EPIC-TEN-01)", "Saved by `AssistantSettingsService` there; this epic only reads the result"),
    ("Unanswered questions list and review (EPIC-CNT-03, phase 2)", "US-CNT03-004, 011", "Read `UnansweredQuestionRepository.listPaged` and call `FallbackReviewQueue`"),
    ("Language-model usage limit", "US-TNT02 (EPIC-TNT-02)", "`FallbackLimitPolicy` asks `ChatPolicyService`; no operation of its own"),
    ("Chat component API", "chat team (separate code base)", "`ConversationPort` is the only door; the agreed contract lives in `backend/services/conversation-service/contract/`"),
    ("none owned", "-", "This epic has no operation of its own"),
]


CONTROLS = {
    "05-X-01": ("ChatGatewayAdapter", "ask", 5, "RouteGuard and SessionGuard", None),
    "05-X-02": ("UnansweredQuestionRepository", "findByNormalised", 6, "BaseModel and TenantContext", None),
    "05-X-14": ("AssistantAnswerLog", "append", 7, "AuditWriter", None),
    "05-X-10": ("FallbackLimitPolicy", "isAllowed", 2, "RateLimiter", None),
    "05-X-11": ("FallbackLimitPolicy", "isAllowed", 2, "FailClosedRunner", None),
    "05-X-05": ("SpeechAdapter", "toText", 3, "LogMasker and MaskedLogger", None),
    "05-X-07": ("SpeechAdapter", "toText", 3, "FileChecker", None),
    "05-X-06": ("SpeechAdapter", "toText", 3, "KeyServicePort", None),
    "05-X-12": ("ChatGatewayAdapter", "ask", 5, "OutsideCallClient and AddressAllowList", None),
    "05-X-13": ("ChatGatewayAdapter", "ask", 5, "StandardErrorFilter", None),
    "05-X-15": ("AssistantThreatNote", "copyFor", 5, "ThreatNoteTemplate", None),
    "05-X-08": ("UnansweredQuestionRecorder", "record", 6, None, None),
    "05-X-09": ("AssistantAnswerLog", "append", 7, "IdempotencyInterceptor", None),
    "05-X-03": ("FallbackReviewQueue", "decide", 8, "PermissionResolver", None),
    "05-X-04": ("FallbackReviewQueue", "decide", 8, "HolderPolicy", None),
}


NA = {
    "A07": "this epic has no sign-in, session or password of its own; the session of the customer is checked by SessionGuard on the routes of EPIC-CUS-04 (LLD-EPIC-PLT-01)",
    "A06": "no new library is added as a control; the speech and language-model software kits are chosen at dependency review (LLD-EPIC-PLT-01) and no criterion of the stories names one",
    "A08": "no file is stored and no signed update is made; the speech clip is checked by `FileChecker` (see A03) and discarded",
}

NEEDS = [
    ("Chat component (separate code base) and its contract", "Outside the project; contract by the chat team (TBD-CUS05-01, 02)", "Slice 5", "`ConversationPort`, `ChatGatewayAdapter`", "`InMemoryConversation`"),
    ("Tenant assistant settings", "Written (LLD-EPIC-TEN-01, through `AssistantSettingsPort` of LLD-EPIC-CUS-04)", "Slices 1 to 4", "`AssistantSettingsProvider`", "`InMemoryAssistantSettings`"),
    ("Tenant speech service", "TBD-Future (provider not chosen, OI-002, TBD-CUS05-05); key read through `KeyServicePort`", "Slices 3, 4", "`SpeechAdapter`, `SpeechFactory`", "`InMemorySpeech`"),
    ("Routes and intake for typed and spoken questions", "Written (LLD-EPIC-CUS-04)", "Slices 3, 5", "Their services call our ports", "Unit tests call the adapters"),
    ("Approved answers and content for the chat", "TBD-Future (EPIC-CNT-03)", "Slice 5", "Through the chat adapter of that epic", "`InMemoryConversation`"),
    ("Usage limit and count of the fallback", "Written (LLD-EPIC-TNT-02, `ChatPolicyService`)", "Slice 2", "`ChatPolicyPort`", "`InMemoryChatPolicy`"),
    ("Outside-call client, allowed addresses, breaker", "Written (LLD-EPIC-PLT-01)", "Slices 3, 5", "`OutsideCallClient`", "None needed"),
]


NEEDED_BY = "EPIC-CUS-04 calls `ConversationPort.ask` and `SpeechPort.toText`, and cites `UnansweredQuestionRecorder.record` and `AssistantAnswerLog.append` from its `AnswerRecordingService`. EPIC-CNT-03 calls `UnansweredQuestionRepository.listPaged` and `FallbackReviewQueue` from its phase 2 routes. The dealer console (FR-040) reads counts of unanswered questions."

RISKS = [
    ("EPIC-CUS-04 names `UnansweredQuestionRecorder`, `AssistantAnswerLog`, `ChatGatewayAdapter` and the speech adapter in its stories 007, 015, 016", "Two designs of one class", "Settled in the two LLDs: this LLD owns the four classes, the LLD of EPIC-CUS-04 cites them and writes the window side (point P-1)"),
    ("The chat contract is not written", "Adapter cannot be finished", "Port and stand-in first; the adapter is tested against the contract file when the chat team delivers it"),
    ("The speech provider is not chosen", "No real speech to text", "Port, factory and stand-in; one provider entry when chosen"),
    ("Masking of names in free text is imperfect", "A name may be stored", "`FreeTextMasker` is conservative and the record has no customer id; {blue}tested with a list of sample questions{/blue}"),
    ("Prompt-injection and output checks are not a built control (gap G9)", "Unsafe answer reaches a customer", "Outside this epic (chat code base); `ChatResultValidator` of EPIC-CUS-04 checks form only; the review queue and audit sample catch the rest"),
]


ORDER = [
    ("1", "Settings provider, defaults, tenancy entries", "1", "LLD-EPIC-PLT-01 classes; `AssistantSettingsPort` stand-in"),
    ("2", "Free-text masker, unanswered questions, answer log", "6, 7", "step 1"),
    ("3", "Fallback limit policy and review queue", "2, 8", "steps 1 and 2; `InMemoryChatPolicy`"),
    ("4", "Speech port, adapter, factory, voice budget", "3, 4", "step 1; `SpeechCallRunner` of EPIC-CUS-04 or its stand-in"),
    ("5", "Chat port, adapter, factory, threat note", "5", "steps 1 to 4"),
    ("6", "Pre-launch answer audit", "9", "step 2"),
]


TESTS_E2E = "0 here; the typed and spoken question journeys of EPIC-CUS-04 exercise these classes against the stand-in chat"
TESTS_WF = "IT-AST-CHAT (hand-off to the chat contract) and IT-AST-SPEECH (speech adapter against the stand-in), owned with EPIC-CUS-04"

OPEN = [
    ("P-1", "EPIC-CUS-04 stories 007, 015, 016 name `UnansweredQuestionRecorder`, `AssistantAnswerLog`, `ChatGatewayAdapter` and the speech adapter as this epic's stories 003 to 007 do", "This LLD owns the four classes; the LLD of EPIC-CUS-04 already cites them and writes `QuestionIntakeService`, `SpeechIntakeService`, `AnswerRecordingService`, `SpeechCallRunner`. The owner confirms"),
    ("P-2", "Where the tenant's assistant settings class lives (hint `libs/settings`)", "`AssistantSettingsProvider` in `libs/assistant` over `AssistantSettingsPort` (EPIC-CUS-04) and `TenantSettingsReader` (EPIC-TEN-01), rule T4; the save is `AssistantSettingsService` of EPIC-TEN-01"),
    ("P-3", "Usage limit of the fallback and who counts it", "EPIC-TNT-02 owns the limit and the count (`ChatPolicyService`); this epic asks and reports. The calendar month is theirs"),
    ("P-4", "Grouping of unanswered questions", "Exact match after trimming and lower-casing; masking before storage"),
    ("P-5", "Who is the named reviewer of a fallback answer and how it is assigned", "The safety team of the tenant, assigned in turn"),
    ("P-6", "A fallback answer marked unsafe", "`isBlocked` stops it being shown or promoted for that question; the chat team honours the flag"),
    ("P-7", "Sample size of the pre-launch audit", "At least 100 answers, signed by the safety team, the tenant confirms the number"),
    ("P-8", "Built-in answer path and prompt-injection checks", "Out of scope (chat code base, gap G9); `ConversationFactory` has only the chat adapter and the stand-in"),
    ("P-9", "Speech provider", "Not chosen (OI-002); one provider entry behind `SpeechPort`"),
    ("P-10", "`AnswerAuditSample` as a command in `apps/control-panel`", "Accept; no screen is planned for it"),
    ("P-11", "Two ways to read a tenant's provider key: `KeyServicePort.getKey` (EPIC-CUS-04) and `SecretsStorePort` through `ConnectorSecretStore` (EPIC-INT-02)", "{blue}Suggested: `KeyServicePort.getKey` delegates to the secrets store for tenant keys, so there is one reader; the owner of EPIC-INT-02 and EPIC-CUS-04 confirm{/blue}"),
]

