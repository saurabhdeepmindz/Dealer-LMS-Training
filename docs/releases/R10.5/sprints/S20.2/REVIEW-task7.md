# Sprint S20.2 · review gate (task 7)

29 Dec 2026. **Building has stopped. Nothing of the fixes is in the product code, and nothing is merged.**

[TOC]

## What to review

| Proposal | Defect | Tried | Not tried |
|---|---|---|---|
| [A: start-up](../../../../defects/fixes/DEF-PLT-001/PROPOSAL-A.md) | DEF-PLT-001 | all code compiles; `admin-api` starts, answers health, stops without settings | the other 6 apps, the readiness check |
| [B: wiring and stand-ins](../../../../defects/fixes/DEF-PLT-001/PROPOSAL-B.md) | DEF-PLT-001 | refusal of 40 stand-ins, 320 of 320 cases | the wiring, seed, Redis |
| [C: tenant](../../../../defects/fixes/DEF-PLT-005/PROPOSAL.md) | DEF-PLT-005, DEF-PLT-010 | interceptor, cookie reader, cookie name: unit tests pass | contract changes, refresh value, on a started app |
| [E: pipeline rules file](../../../../defects/fixes/DEF-PLT-007/PROPOSAL.md) | DEF-PLT-007 | both cases files pass, 11 of 11 | the pipeline itself (no server) |
| [E: outbox contract](../../../../defects/fixes/DEF-PLT-009/PROPOSAL.md) | DEF-PLT-009 | unit tests pass; 8 type errors in 2 non-security specs, to be cast | the integration spec rewrite |

[Marked LLD copy](../../../../defects/fixes/DEF-PLT-001/LLD-EPIC-PLT-01-security-baseline-v0.1-fix-DEF-PLT-001.md) (section 3d).

## Your decisions

| # | Question | Proposed |
|---|---|---|
| 1 | Accept proposal A? | yes |
| 2 | Accept proposal B with its list of stand-ins? | yes |
| 3 | Accept the **security test change** of DEF-PLT-007? | yes |
| 4 | Accept the **outbox contract change** of DEF-PLT-009? | yes |
| 5 | Accept the **API contract change**: `GET auth/consent-notice` requires `dealerToken` (front end changes too)? | yes |
| 6 | Token refresh: the refresh value starts with the tenant id, and the route joins the **public route list** (a security setting, and `public-routes.spec.ts` goes from 5 to 6)? | yes |
| 7 | Take **DEF-PLT-010** (sign-in cookies, new, S1) into S20.2? Without it the signed-in read of task 14 cannot pass. | yes |

## The security test change (decision 3)

`tests/infra/jenkinsfile.spec.ts`, case `TC-PLT01-015-S01` ([full diff with the Jenkinsfile](../../../../defects/fixes/DEF-PLT-007/CHANGE.diff)):

```diff
-    expect(stage('Secret scan')).toContain('backend/.gitleaks.toml');
+    expect(stage('Secret scan')).toContain('--config .gitleaks.toml ');
+    expect(existsSync(join(ROOT, '.gitleaks.toml'))).toBe(true);
```

## The contract change (decision 4)

```diff
-  abstract add(entry: OutboxEntry, within?: SqlRunner): Promise<void>;
+  abstract add(entry: OutboxEntry, within?: UnitOfWork): Promise<void>;
```

## Stand-ins and the proof

Each is made only by `localStandIn(appEnv, name)`. The test `tests/api/local-stand-ins-refusal.spec.ts` ([code](../../../../defects/fixes/DEF-PLT-001/pseudo-code/source-code/backend/tests/api/local-stand-ins-refusal.spec.ts), [run](../../../../defects/fixes/DEF-PLT-001/trial-stand-ins.log)) runs these eight cases for **every name below**: refused for `test`, `staging`, `production`, `LOCAL`, `local ` with a space, empty and not set; made for `local`.

| Epic or part | Stand-ins |
|---|---|
| Identity | `DealerTokenPort`, `KioskRegistrationPort`, `TenantSettingsPort` |
| Learning and content | `AssessmentResultPort`, `CertificateStatePort`, `LessonReaderPort`, `ProgrammeSettingsPort`, `ProgrammeSourcePort`, `ResultsPort`, `StageStatePort`, `VehicleModelSourcePort`, `PublishedLessonSourcePort`, `MediaAddressPort` |
| Assessment | `QuestionReaderPort`, `assessment.StageCompletionReaderPort`, `LessonTitleReaderPort`, `CertificateIssuerPort`, `PictureAddressDoor`, `AssessmentSettingsSource` |
| Certificates | `FileAddressPort`, `FileBytesPort`, `AttemptSummaryPort`, `certificates.StageCompletionReaderPort`, `CustomerFactsPort`, `PdfRenderPort`, `TenantDesignPort` |
| Assistant and speech | `AnswerLogPort`, `ApprovedQuestionSourcePort`, `AssistantSettingsPort`, `ConversationPort`, `TenantMessagesPort`, `UnansweredQuestionPort`, `SpeechPort` |
| Platform | `TextMessagePort`, `TenantMinimumSetReaderPort`, `RolePermissionReaderPort`, `TenantResolverPort`, `KeyServicePort`, `TenantLister`, `FileStoragePort` |

## Tests

| Run | Result |
|---|---|
| Baseline (task 0) | green: back-end unit 3725, end to end 1, integration 230, front-end unit 1329, screens 55 ([logs](test-results/regression/2026-12-29_baseline/)) |
| Failing tests of the defects (task 1) | fail as expected: [3 of 3 unit](test-results/unit/defects-red.log); [integration: 7 apps cannot start, 2 journey cases not reached](test-results/unit/defects-red-integration.log) |

The failing tests are on branch `sprint/S20.2`. The journey test has not run past the start of the app, so its own steps are unproven.
