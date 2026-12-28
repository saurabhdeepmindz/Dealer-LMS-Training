# LLD · EPIC-CUS-05 Assistant engine: speech, languages, answer safety rules and fallback (interface epic)

**Version 0.1** · 27 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CUS-05**. The conversation chat is a **separate code base** (rule B18), so this is an **interface epic**: it designs only the platform side. That is the tenant's assistant settings, the decision whether the fallback answer may be used, speech to text and back through the tenant's own speech service, the one door to the chat (a port with an adapter), the record of questions with no approved answer, the answer log, the review of fallback answers and the pre-launch audit sample. The chat's own matching, prompts and guardrail logic are not designed here. The routes that customers call (API-AST-01 to 06) belong to EPIC-CUS-04; this epic gives them the classes behind the routes.

| Item | Value |
|---|---|
| Stories | 9 (US-CUS05-001 to 009): 6 Backend, 3 Integration; no Frontend story |
| Epic criteria | {blue}15 distinct security criteria (AC-SEC-CUS-05-X-...) in section 7a; all A01 to A10 present (3 N/A with reasons){/blue} |
| Contracts | None owned. The operations that use these classes (API-AST-03 typed question, API-AST-04 spoken question) are owned by US-CUS04-003 and 004; the setting operations by EPIC-TEN-01 and EPIC-CNT-03 |
| Screens | None (the screens of the assistant are EPIC-CUS-04; the admin screens are phase 2) |
| Sources read | The epic and its stories; the project structure v0.6 (sections 2.4 and 4.2, rules B18, T3); the back-end scaffold; the stories of EPIC-CUS-04, CNT-03 and INT-02 for overlapping classes; LLD-EPIC-PLT-01 (reuse register) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, and `docs/` at the repository root. Admin screens are phase 2; back-end slices are phase 1. The platform security classes are those of the reuse register of LLD-EPIC-PLT-01; this LLD names them and does not redesign them.

## 2. Approach in plain words

- **Interface epic: the platform side only.** The chat component is another code base in `backend/services/conversation-service/` (B18). We build the port `ConversationPort`, one adapter `ChatGatewayAdapter` that calls it, a factory that picks the engine from `config/assistant.ts`, and a stand-in `InMemoryConversation` for tests. The built-in answer path and the chat's rules are not designed here (TBD-Future).
- **One door each way.** Questions leave through `ConversationPort.ask` (called by `QuestionIntakeService` of EPIC-CUS-04); speech goes through `SpeechPort.toText` (called by `SpeechIntakeService` of EPIC-CUS-04); every outside call goes through `OutsideCallClient` (timeout, back-off, breaker). A slow or failing service never stops typing or approved answers.
- **Fail closed on the fallback.** The language-model fallback is used only when the tenant's switch is on, its usage limit is not reached (the limit and the count belong to EPIC-TNT-02) and its acceptance is recorded; any error in that check means not allowed (AC-SEC-CUS-05-X-11).
- **No personal details kept.** A voice clip lives in memory only and is removed whatever the result (the call runner and disposer of EPIC-CUS-04); stored questions are masked first; the record of unanswered questions has no customer id.
- **Cite, do not copy.** The window side (question intake, clip rules, answer shape `ChatAnswer`, result check, answer recording, outside-call rules, assistant settings port) is written in LLD-EPIC-CUS-04; the saving of assistant settings is in LLD-EPIC-TEN-01; the usage limit and count are in LLD-EPIC-TNT-02. This LLD adds the adapters, the fallback decision, the recorder, the answer log, the review queue and the audit sample (section 3.4).
- **Reuse first.** Security controls come from the platform register of LLD-EPIC-PLT-01 (guards, pipe, idempotency, transaction helper, audit, error body, headers, outside-call client, signer). Only what is specific to this epic is written here.
- **Thin controllers, small classes.** A controller has a route, a guard, a DTO and one service call (B4); a class stays within 250 lines and a method within 30.
- **One owner per class.** A class that another epic owns is cited with its LLD, and a stand-in port is named when that LLD or the code does not exist yet (section 3.4, section 8). Nothing blocks.
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate. The tenant is written "the tenant"; stage names are Awareness, Education and Assessment.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/assistant | `src/index.ts` and `src/module.ts` only (empty); domain layer | Keep, extend | Services, policies, ports, adapters, factory, repositories, models, errors of this epic (structure module M004) |
| backend/libs/speech | `src/index.ts`, `src/module.ts` only; technical layer (EPIC-CUS-04 adds `SpeechCallRunner` and `ClipDisposer`) | Keep, extend | `ports/speech.port.ts`, `adapters/speech.adapter.ts`, `factory/speech.factory.ts` (rule T3) |
| backend/libs/language-model | Empty module | Keep, not touched | The language model sits behind the chat component; no class here |
| backend/libs/common | Empty module; LLD-EPIC-PLT-01 fills it | Extend | One new class `FreeTextMasker` (section 3.6) |
| backend/apps/customer-api, apps/voice-gateway | Empty apps (`.gitkeep` folders) | Keep, not touched here | The routes are EPIC-CUS-04's; `voice-gateway` is a planned app, built only if the HLD chooses a streaming conversation (structure 2.4) |
| backend/apps/control-panel | `main.ts`, `module.ts`, no `commands` folder | Extend | `commands/answer-audit.command.ts` (slice 9) |
| backend/services/conversation-service | Not created (planned folder) | Keep as planned | Created by the chat team if the engine is confirmed to be a separate code base; our side is the adapter only |
| backend/config/ | `.gitkeep`; LLD-EPIC-PLT-01 adds `outside-addresses.ts` | Extend | New `assistant.ts` (platform defaults, `conversation.engine`; B12); add the chat and speech addresses to `outside-addresses.ts` |
| backend/migrations/, tests/tenancy, tests/rbac | `.gitkeep` only | Extend | Four migrations; entries for the tenancy probe and direct-call matrix |
| docs/foundation/threat-notes/ | Created by LLD-EPIC-PLT-01 (`ThreatNoteTemplate`) | Extend | The assistant interface threat note (slice 5) |

### 3.2 Platform and domain

