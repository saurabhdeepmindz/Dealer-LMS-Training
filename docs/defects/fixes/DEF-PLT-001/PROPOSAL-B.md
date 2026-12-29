# DEF-PLT-001 · No application can start · fix proposal B: wiring and stand-ins

29 Dec 2026. Status: **Fix proposed. The refusal of the stand-ins is tried; the wiring is not.**

## What happens

Only `customer-api` lists controllers, and only certificates, assessment and assistant have providers. Identity and programme controllers are not registered. About forty outside parts have only an in-memory class for tests.

## Proposed wiring

| # | Change |
|---|---|
| 1 | Every library with a controller in `customer-api` gets module providers: identity, learning and what they use (security, messaging, audit, infrastructure), as certificates has today |
| 2 | `DatabaseModule.register` with the `app` role; the `jobs` role only in `background-worker` |
| 3 | The `Database*` repositories of S20.1 are the providers. No in-memory repository outside tests |
| 4 | `AuditWriter` is given the `TransactionHelper`, so the read of the last entry and the append are one transaction |
| 5 | `customer-api` registers the identity and programme controllers |
| 6 | Redis: `RedisCacheAdapter`, with a Redis service in `docker/compose.dev.yaml` bound to 127.0.0.1 |

## Stand-ins

One library, `libs/local-stand-ins`, and one way in: `localStandIn(appEnv, name)`. It makes the stand-in only when `appEnv` is exactly `local`. Wiring outside `local` has nothing to give such a part and the application does not start.

**Proof:** `tests/api/local-stand-ins-refusal.spec.ts`. For **each** name below it tries `test`, `staging`, `production`, `LOCAL`, `local ` (with a space), empty and not set, and expects a refusal that names `APP_ENV`; and it makes the stand-in with `local`. Result: [`trial-stand-ins.log`](trial-stand-ins.log).

| Stand-in (name in the test) | Class | Replaced by |
|---|---|---|
| `QuestionReaderPort` | `InMemoryQuestionReader` | question bank, certificate, lesson and programme epics |
| `assessment.StageCompletionReaderPort` | `InMemoryStageCompletionReader` | question bank, certificate, lesson and programme epics |
| `LessonTitleReaderPort` | `InMemoryLessonTitleReader` | question bank, certificate, lesson and programme epics |
| `CertificateIssuerPort` | `InMemoryCertificateIssuer` | question bank, certificate, lesson and programme epics |
| `PictureAddressDoor` | `InMemoryPictureAddress` | question bank, certificate, lesson and programme epics |
| `AssessmentSettingsSource` | `InMemoryAssessmentSettingsSource` | question bank, certificate, lesson and programme epics |
| `AnswerLogPort` | `InMemoryAnswerLog` | EPIC-CUS-05 (chat) |
| `ApprovedQuestionSourcePort` | `InMemoryApprovedQuestions` | EPIC-CUS-05 (chat) |
| `AssistantSettingsPort` | `InMemoryAssistantSettings` | EPIC-CUS-05 (chat) |
| `ConversationPort` | `InMemoryConversation` | EPIC-CUS-05 (chat) |
| `TenantMessagesPort` | `InMemoryTenantMessages` | EPIC-CUS-05 (chat) |
| `UnansweredQuestionPort` | `InMemoryUnansweredQuestions` | EPIC-CUS-05 (chat) |
| `FileAddressPort` | `InMemoryFileAddress` | tenant settings and certificate epics |
| `FileBytesPort` | `InMemoryFileBytes` | tenant settings and certificate epics |
| `AttemptSummaryPort` | `InMemoryAttemptSummary` | tenant settings and certificate epics |
| `certificates.StageCompletionReaderPort` | `InMemoryStageCompletionReader` | tenant settings and certificate epics |
| `CustomerFactsPort` | `InMemoryCustomerFacts` | tenant settings and certificate epics |
| `PdfRenderPort` | `StubPdfRender` | tenant settings and certificate epics |
| `TenantDesignPort` | `InMemoryTenantDesign` | tenant settings and certificate epics |
| `PublishedLessonSourcePort` | `InMemoryLessonSource` | content epic |
| `MediaAddressPort` | `FakeMediaAddress` | content epic |
| `DealerTokenPort` | `InMemoryDealerTokenVerifier` | EPIC-TEN-01, EPIC-TEN-02 |
| `KioskRegistrationPort` | `InMemoryKioskRegistration` | EPIC-TEN-01, EPIC-TEN-02 |
| `TenantSettingsPort` | `InMemoryTenantSettings` | EPIC-TEN-01, EPIC-TEN-02 |
| `FileStoragePort` | `InMemoryFileStorage` | object store settings per environment |
| `AssessmentResultPort` | `InMemoryAssessmentResult` | content, programme and tenant settings epics |
| `CertificateStatePort` | `InMemoryCertificateState` | content, programme and tenant settings epics |
| `LessonReaderPort` | `InMemoryLessonReader` | content, programme and tenant settings epics |
| `ProgrammeSettingsPort` | `InMemoryProgrammeSettings` | content, programme and tenant settings epics |
| `ProgrammeSourcePort` | `InMemoryProgrammeSource` | content, programme and tenant settings epics |
| `ResultsPort` | `InMemoryResults` | content, programme and tenant settings epics |
| `StageStatePort` | `InMemoryStageState` | content, programme and tenant settings epics |
| `VehicleModelSourcePort` | `InMemoryVehicleModelSource` | content, programme and tenant settings epics |
| `TextMessagePort` | `InMemoryTextMessage` | the SMS provider (not chosen) |
| `TenantMinimumSetReaderPort` | `InMemoryTenantMinimumSetReader` | reports epic |
| `RolePermissionReaderPort` | `InMemoryRolePermissionReader` | staff and access epic |
| `SpeechPort` | `InMemorySpeech` | EPIC-CUS-05 |
| `TenantResolverPort` | `InMemoryTenantResolver` | tenant register, EPIC-TNT-01 |
| `KeyServicePort` | `LocalKeyService` | KMS in every other environment (built: `KmsKeyServiceAdapter`) |
| `TenantLister` | `LocalTenantLister` | tenant register, EPIC-TNT-01 |

## What a local run needs from the stand-ins

Three of them must do more than the test class does, and each stays behind the same `localStandIn` door:

| Part | Local behaviour |
|---|---|
| Dealer token | accepts the one token set in `LOCAL_DEALER_TOKEN` and answers `LOCAL_TENANT_ID`, `LOCAL_DEALER_ID` |
| Text message | writes the message to `LOCAL_SMS_FILE` (git-ignored), so the code can be read. It is never written to a log |
| Tenant settings, design, rights, messages | filled at start with synthetic data for `LOCAL_TENANT_ID`; the customer rights only |

No value of these has a default: a missing one stops the start.

## Not stand-ins

`RedisCacheAdapter` and the `Database*` repositories are real in a local run. `KmsKeyServiceAdapter` and `S3FileStorageAdapter` are real outside `local`; their local set-up does not exist, hence the two stand-ins. The content and question bank adapters that are built need parts with no class at all (`PublishedLessonReaderPort`, `StageReaderPort`), so the local run uses the programme and question stand-ins and leaves those adapters to their epics.

## A rule to keep it so

A test refuses an import of a `*.fakes` class or of an `InMemory*` name in `apps/` and in module files, outside specs. So the only way an in-memory part reaches a running application is the door above.

## Not tried

The module providers, the three local behaviours, Redis in compose, the seed data, and `check-structure` on the new library.

## Found by the trial

The 40 names are refused in seven ways and made with `local`: **320 of 320 pass**, no type error. `check-structure` fails on the trial library (no `src/module.ts`; no layer in `structure.config.json`). Both are part of task 11.