Almost everything is **domain** code in `libs/assistant`, plus the technical port, adapter and factory of the speech provider in `libs/speech`. One small **platform** class is added: `FreeTextMasker` in `libs/common` (names and numbers in free text, which `LogMasker` does not cover because it masks by field name). It is a request to the platform owner (section 3.6) and is written here once for EPIC-CUS-04 and EPIC-CNT-03 to cite.

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name, folder or owner, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| AssistantSettingsProvider (libs/settings) | AssistantSettingsProvider in `libs/assistant`, reading through `AssistantSettingsPort` of EPIC-CUS-04 (over `TenantSettingsReader.assistant` of EPIC-TEN-01) | There is no `libs/settings` in the project structure; tenant values are read through one reader (rule T4) |
| SpeechPort and SpeechAdapter (libs/assistant) | SpeechPort, SpeechAdapter, SpeechFactory in `libs/speech`; the call itself is `SpeechCallRunner` of EPIC-CUS-04 | Rule T3: the technical lib holds the port, the adapter and the factory; the domain lib imports the port only |
| ChatGatewayAdapter (libs/assistant) | ConversationPort, ChatGatewayAdapter, InMemoryConversation, ConversationFactory | Rule B18 names a port, an adapter and a factory; EPIC-CUS-04 already cites these names |
| UnansweredQuestionRecorder, AssistantAnswerLog (also in EPIC-CUS-04 story 007) | Same names, designed in this LLD; the log method is `append`, as EPIC-CUS-04 calls it | One owner: written once here, cited in the LLD of EPIC-CUS-04 |
| SpeechPortAdapter and ChatGatewayAdapter (EPIC-CUS-04 stories 015, 016) | SpeechAdapter and ChatGatewayAdapter of this LLD | Same job, same owner; the call rules are `AssistantOutsideCalls` and `SpeechCallRunner` of EPIC-CUS-04 |
| QuestionHandoffService, SpeechInputService, ClipPolicy, ClipHolder (story hints) | Not built here: `QuestionIntakeService`, `SpeechIntakeService`, `SpeechClipPolicy` and `ClipDisposer` of EPIC-CUS-04 do the same jobs | Already written in LLD-EPIC-CUS-04; no second class |
| AssistantSettingsProvider save (phase 2) | Not built here: `AssistantSettingsService.save` of EPIC-TEN-01 | The contract API-SET-05 and 06 and its audit entry are owned there |
| ReviewForbiddenException, ReviewClosedException | AccessDeniedException and IllegalTransitionException of LLD-EPIC-PLT-01 | The platform already has both cases |
| RecordNotFoundException | Not needed in this epic | No route here reads a record by id; the admin reading (EPIC-CNT-03) has its own not-found case |
| SessionInvalidException (CUS-04 stories) | SessionGuard refusal of LLD-EPIC-PLT-01 | Platform class |
| AnswerAuditSample (name from the story) | AnswerAuditSample with AnswerAuditCommand in `apps/control-panel` | The audit is a run before launch, not a request; a command is the home for it ({blue}to confirm{/blue}) |

### 3.4 Classes cited from other epics

A class owned by another epic is not designed here. Every owner LLD in this table is now written; the stand-in is used only in tests.

| Class | Owner LLD | Status | How this epic uses it | Stand-in until it exists |
|---|---|---|---|---|
| AssistantSettingsPort, ChatAnswer, ChatResultValidator, ChatUnavailableException, AssistantOutsideCalls, SpeechCallRunner, ClipDisposer, SpeechClipPolicy, QuestionIntakeService, SpeechIntakeService, AnswerRecordingService | LLD-EPIC-CUS-04 | Written | `AssistantSettingsProvider.read` reads through `AssistantSettingsPort`; `ChatGatewayAdapter.ask` returns `ChatAnswer`, reads its call rule from `AssistantOutsideCalls` and throws `ChatUnavailableException`; `SpeechAdapter.toText` calls `SpeechCallRunner.run` | Stubs of the same ports in tests |
| TenantSettingsReader.assistant, AssistantSettingsService (read, save; API-SET-05, 06) | LLD-EPIC-TEN-01 | Written | `AssistantSettingsPort` is implemented over the reader; the saving and audit of a setting is theirs | `InMemoryAssistantSettings` (EPIC-CUS-04) |
| ChatPolicyService (mayUse, reportUse), LimitChecker (mayUse), UsageMeter (record) | LLD-EPIC-TNT-02 | Written | `FallbackLimitPolicy.isAllowed` asks `ChatPolicyService.mayUse` for the capability `model_calls`; `recordUse` calls `ChatPolicyService.reportUse` | `InMemoryChatPolicy` in the fakes of this epic |
| FileAddressService, SignedFileAddressAdapter (answer videos) | LLD-EPIC-CNT-01 | Written | Not used here; the video address belongs to EPIC-CUS-04 | None needed |
| ConnectorSecretStore (tenant provider keys) | LLD-EPIC-INT-02 | Written | The speech key is read through `KeyServicePort.getKey` by `SpeechCallRunner` (EPIC-CUS-04); see open point P-11 for the second path | Stand-in key reader in the speech fakes |
| ApprovedAnswerService (ST-CNT03-002-BE-01), UnansweredReviewService (ST-CNT03-004-BE-01; the story hint says UnansweredQuestionService), ChatContentService.read and record (ST-CNT03-006-BE-02; the platform side that gives the chat its content and calls `UnansweredQuestionRecorder.record` and `AssistantAnswerLog.record` of this LLD) | LLD-EPIC-CNT-03 | Written | The chat gets content through that epic; `UnansweredReviewService` reads `UnansweredQuestionRepository` of this LLD | None needed |
| Chat component | Separate code base (`backend/services/conversation-service`) | Outside this project | Reached only through `ConversationPort` | `InMemoryConversation` |
| Dealer console (FR-040) | LLD-EPIC-DLR-01 (`UnansweredQuestionReaderPort.forDealer`, ST-DLR01-004-BE-06) | Written | Reads counts of unanswered questions per dealer from the records of this LLD | None needed |
| StatusTransitionPolicy, PermissionResolver, HolderPolicy, FileChecker, OutsideCallClient, KeyServicePort, PlainDataReader and others | LLD-EPIC-PLT-01 | Written | Section 3.5 | None needed |

### 3.5 Platform security classes used (from LLD-EPIC-PLT-01)

| Platform class | How this epic uses it |
|---|---|
| RouteGuard | On the routes of EPIC-CUS-04 that call this epic; the services refuse a missing caller too |
| SessionGuard | Refuses a call without a valid session |
| BaseModel | Every model extends it; reads go through `forTenant` |
| TenantContext | `requireTenant` gives the tenant to the settings provider and repositories |
| TenantPolicyBuilder | Called in each migration |
| StrictValidationPipe | Checks the question text and clip fields on the routes of EPIC-CUS-04 |
| IdempotencyInterceptor | On the ask routes: the key reaches `AssistantAnswerLog.append`, so one entry is made for one question |
| RateLimiter | Counts fallback answers per session for the fallback rate |
| RateLimitGuard | Rule on the ask routes |
| FailClosedRunner | Wraps the fallback decision |
| StatusTransitionPolicy | `assertAllowed(ReviewTransitions.table, from, to)` |
| PermissionResolver | `has(caller, 'assistant.review')` in `FallbackReviewQueue.decide` |
| HolderPolicy | `assertHolder(review, caller)`: only the named reviewer acts |
| TransactionHelper | Unanswered record with audit; review step with audit |
| AuditWriter | One entry per review step and per limit reached |
| LogMasker | Masks any record logged by hand |
| MaskedLogger | All log lines of this epic |
| FileChecker | Second check of the real type, size and length of a speech clip inside `SpeechAdapter.toText` |
| OutsideCallClient | Every call to the chat (the speech call goes through `SpeechCallRunner`, which uses it) |
| KeyServicePort | Gives the speech key to `SpeechCallRunner` (EPIC-CUS-04); no key is read by this epic |
| PlainDataReader | Reads the body of the chat answer as plain data under a schema |
| AddressAllowList | Allowed addresses of the chat and speech services |
| OutsideAddresses | Gets three lines (chat, speech, language-model entry point) |
| StandardErrorFilter | Standard failure body without stack, provider name or key |
| ThreatNoteTemplate | Copied to make the assistant interface threat note |
| TenancyProbe | Entries for unanswered questions, answer log, usage and review |
| RbacMatrix | Entries for the review operation |
| SecurityEventEmitter | Alarm line when the chat or speech breaker opens |

### 3.6 Platform class missing (requests to the owner)

| Request | Why | Suggested place |
|---|---|---|
| `FreeTextMasker` (libs/common): mask numbers and names in free text | `LogMasker` masks values of named fields; a question typed or spoken by a customer is free text and can hold a name or a mobile number (AC-SEC-CUS-05-X-05) | Class added by this LLD in `libs/common/src/services/free-text-masker.service.ts` (epic-specific, add to platform) |
| Audio kinds in the allowed list of `FileChecker` | A speech clip is not a stored upload but must be checked by content, length and size like one | Add the audio kinds and the limits to the checker's settings (`AssistantConfig.clipKinds`); no new method |

### 3.7 Classes of this epic that other epics use (register)

Names, folders and methods are stable. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| AssistantSettingsProvider | `backend/libs/assistant/src/services/` | read | The adapters of this epic call read; the window of EPIC-CUS-04 reads the settings through AssistantSettingsPort directly and does not need it. | ST-CUS05-001-BE-02 |
| FallbackLimitPolicy | `backend/libs/assistant/src/policies/` | isAllowed, recordUse | Called by ChatGatewayAdapter.ask; no other epic calls it. | ST-CUS05-002-BE-01 |
| ChatPolicyPort | `backend/libs/assistant/src/ports/` | mayUse, reportUse | Implemented over ChatPolicyService of EPIC-TNT-02; tests use InMemoryChatPolicy. | ST-CUS05-002-BE-02 |
| SpeechPort | `backend/libs/speech/src/ports/` | toText, toSpeech | Domain code and the intake service of EPIC-CUS-04 import the port only. | ST-CUS05-003-BE-01 |
| SpeechAdapter | `backend/libs/speech/src/adapters/` | toText, toSpeech | Called through SpeechPort by SpeechIntakeService of EPIC-CUS-04; it delegates the outside call to SpeechCallRunner. | ST-CUS05-003-BE-02 |
| ConversationPort | `backend/libs/assistant/src/ports/` | ask | The one door to the conversation engine (B18); QuestionIntakeService of EPIC-CUS-04 calls ask. | ST-CUS05-005-BE-01 |
| UnansweredQuestionRepository | `backend/libs/assistant/src/repositories/unanswered-question/` | findByNormalised, insert, increment, listPaged | The content epic (EPIC-CNT-03) lists unanswered questions through listPaged (paged, B19). | ST-CUS05-006-BE-03 |
| FreeTextMasker | `backend/libs/common/src/services/` | mask | Mask names and numbers in any free text before it is stored or logged. | ST-CUS05-006-BE-04 |
| UnansweredQuestionRecorder | `backend/libs/assistant/src/services/` | record | Called by AnswerRecordingService of EPIC-CUS-04; the window service does not call it. | ST-CUS05-006-BE-06 |
| AnswerLogRepository | `backend/libs/assistant/src/repositories/answer-log/` | insert, findByKey, sample, markUnsafe | The audit sample and the review queue read it; no route changes or deletes an entry. | ST-CUS05-007-BE-03 |
| AssistantAnswerLog | `backend/libs/assistant/src/services/` | append | Called by AnswerRecordingService of EPIC-CUS-04. | ST-CUS05-007-BE-04 |
| FallbackReviewQueue | `backend/libs/assistant/src/services/` | flag, decide, nextForReviewer, isBlocked | ChatGatewayAdapter.ask calls flag; the content administration epic (EPIC-CNT-03, phase 2) calls nextForReviewer and decide from its routes. | ST-CUS05-008-BE-05 |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |

**Database items.** Tables of section 5: `unanswered_question`, `answer_log`, `fallback_review`, `answer_audit`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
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
```

An arrow means "may import"; a dotted arrow is a call to an outside address through the platform client. `libs/assistant` (domain) imports `libs/speech` and `libs/messaging` (technical, lower layers); no app code is imported by a lib (B3).

### 4.2 Fallback review life (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Flagged: FallbackReviewQueue.flag (a fallback answer was given)
  Flagged --> Approved: decide approve (named reviewer)
  Flagged --> Unsafe: decide unsafe (named reviewer)
  Approved --> [*]
  Unsafe --> [*]
```

### 4.3 Front-end folders

None. This epic has no front-end slice; the assistant card and the conversation window are EPIC-CUS-04, and the admin screens for settings, unanswered questions and review are phase 2 (EPIC-CNT-03).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01).{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| unanswered_question | libs/assistant | id, tenant_id, normalised_text, text_masked, dealer_id, count, first_seen, last_seen, status | No customer id; unique on tenant and normalised text; read by EPIC-CNT-03 through the repository | 05-X-02, 05-X-05, 05-X-08 |
| answer_log | libs/assistant | id, tenant_id, idempotency_key, question_masked, answer_kind (approved, fallback, refusal), approved_answer_id and version or model reference, fallback, unsafe, language, created_at | Insert only (the application user has no update or delete right); unique on tenant and key | 05-X-09, 05-X-14 |
| fallback_review | libs/assistant | id, tenant_id, answer_log_id, status (flagged, approved, unsafe), reviewer_id, decided_at | Moves only along the allowed steps | 05-X-03, 05-X-04 |
| answer_audit | libs/assistant | id, tenant_id, sample (answer ids), marks, correct_share, unsafe_count, signer, signed_on, result | Kept after the run; never changed | none |
| assistant_settings, tenant limit and usage tables | libs/tenants (owners: EPIC-TEN-01, EPIC-TNT-02) | as in their LLD | Read here through `AssistantSettingsPort` and `ChatPolicyService`; not created by this epic; the fallback usage count is `UsageMeter` of EPIC-TNT-02 | 05-X-02, 05-X-10 |
| idempotency_record, audit_entry | libs/core, libs/audit (LLD-EPIC-PLT-01) | as in the platform LLD | Reused | 05-X-09, 05-X-14 |

{/blue}

Read and write per story (tables of other epics are read only, through a port):

| Story | Reads | Writes |
|---|---|---|
| 001 | assistant_settings (through the port) | none |
| 002 | assistant_settings, tenant limit and live counter (EPIC-TNT-02) | usage record through ChatPolicyService, audit_entry (limit reached) |
| 003 | assistant_settings (clip limits) | none (the clip is never stored) |
| 004 | tenant speech mapping, keys (key service) | none |
| 005 | assistant_settings, limit answer | fallback_review (through slice 8) |
| 006 | unanswered_question | unanswered_question, audit_entry |
| 007 | answer_log | answer_log (insert only), audit_entry |
| 008 | fallback_review, answer_log | fallback_review, audit_entry |
| 009 | answer_log | answer_audit |

## 6. Slices

9 slices, 51 files (sub-tasks), 50 classes. A slice is one story, with its classes; front-end slices are per screen group and list the high-fidelity (HF) screens and states. Sub-task kinds: **BE** back-end code (49), **FE** front-end code (0), **IN** infrastructure, rule and document items (2). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository folder (`contract.ts`, `database.ts`, `index.ts`) has one ID. A file that several stories touch has one ID per story, the first `new`, the others `extend`. Each class is planned within 250 lines and each method within 30 lines.

### Slice 1: Tenant's assistant settings and wording for the chat (US-CUS05-001)

Story: Platform gives the chat the tenant's assistant settings and wording. Type: BE. Size: Medium. Screens: none. Criteria served: 05-X-02 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-001-BE-01 | `backend/libs/assistant/src/interfaces/assistant-settings.interface.ts` | AssistantSettings: (interface) | - | none | new |
| ST-CUS05-001-BE-02 | `backend/libs/assistant/src/services/assistant-settings-provider.service.ts` | AssistantSettingsProvider: read | 05-X-02 | none | new |
| ST-CUS05-001-BE-03 | `backend/libs/assistant/src/errors/settings-not-found.exception.ts` | SettingsNotFoundException: toBody | - | none | new |
| ST-CUS05-001-BE-04 | `backend/config/assistant.ts` | AssistantConfig: defaults, engine, clipKinds | - | none | new |
| ST-CUS05-001-BE-05 | `backend/libs/assistant/src/module.ts` | AssistantModule: providers | - | none | extend |
| ST-CUS05-001-BE-06 | `backend/libs/assistant/src/index.ts` | AssistantIndex: exports | - | none | extend |
| ST-CUS05-001-BE-07 | `backend/tests/tenancy/assistant.tenancy.ts` | AssistantTenancyEntries: register | 05-X-02 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssistantSettingsProvider.read | 1 TenantContext.requireTenant (the tenant is the session's, never the request's; **control**: another tenant's values are never returned). 2 AssistantSettingsPort.read (EPIC-CUS-04, over TenantSettingsReader.assistant of EPIC-TEN-01) for the fallback switch, the label, the limits and the recorded acceptance. 3 Fill each empty value from AssistantConfig.defaults: voice conversation 300 seconds, spoken question 30 seconds, fallback label Agent response, assistant label AI assistant. 4 The fallback stays off until its acceptance with the guardrails is recorded for the tenant (FR-026.9). 5 Hinglish is not a setting: it is a speech-input mode under Hindi or English; the screen language stays English or Hindi. | TenantContext.requireTenant, AssistantSettingsPort.read, AssistantConfig.defaults |

### Slice 2: May the fallback answer be used, and count its use (US-CUS05-002)

Story: Platform decides whether the fallback answer may be used and counts its use per tenant. Type: BE. Size: Medium. Screens: none. Criteria served: 05-X-10, 05-X-11 (AC-SEC-CUS-nn).

The limit and the count are owned by EPIC-TNT-02 (the limit and usage tables, `LimitChecker`, `UsageMeter`, `ChatPolicyService`). This epic adds only the decision, which also needs the tenant's switch and acceptance, and the rate rule per session (TBD-CUS05-04).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-002-BE-01 | `backend/libs/assistant/src/policies/fallback-limit.policy.ts` | FallbackLimitPolicy: isAllowed, recordUse | 05-X-10, 05-X-11 | none | new |
| ST-CUS05-002-BE-02 | `backend/libs/assistant/src/ports/chat-policy.port.ts` | ChatPolicyPort: mayUse, reportUse | - | none | new |
| ST-CUS05-002-BE-03 | `backend/libs/assistant/src/ports/chat-policy.fakes.ts` | InMemoryChatPolicy: mayUse, reportUse, seed | - | none | new |
| ST-CUS05-002-BE-04 | `backend/libs/assistant/src/errors/fallback-not-allowed.exception.ts` | FallbackNotAllowedException: toBody | 05-X-11 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| FallbackLimitPolicy.isAllowed | 1 Run inside FailClosedRunner.run (**control**: any error in this check or in the settings lookup means not allowed, the failure is logged without personal data and nothing is counted). 2 AssistantSettingsProvider.read for the switch and the recorded acceptance; switch off or no acceptance means not allowed. 3 RateLimiter.hit on the session's fallback rule (**control**: a rate beyond the stated rate means not allowed). 4 ChatPolicyPort.mayUse(tenant, 'model_calls') answers from the live counter of EPIC-TNT-02; at the limit answer not allowed and write AuditWriter.record. 5 Otherwise allowed. | FailClosedRunner.run, AssistantSettingsProvider.read, RateLimiter.hit, ChatPolicyPort.mayUse, AuditWriter.record |
| FallbackLimitPolicy.recordUse | ChatPolicyPort.reportUse with the use id of the answer when the fallback answer is actually given; the same id twice counts once (UsageMeter of EPIC-TNT-02). This epic keeps no count of its own. | ChatPolicyPort.reportUse |

### Slice 3: Speech to text; the clip is discarded (US-CUS05-003)

Story: Platform turns a customer's speech into text and discards the clip. Type: BE. Size: High. Screens: none. Criteria served: 05-X-05, 05-X-06, 05-X-07 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-003-BE-01 | `backend/libs/speech/src/ports/speech.port.ts` | SpeechPort: toText, toSpeech | - | none | new |
| ST-CUS05-003-BE-02 | `backend/libs/speech/src/adapters/speech.adapter.ts` | SpeechAdapter: toText, toSpeech | 05-X-05, 05-X-06, 05-X-07 | none | new |
| ST-CUS05-003-BE-03 | `backend/libs/assistant/src/policies/voice-budget.policy.ts` | VoiceBudgetPolicy: assertWithinBudget | - | none | new |
| ST-CUS05-003-BE-04 | `backend/libs/speech/src/errors/speech-unavailable.exception.ts` | SpeechUnavailableException: toBody | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| SpeechAdapter.toText | 1 FileChecker.check again on the clip (**control**: real type read from the first bytes, length and size against the tenant's spoken-question limit; the first check is `SpeechClipPolicy` of EPIC-CUS-04, this one stops a clip that reaches the adapter another way). 2 VoiceBudgetPolicy.assertWithinBudget against the tenant's voice conversation length; when used up speech is refused and typing works. 3 SpeechCallRunner.run(tenant, clip, 'toText') of EPIC-CUS-04: it reads the key through KeyServicePort.getKey (**control**: the key is never in code, logs or responses), calls the provider through OutsideCallClient, disposes of the clip in a `finally` step through ClipDisposer (**control**: no recording stored) and logs through MaskedLogger and LogMasker (**control**: no clip, name or number in any log). 4 Return the text; on failure SpeechUnavailableException (state speech-not-available). | FileChecker.check, VoiceBudgetPolicy.assertWithinBudget, SpeechCallRunner.run, KeyServicePort.getKey, ClipDisposer.dispose, MaskedLogger.log |

### Slice 4: The tenant's own speech service (speech to text, text to speech) (US-CUS05-004)

Story: Tenant's own speech service delivers speech to text and text to speech. Type: INT. Size: Medium. Screens: none. Criteria served: none (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-004-BE-01 | `backend/libs/speech/src/factory/speech.factory.ts` | SpeechFactory: forTenant | - | none | new |
| ST-CUS05-004-BE-02 | `backend/libs/speech/src/ports/speech.fakes.ts` | InMemorySpeech: toText, toSpeech | - | none | new |
| ST-CUS05-004-BE-03 | `backend/libs/speech/src/errors/speech-not-configured.exception.ts` | SpeechNotConfiguredException: toBody | - | none | new |
| ST-CUS05-004-BE-04 | `backend/libs/speech/src/errors/speech-provider-failed.exception.ts` | SpeechProviderFailedException: toBody | - | none | new |
| ST-CUS05-004-BE-05 | `backend/config/outside-addresses.ts` | OutsideAddresses: list | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| SpeechFactory.forTenant | Read the tenant's speech mapping (language to voice and recogniser) through AssistantSettingsProvider.read; no mapping means SpeechNotConfiguredException; return `SpeechAdapter` set up for the tenant's provider. {blue}The provider is not chosen yet (OI-002): one provider entry (address, call rule, key name) is added to OutsideAddresses and AssistantOutsideCalls when it is chosen{/blue}. A provider failure becomes SpeechProviderFailedException without provider detail (no key, no provider message). | AssistantSettingsProvider.read, AddressAllowList.assertAllowed |

### Slice 5: Hand the question to the chat component and take back the answer (US-CUS05-005)

Story: Platform hands the question to the chat component and takes back the answer. Type: INT. Size: High. Screens: none. Criteria served: 05-X-01, 05-X-12, 05-X-13, 05-X-15 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-005-BE-01 | `backend/libs/assistant/src/ports/conversation.port.ts` | ConversationPort: ask | - | none | new |
| ST-CUS05-005-BE-02 | `backend/libs/assistant/src/adapters/chat-gateway.adapter.ts` | ChatGatewayAdapter: ask | 05-X-01, 05-X-12, 05-X-13 | none | new |
| ST-CUS05-005-BE-03 | `backend/libs/assistant/src/adapters/in-memory-conversation.adapter.ts` | InMemoryConversation: ask, seed | - | none | new |
| ST-CUS05-005-BE-04 | `backend/libs/assistant/src/factory/conversation.factory.ts` | ConversationFactory: pick | - | none | new |
| ST-CUS05-005-BE-05 | `backend/config/outside-addresses.ts` | OutsideAddresses: list | - | none | extend |
| ST-CUS05-005-IN-01 | `docs/foundation/threat-notes/ASSISTANT-INTERFACE-THREAT-NOTE.md` | AssistantThreatNote: copyFor | 05-X-15 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| ChatGatewayAdapter.ask | 1 Refuse when the caller context holds no signed-in customer (AccessDeniedException; **control**, on top of the route guards of EPIC-CUS-04). 2 AssistantSettingsProvider.read, then FallbackLimitPolicy.isAllowed gives the fallback flag to the chat. 3 OutsideCallClient.call to the chat address on the allowed list, with the time limit, tries and key name of AssistantOutsideCalls.chatRule (EPIC-CUS-04) (**control**: a slow or failing chat becomes ChatUnavailableException, the tenant's try-again message, typing and approved answers still work; the call uses the breaker). 4 The tenant goes in a header, never in the body (T2). 5 PlainDataReader.parse reads the answer under the shape of ChatAnswer (EPIC-CUS-04); ChatResultValidator of EPIC-CUS-04 checks it, and a failed check is treated as a failure. 6 On a fallback answer FallbackLimitPolicy.recordUse and FallbackReviewQueue.flag. 7 Return the ChatAnswer. Any failure maps to ChatUnavailableException with the standard failure body without stack, provider name or key (**control**). The record of the answer is made by AnswerRecordingService of EPIC-CUS-04, which calls UnansweredQuestionRecorder.record and AssistantAnswerLog.append. | AssistantSettingsProvider.read, FallbackLimitPolicy.isAllowed, OutsideCallClient.call, AddressAllowList.assertAllowed, PlainDataReader.parse, ChatResultValidator.validate, FallbackLimitPolicy.recordUse, FallbackReviewQueue.flag |
| AssistantThreatNote.copyFor | **control** Copy ThreatNoteTemplate for the assistant interface (gap G8): what crosses the boundary, who can send what, what is checked on each side; reviewed before launch. | ThreatNoteTemplate.copyFor |

Sequence of a question (the key flow of this epic):

```mermaid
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
```

### Slice 6: Record a question with no approved answer, without personal details (US-CUS05-006)

Story: Platform records a question with no approved answer, without personal details. Type: BE. Size: Medium. Screens: none. Criteria served: 05-X-02, 05-X-05, 05-X-08 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-006-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_unanswered_question.ts` | CreateUnansweredQuestionMigration: up, down | 05-X-02 | none | new |
| ST-CUS05-006-BE-02 | `backend/libs/assistant/src/models/unanswered-question.model.ts` | UnansweredQuestionModel: (model, extends BaseModel) | - | none | new |
| ST-CUS05-006-BE-03 | `backend/libs/assistant/src/repositories/unanswered-question/contract.ts` | UnansweredQuestionRepository: findByNormalised, insert, increment, listPaged | 05-X-02 | none | new |
| ST-CUS05-006-BE-04 | `backend/libs/common/src/services/free-text-masker.service.ts` | FreeTextMasker: mask | 05-X-05 | none | new |
| ST-CUS05-006-BE-05 | `backend/libs/assistant/src/services/question-normaliser.service.ts` | QuestionNormaliser: normalise | - | none | new |
| ST-CUS05-006-BE-06 | `backend/libs/assistant/src/services/unanswered-question-recorder.service.ts` | UnansweredQuestionRecorder: record | 05-X-08 | none | new |
| ST-CUS05-006-BE-07 | `backend/libs/assistant/src/errors/masking-failed.exception.ts` | MaskingFailedException: toBody | 05-X-05 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| UnansweredQuestionRecorder.record | 1 Take the question text, dealer and date from the answered question; there is no customer id. 2 FreeTextMasker.mask removes numbers and names (**control**: when masking fails nothing is stored, MaskingFailedException). 3 QuestionNormaliser.normalise (trim and lower-case, {blue}exact match after that, to confirm{/blue}). 4 In TransactionHelper.run: UnansweredQuestionRepository.findByNormalised for the tenant; add one to the count, or insert a record with count 1 (the text is kept as plain data and never interpreted; **control**). 5 AuditWriter.record. Nothing is returned to the customer. | FreeTextMasker.mask, QuestionNormaliser.normalise, UnansweredQuestionRepository.findByNormalised, UnansweredQuestionRepository.insert, UnansweredQuestionRepository.increment, TransactionHelper.run, AuditWriter.record |
| UnansweredQuestionRepository.findByNormalised | Built from UnansweredQuestionModel through BaseModel.forTenant (**control**: only the tenant's own records; row-level policy by TenantPolicyBuilder.apply in the migration). | BaseModel.forTenant, TenantContext.requireTenant |

### Slice 7: Log every answer with its source for audit (US-CUS05-007)

Story: Platform logs every answer with its source for audit. Type: BE. Size: Medium. Screens: none. Criteria served: 05-X-09, 05-X-14 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-007-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_answer_log.ts` | CreateAnswerLogMigration: up, down | 05-X-09 | none | new |
| ST-CUS05-007-BE-02 | `backend/libs/assistant/src/models/answer-log.model.ts` | AnswerLogModel: (model, extends BaseModel) | - | none | new |
| ST-CUS05-007-BE-03 | `backend/libs/assistant/src/repositories/answer-log/contract.ts` | AnswerLogRepository: insert, findByKey, sample, markUnsafe | 05-X-09 | none | new |
| ST-CUS05-007-BE-04 | `backend/libs/assistant/src/services/assistant-answer-log.service.ts` | AssistantAnswerLog: append | 05-X-14, 05-X-09 | none | new |
| ST-CUS05-007-BE-05 | `backend/libs/assistant/src/errors/answer-log-write.exception.ts` | AnswerLogWriteException: toBody | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssistantAnswerLog.append | 1 FreeTextMasker.mask on the question (**control**: no name, number or recording in the entry). 2 AnswerLogRepository.findByKey with the idempotency key: when seen, return the first entry (**control**: one entry and one count for the same question sent twice). 3 AnswerLogRepository.insert with the answer kind and the version of the approved answer or the model reference (insert only: the application user has no update or delete right). 4 AuditWriter.record who, what, when, result (**control**, also for a fallback review in slice 8). 5 A write error throws AnswerLogWriteException and the answer is not shown as logged. | FreeTextMasker.mask, AnswerLogRepository.findByKey, AnswerLogRepository.insert, AuditWriter.record |

### Slice 8: Safety team reviews fallback answers (unsafe or approved) (US-CUS05-008)

Story: Safety team reviews fallback answers and marks them unsafe or approves them. Type: BE. Size: Medium. Screens: none. Criteria served: 05-X-03, 05-X-04 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-008-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_fallback_review.ts` | CreateFallbackReviewMigration: up, down | 05-X-03 | none | new |
| ST-CUS05-008-BE-02 | `backend/libs/assistant/src/models/fallback-review.model.ts` | FallbackReviewModel: (model, extends BaseModel) | - | none | new |
| ST-CUS05-008-BE-03 | `backend/libs/assistant/src/repositories/fallback-review/contract.ts` | FallbackReviewRepository: insert, findForReviewer, setDecision | - | none | new |
| ST-CUS05-008-BE-04 | `backend/libs/assistant/src/policies/review-transitions.policy.ts` | ReviewTransitions: table | 05-X-03 | none | new |
| ST-CUS05-008-BE-05 | `backend/libs/assistant/src/services/fallback-review-queue.service.ts` | FallbackReviewQueue: flag, decide, nextForReviewer, isBlocked | 05-X-03, 05-X-04 | none | new |
| ST-CUS05-008-BE-06 | `backend/tests/rbac/assistant.rbac.ts` | AssistantRbacEntries: register | 05-X-03 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| FallbackReviewQueue.decide | 1 PermissionResolver.has(caller, 'assistant.review') (**control**: a person without the role is refused and logged). 2 FallbackReviewRepository.findForReviewer for the tenant; HolderPolicy.assertHolder (**control**: only the named reviewer acts, others are refused and logged). 3 StatusTransitionPolicy.assertAllowed(ReviewTransitions.table, FLAGGED, decision); a closed review gives the illegal-step error. 4 FallbackReviewRepository.setDecision and, on unsafe, AnswerLogRepository.markUnsafe so that isBlocked stops that answer being shown or promoted for that question. 5 AuditWriter.record each step in the same transaction. | PermissionResolver.has, HolderPolicy.assertHolder, StatusTransitionPolicy.assertAllowed, FallbackReviewRepository.setDecision, AnswerLogRepository.markUnsafe, AuditWriter.record |
| FallbackReviewQueue.flag | Insert a FLAGGED review for each fallback answer when it is given; {blue}who the named reviewer is, and how an answer is assigned, is not stated in the FRD: suggested, the safety team of the tenant, assigned in turn (TBD-CUS05-03){/blue}. | FallbackReviewRepository.insert |

### Slice 9: Audit the answers before launch (US-CUS05-009)

Story: Content owner and safety team audit the answers before launch. Type: INT. Size: Low. Screens: none. Criteria served: none (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS05-009-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_answer_audit.ts` | CreateAnswerAuditMigration: up, down | - | none | new |
| ST-CUS05-009-BE-02 | `backend/libs/assistant/src/models/answer-audit.model.ts` | AnswerAuditModel: (model, extends BaseModel) | - | none | new |
| ST-CUS05-009-BE-03 | `backend/libs/assistant/src/repositories/answer-audit/contract.ts` | AnswerAuditRepository: insert, find | - | none | new |
| ST-CUS05-009-BE-04 | `backend/libs/assistant/src/services/answer-audit-sample.service.ts` | AnswerAuditSample: draw, mark, close | - | none | new |
| ST-CUS05-009-BE-05 | `backend/libs/assistant/src/errors/audit-not-passed.exception.ts` | AuditNotPassedException: toBody | - | none | new |
| ST-CUS05-009-BE-06 | `backend/apps/control-panel/src/commands/answer-audit.command.ts` | AnswerAuditCommand: run | - | none | new |
| ST-CUS05-009-IN-01 | `docs/foundation/answer-audit-sheet.md` | AnswerAuditSheet: record | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AnswerAuditSample.draw / mark / close | draw: AnswerLogRepository.sample of at least the agreed number of answers ({blue}100, tenant confirms, P-8 of the stories{/blue}), masked. mark: record each answer as correct, wrong or unsafe. close: compute the share of correct answers and the number of unsafe ones, keep the sample, the result, the signer and the date; the stored result is never changed; a failed audit raises AuditNotPassedException and the launch waits. The run is repeated when the content or the fallback changes materially. | AnswerLogRepository.sample, AnswerAuditRepository.insert |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-AST-03 typed question, API-AST-04 spoken question | US-CUS04-003, 004 (EPIC-CUS-04) | Their `QuestionIntakeService` and `SpeechIntakeService` call `ConversationPort.ask` and `SpeechPort.toText` of this LLD; the routes and DTOs are not written here |
| API-AST-01 window, API-AST-06 messages | US-CUS04-001, 006 (EPIC-CUS-04) | The window reads `AssistantSettingsPort`; this epic does not change those routes |
| API-SET-05, API-SET-06 assistant settings | US-TEN01-006 (EPIC-TEN-01) | Saved by `AssistantSettingsService` there; this epic only reads the result |
| Unanswered questions list and review (EPIC-CNT-03, phase 2) | US-CNT03-004, 011 | Read `UnansweredQuestionRepository.listPaged` and call `FallbackReviewQueue` |
| Language-model usage limit | US-TNT02 (EPIC-TNT-02) | `FallbackLimitPolicy` asks `ChatPolicyService`; no operation of its own |
| Chat component API | chat team (separate code base) | `ConversationPort` is the only door; the agreed contract lives in `backend/services/conversation-service/contract/` |
| none owned | - | This epic has no operation of its own |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 15 security criteria of the epic's stories are here. A code that does not apply shows N/A with its reason. Every row says `Reuse <platform class> (LLD-EPIC-PLT-01)` or `New`; the Class.method and sub-task are those of this epic's own slice that calls or configures the platform class.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | A caller without a signed-in session - when they call an assistant operation or read unanswered questions : the server refuses with the standard error and writes a security-log entry. | US-CUS05-005 | ChatGatewayAdapter.ask | ST-CUS05-005-BE-02 | AC-SEC-CUS-05-X-01 | Reuse RouteGuard and SessionGuard (LLD-EPIC-PLT-01) |
| A01 | A signed-in user of one tenant - when they change an id to another tenant's question record or answer : it is not returned; unanswered questions and the answer log are visible only inside the tenant. | US-CUS05-001 | UnansweredQuestionRepository.findByNormalised | ST-CUS05-006-BE-03 | AC-SEC-CUS-05-X-02 | Reuse BaseModel and TenantContext (LLD-EPIC-PLT-01) |
| A01 | A content owner or safety reviewer action (mark unsafe, make approved answer) - when someone without that role tries it : it is refused and logged. | US-CUS05-008 | FallbackReviewQueue.decide | ST-CUS05-008-BE-05 | AC-SEC-CUS-05-X-03 | Reuse PermissionResolver (LLD-EPIC-PLT-01) |
| A01 | A fallback answer waiting for review - when a person who is not the named reviewer tries to act on it : it is refused and logged. | US-CUS05-008 | FallbackReviewQueue.decide | ST-CUS05-008-BE-05 | AC-SEC-CUS-05-X-04 | Reuse HolderPolicy (LLD-EPIC-PLT-01) |
| A02 | A speech clip, a typed question or a stored record - when it is read from storage or from a log line : no voice recording, name or mobile number is present and sensitive fields are masked. | US-CUS05-003 | SpeechAdapter.toText | ST-CUS05-003-BE-02 | AC-SEC-CUS-05-X-05 | Reuse LogMasker and MaskedLogger (LLD-EPIC-PLT-01) |
| A02 | The tenant's speech keys and language-model keys - when the repository, build images and logs are scanned : no key is found; keys are read per tenant from the secrets store. | US-CUS05-004 | SpeechAdapter.toText | ST-CUS05-003-BE-02 | AC-SEC-CUS-05-X-06 | Reuse KeyServicePort (LLD-EPIC-PLT-01) |
| A03 | A speech clip that is of the wrong type, too long or too large - when it is sent : it is refused with the standard error and nothing is kept. | US-CUS05-003 | SpeechAdapter.toText | ST-CUS05-003-BE-02 | AC-SEC-CUS-05-X-07 | Reuse FileChecker (LLD-EPIC-PLT-01) |
| A03 | A question or label that contains hostile strings or markup - when it is stored, shown to the content owner or shown to the customer : it is plain text and no query or script runs. | US-CUS05-006 | UnansweredQuestionRecorder.record | ST-CUS05-006-BE-06 | AC-SEC-CUS-05-X-08 | New |
| A04 | The same question sent twice - when the second arrives : it has no second effect: one answer log entry and one count increase. | US-CUS05-007 | AssistantAnswerLog.append | ST-CUS05-007-BE-04 | AC-SEC-CUS-05-X-09 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | A tenant's fallback usage limit and a request rate beyond the stated rate - when a question is sent : the fallback is not called past the limit and the request is limited with the standard error. | US-CUS05-002 | FallbackLimitPolicy.isAllowed | ST-CUS05-002-BE-01 | AC-SEC-CUS-05-X-10 | Reuse RateLimiter (LLD-EPIC-PLT-01) |
| A04 | An error inside the answer check or the settings lookup - when the question is handled : the fallback is not used and the tenant's refusal message is shown, never an unchecked answer. | US-CUS05-002 | FallbackLimitPolicy.isAllowed | ST-CUS05-002-BE-01 | AC-SEC-CUS-05-X-11 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A04 | The assistant interface - when the design is reviewed : a threat note for the assistant exists (gap G8). | US-CUS05-005 | AssistantThreatNote.copyFor | ST-CUS05-005-IN-01 | AC-SEC-CUS-05-X-15 | Reuse ThreatNoteTemplate (LLD-EPIC-PLT-01) |
| A05 | A failure - when the server answers : the body is the standard failure body without stack, provider name or key. | US-CUS05-005 | ChatGatewayAdapter.ask | ST-CUS05-005-BE-02 | AC-SEC-CUS-05-X-13 | Reuse StandardErrorFilter (LLD-EPIC-PLT-01) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no new library is added as a control; the speech and language-model software kits are chosen at dependency review (LLD-EPIC-PLT-01) and no criterion of the stories names one |
| A07 | Sign-in, session, passwords | none | N/A | none | none | Not applicable: this epic has no sign-in, session or password of its own; the session of the customer is checked by SessionGuard on the routes of EPIC-CUS-04 (LLD-EPIC-PLT-01) |
| A08 | Integrity of files, updates and data in transit | none | N/A | none | none | Not applicable: no file is stored and no signed update is made; the speech clip is checked by `FileChecker` (see A03) and discarded |
| A09 | An answer, a fallback review or a setting change (switch, limit, label) - when it happens : an entry with who, what, when and result is written to the audit log. | US-CUS05-001 | AssistantAnswerLog.append | ST-CUS05-007-BE-04 | AC-SEC-CUS-05-X-14 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A10 | A slow or failing speech service, language model or chat component - when the platform calls it : the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | US-CUS05-004 | ChatGatewayAdapter.ask | ST-CUS05-005-BE-02 | AC-SEC-CUS-05-X-12 | Reuse OutsideCallClient and AddressAllowList (LLD-EPIC-PLT-01) |

The classes of the rows above that read Reuse are those of the platform register (section 3.5). Rows that say New are listed in section 3.7 or in the slice that adds them.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Chat component (separate code base) and its contract | Outside the project; contract by the chat team (TBD-CUS05-01, 02) | Slice 5 | `ConversationPort`, `ChatGatewayAdapter` | `InMemoryConversation` |
| Tenant assistant settings | Written (LLD-EPIC-TEN-01, through `AssistantSettingsPort` of LLD-EPIC-CUS-04) | Slices 1 to 4 | `AssistantSettingsProvider` | `InMemoryAssistantSettings` |
| Tenant speech service | TBD-Future (provider not chosen, OI-002, TBD-CUS05-05); key read through `KeyServicePort` | Slices 3, 4 | `SpeechAdapter`, `SpeechFactory` | `InMemorySpeech` |
| Routes and intake for typed and spoken questions | Written (LLD-EPIC-CUS-04) | Slices 3, 5 | Their services call our ports | Unit tests call the adapters |
| Approved answers and content for the chat | TBD-Future (EPIC-CNT-03) | Slice 5 | Through the chat adapter of that epic | `InMemoryConversation` |
| Usage limit and count of the fallback | Written (LLD-EPIC-TNT-02, `ChatPolicyService`) | Slice 2 | `ChatPolicyPort` | `InMemoryChatPolicy` |
| Outside-call client, allowed addresses, breaker | Written (LLD-EPIC-PLT-01) | Slices 3, 5 | `OutsideCallClient` | None needed |

### 8.2 What other epics need from this one

EPIC-CUS-04 calls `ConversationPort.ask` and `SpeechPort.toText`, and cites `UnansweredQuestionRecorder.record` and `AssistantAnswerLog.append` from its `AnswerRecordingService`. EPIC-CNT-03 calls `UnansweredQuestionRepository.listPaged` and `FallbackReviewQueue` from its phase 2 routes. The dealer console (FR-040) reads counts of unanswered questions.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| EPIC-CUS-04 names `UnansweredQuestionRecorder`, `AssistantAnswerLog`, `ChatGatewayAdapter` and the speech adapter in its stories 007, 015, 016 | Two designs of one class | Settled in the two LLDs: this LLD owns the four classes, the LLD of EPIC-CUS-04 cites them and writes the window side (point P-1) |
| The chat contract is not written | Adapter cannot be finished | Port and stand-in first; the adapter is tested against the contract file when the chat team delivers it |
| The speech provider is not chosen | No real speech to text | Port, factory and stand-in; one provider entry when chosen |
| Masking of names in free text is imperfect | A name may be stored | `FreeTextMasker` is conservative and the record has no customer id; {blue}tested with a list of sample questions{/blue} |
| Prompt-injection and output checks are not a built control (gap G9) | Unsafe answer reaches a customer | Outside this epic (chat code base); `ChatResultValidator` of EPIC-CUS-04 checks form only; the review queue and audit sample catch the rest |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Settings provider, defaults, tenancy entries | 1 | LLD-EPIC-PLT-01 classes; `AssistantSettingsPort` stand-in |
| 2 | Free-text masker, unanswered questions, answer log | 6, 7 | step 1 |
| 3 | Fallback limit policy and review queue | 2, 8 | steps 1 and 2; `InMemoryChatPolicy` |
| 4 | Speech port, adapter, factory, voice budget | 3, 4 | step 1; `SpeechCallRunner` of EPIC-CUS-04 or its stand-in |
| 5 | Chat port, adapter, factory, threat note | 5 | steps 1 to 4 |
| 6 | Pre-launch answer audit | 9 | step 2 |

## 10. Test plan summary

Counted from the stories: 9 stories, 41 acceptance criteria of which 22 are security rows (15 distinct AC-SEC criteria). The security tests (S) come one per criterion from the table of section 7a. 40 files carry logic and get a unit test file.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` / `*.test.tsx` beside the class | 40 files | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 19 (one per non-security criterion of the back-end and integration stories) | same |
| Contract (C) | contract test against `docs/openapi` | 0 (one per operation owned: request, response shape, error codes) | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 15 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 0 here; the typed and spoken question journeys of EPIC-CUS-04 exercise these classes against the stand-in chat | same |
| UX | `frontend/tests/ux` | 0 (one per HF screen and state of the stories) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | IT-AST-CHAT (hand-off to the chat contract) and IT-AST-SPEECH (speech adapter against the stand-in), owned with EPIC-CUS-04 | same |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the criteria of section 7a; N: one per refusal row of the steps tables; F: the rate limits named in the stories{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | EPIC-CUS-04 stories 007, 015, 016 name `UnansweredQuestionRecorder`, `AssistantAnswerLog`, `ChatGatewayAdapter` and the speech adapter as this epic's stories 003 to 007 do | This LLD owns the four classes; the LLD of EPIC-CUS-04 already cites them and writes `QuestionIntakeService`, `SpeechIntakeService`, `AnswerRecordingService`, `SpeechCallRunner`. The owner confirms |
| P-2 | Where the tenant's assistant settings class lives (hint `libs/settings`) | `AssistantSettingsProvider` in `libs/assistant` over `AssistantSettingsPort` (EPIC-CUS-04) and `TenantSettingsReader` (EPIC-TEN-01), rule T4; the save is `AssistantSettingsService` of EPIC-TEN-01 |
| P-3 | Usage limit of the fallback and who counts it | EPIC-TNT-02 owns the limit and the count (`ChatPolicyService`); this epic asks and reports. The calendar month is theirs |
| P-4 | Grouping of unanswered questions | Exact match after trimming and lower-casing; masking before storage |
| P-5 | Who is the named reviewer of a fallback answer and how it is assigned | The safety team of the tenant, assigned in turn |
| P-6 | A fallback answer marked unsafe | `isBlocked` stops it being shown or promoted for that question; the chat team honours the flag |
| P-7 | Sample size of the pre-launch audit | At least 100 answers, signed by the safety team, the tenant confirms the number |
| P-8 | Built-in answer path and prompt-injection checks | Out of scope (chat code base, gap G9); `ConversationFactory` has only the chat adapter and the stand-in |
| P-9 | Speech provider | Not chosen (OI-002); one provider entry behind `SpeechPort` |
| P-10 | `AnswerAuditSample` as a command in `apps/control-panel` | Accept; no screen is planned for it |
| P-11 | Two ways to read a tenant's provider key: `KeyServicePort.getKey` (EPIC-CUS-04) and `SecretsStorePort` through `ConnectorSecretStore` (EPIC-INT-02) | {blue}Suggested: `KeyServicePort.getKey` delegates to the secrets store for tenant keys, so there is one reader; the owner of EPIC-INT-02 and EPIC-CUS-04 confirm{/blue} |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
