# -*- coding: utf-8 -*-
"""Data of the EPIC-TNT-02 LLD (models, limits and metering). Read by lld_stf_tnt_common.build via build_lld_tnt02.py."""
EPIC = "TNT02"; EPIC_ID = "EPIC-TNT-02"
TITLE = "Models, limits and metering"
STORIES_PATH = "docs/modules/TNT/stories/EPIC-TNT-02-models-limits-metering/stories.json"
OUT_PATH = "docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md"
PLT = "(LLD-EPIC-PLT-01)"

PURPOSE = ("This is the Low-Level Design of **EPIC-TNT-02**. It designs the **catalogue of answer engines, speech services and avatars**, the platform default set and each tenant's mapping to it, "
           "the **monthly limits and switches** per tenant, the **metering** of every use, the check that stops a capability at its limit (and warns at 80 percent), and the platform-side adapter the separate conversation chat calls. "
           "Back-end slices are phase 1; the three screens (PLT-45, PLT-46, TEN-38) are phase 2. Security controls are **reused** from LLD-EPIC-PLT-01.")
CONTRACTS_LINE = "7 owned: API-PLT-07 to API-PLT-11, API-RES-06, API-SET-09; used from other epics: none (the usage export operations API-RES-07 and API-RES-08 belong to EPIC-TEN-03)"
SCREENS_LINE = "PLT-45 (models and avatar), PLT-46 (limits and usage, all tenants), TEN-38 (usage and limits); 13 screen states; screens are phase 2"
APPROACH_EXTRA = [
    "**Counting is separate from checking.** `UsageMeter` records a use once per use id; `UsageRollupJob` makes the monthly counts (repeatable); `LimitChecker` answers 'may this tenant use this capability now' from a fast live counter. A failure in the check means **not allowed** for the paid capabilities (fail closed); approved answers always work.",
    "**The conversation chat is a separate code base** (B18). This epic gives it platform-side classes only: `ChatPolicyService` (the set, length and switches of a tenant, the 'may use' answer, the use report); the transport is TBD-Future.",
    "**Platform tables.** The catalogue, the default, the mappings, the limits, the counts and the warnings are managed by the platform administrator across tenants; they are platform-owned tables that carry `tenant_id` as a key, not as the isolation filter (point P-2).",
]
REG_SRC = [
    ("backend/libs/tenants", "`src/index.ts` and `src/module.ts` only (empty); LLD-EPIC-TNT-01 adds the tenant record", "Keep, extend", "Home of the catalogue, mapping, limits, usage and the chat-policy service (structure: tenants hold limits and usage counts)"),
    ("backend/libs/infrastructure", "Empty module; PLT-01 adds CachePort and KeyServicePort", "Extend", "Adds `SecretsStorePort` for provider keys (point P-3)"),
    ("backend/libs/security, core, audit, database, observability, messaging", "Empty modules; filled by LLD-EPIC-PLT-01", "Reuse", "Called only"),
    ("backend/apps/admin-api", "`main.ts`, `module.ts`, empty folders with `.gitkeep`", "Keep, extend", "Controllers in `controllers/tenants/`, `controllers/reports/`, `controllers/settings/`; DTOs; transformers"),
    ("backend/apps/scheduler-job", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "`UsageRollupJob` (hourly) and its warning step"),
    ("backend/apps/voice-gateway", "`main.ts`, `module.ts`, empty folders", "Keep, extend", "Route of the chat-policy adapter (TBD-TNT02-02, transport not fixed)"),
    ("backend/config/", "Only `.gitkeep`; PLT-01 adds `security.ts`", "Extend", "New `limits.ts` (warning percent, default limits, voice length range 30 to 1800, default 300)"),
    ("backend/migrations/, seeds/", "Only `.gitkeep`", "Extend", "Nine migrations and one seed (sample catalogue, TBD-TNT02-06)"),
    ("backend/services/conversation-service", "Another code base (B18); not part of our structure", "Keep outside", "Only the contract of what it asks from the platform is read; no code imported"),
    ("frontend/src/features/tenant-settings", "Empty feature folder", "Keep, extend", "`TenantUsagePage` (TEN-38)"),
    ("frontend/src/features/platform", "Not in the scaffold; the structure names `platform` as a later feature", "New", "PLT-45 and PLT-46 (and the screens of EPIC-TNT-01)"),
    ("frontend/src/app/(platform)", "Not in the scaffold; rule F16 says later", "New", "Routes `platform/models` and `platform/limits` (point P-4); the console route `results/usage`"),
]
PLATFORM_DOMAIN = ("**Domain** (the tenant's models, limits and counts) except the secrets port, which is **platform** and is added to the platform register with the action \"add to platform\" (section 3, epic classes). "
                   "No customer, content or certificate rule is written. Platform classes called are in section 3.4.")
HINTS = [
    ("libs/tenancy", "libs/tenants", "Structure v0.6 has `libs/tenants` (tenants, settings, limits, usage counts); there is no `tenancy` lib"),
    ("libs/policy and libs/metering", "libs/tenants (services `LimitChecker`, `UsageMeter`)", "Structure v0.6 puts limits and usage counts in `tenants`; B14 (a new FRD module gets its own lib) is weighed in point P-1"),
    ("TenantLimitService (libs/policy, check and set)", "TenantLimitService (set, read) and LimitChecker, WarningRaiser (check, warn)", "Set and check are different jobs; each stays under 250 lines"),
    ("UsageMeter and UsageRollupJob (libs/metering, apps/scheduler-job)", "UsageMeter, LiveCounter (libs/tenants); UsageRollupJob (apps/scheduler-job)", "The job runs on a clock (B11) and calls the services"),
    ("TenantModelMappingService and TenantProviderKeyStore (libs/tenancy)", "Same names in libs/tenants", "Library name only"),
    ("Chat adapter of the platform (libs/policy, libs/tenancy)", "ChatPolicyService (libs/tenants) and ChatPolicyController (apps/voice-gateway)", "The other code base is reached from outside; only platform-side classes are written"),
    ("ModelsAvatarPage, LimitsUsagePage (features/platform), TenantUsagePage (features/tenant-admin)", "Same names; TenantUsagePage in features/tenant-settings", "Structure 2.2: no `tenant-admin` feature; the usage page belongs to the tenant settings area"),
]
ARCH = r"""
flowchart TB
  subgraph APPS["apps: admin-api, scheduler-job, voice-gateway"]
    A1["ModelCatalogueController, ModelMappingController, TenantLimitController, PlatformLimitsController, TenantUsageController, LimitChangeRequestController"]
    A2["UsageRollupJob"]
    A3["ChatPolicyController (TBD-Future transport)"]
  end
  subgraph TEN["domain: libs/tenants"]
    S1["ModelCatalogueService, TenantModelMappingService, TenantProviderKeyStore, ProviderKeyMask, TenantLimitService, LimitChangeRequestService"]
    S2["UsageMeter, LiveCounter, LimitChecker, WarningRaiser, UsageWarningNotifier, UsageReportService, ChatPolicyService"]
    S3["ModelSetPolicy, LimitValuePolicy, UsagePeriodPolicy, UsageStateCalculator, LimitSnapshotCache"]
    S4["Repositories: catalogue-item, platform-default, tenant-model-mapping, tenant-provider-key-ref, tenant-limit, usage-record, monthly-count, usage-warning, limit-change-request"]
  end
  subgraph TECH["technical (cited)"]
    T1["CachePort, SecretsStorePort (new), TransactionHelper, AuditWriter, OutboxWriter"]
  end
  subgraph EXT["other epics and code bases"]
    X1["TenantStateReader (TNT-01)"]
    X2["Notification service (port WarningNoticePort)"]
    X3["Conversation chat (separate code base)"]
  end
  APPS --> TEN
  TEN --> TECH
  TEN --> X1
  S2 --> X2
  X3 -. "asks and reports" .-> A3
"""
ARCH_NOTE = "An arrow means \"may import\" (B3); the dotted arrow is a call from another code base through the platform route. `libs/tenants` imports no higher layer: sessions and guards are handled by the app and the platform classes."
STATE_TITLE = "Use of one capability in one month (the one lifecycle of this epic)"
STATE = r"""
stateDiagram-v2
  [*] --> Within: month starts, counter at zero
  Within --> Warned: roll-up finds 80 percent or more (one warning per month)
  Warned --> Reached: counter reaches 100 percent (LimitChecker.mayUse says not allowed)
  Within --> Reached: counter jumps over 80 percent
  Reached --> Within: new month, or the platform raises the limit
  Warned --> Within: new month, or the platform raises the limit
"""
FE_FOLDERS = ("`frontend/src/features/platform/` (`components/ModelsAvatarPage`, `DefaultSetCard`, `TenantMappingTable`, `MappingDrawer`, `LimitsUsagePage`, `UsageTable`, `LimitsDrawer`; `hooks/useModels.ts`, `useSaveDefault.ts`, `useMapTenant.ts`, `useLimits.ts`, `useSaveLimits.ts`; `services/models.service.ts`, `limits.service.ts`; `schemas/defaultSetSchema.ts`, `mappingSchema.ts`, `limitsSchema.ts`; `index.ts`), "
              "`frontend/src/features/tenant-settings/` (`components/TenantUsagePage`, `UsageCard`, `RequestChangeDialog`; `hooks/useTenantUsage.ts`, `useRequestChange.ts`; `services/usage.service.ts`; `schemas/changeRequestSchema.ts`), and thin routes `src/app/(platform)/platform/models/page.tsx`, `src/app/(platform)/platform/limits/page.tsx`, `src/app/(console)/results/usage/page.tsx` (F1). Component folders hold `Name.tsx` and `index.ts` (F2); addresses live in `src/constants/addressMap.ts` (F18); server data through TanStack Query hooks (F8).")
DATA_NOTE = "Platform-owned tables have no tenant filter (T1); tables that carry `tenant_id` as a key are read only through the services of this epic (point P-2)."
TABLES = [
    ("catalogue_item", "libs/tenants (platform-owned)", "id, kind (answer engine, speech to text, text to speech, avatar), name, quality_tier, cost_tier, status", "Seeded and edited by the platform; names shown as text", "45-04, 45-06"),
    ("platform_default", "libs/tenants (platform-owned)", "id, answer_engine_id, stt_id, tts_id, avatar_id, fallback_model_id, voice_length_seconds, version", "One row; version for conflicts", "45-02, 45-05"),
    ("tenant_model_mapping", "libs/tenants (platform-owned, key tenant_id)", "tenant_id, mode (default, own), parts, fallback_mode, version", "Own parts cleared when mode is default", "45-01, 45-02, 45-05"),
    ("tenant_provider_key_ref", "libs/tenants (platform-owned, key tenant_id)", "tenant_id, provider, secret_path, last_four, set_at", "The key itself is in the secrets store; only the path and the last four characters are kept", "45-03"),
    ("tenant_limit", "libs/tenants (platform-owned, key tenant_id)", "tenant_id, assistant_questions, model_calls, speech_minutes (each may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version", "Empty means no limit; version for conflicts", "46-03, 46-04, 46-05"),
    ("usage_record", "libs/tenants (platform-owned, key tenant_id)", "use_id (unique), tenant_id, capability, engine, amount, used_at", "No customer name, number or key (criterion X-02)", "X-02"),
    ("monthly_count", "libs/tenants (platform-owned, key tenant_id)", "tenant_id, month, capability, amount, updated_at", "Rebuilt by the roll-up; running twice gives the same numbers", "X-02"),
    ("usage_warning", "libs/tenants (platform-owned, key tenant_id)", "tenant_id, capability, month, raised_at, sent_at", "One per tenant, capability and month", "X-01"),
    ("limit_change_request", "libs/tenants (tenant-owned)", "id, tenant_id, requested_by, capability, requested_amount, reason (limited length), created_at", "T1 and row-level policy; reason shown as text", "38-03, 38-04, 38-05"),
    ("Tables of other epics (read or call only)", "tenants (TNT-01), audit (PLT-01)", "tenant (state), audit_entry", "Read through TenantStateReader; written through AuditWriter", "-"),
]
RW = [
    ("001", "catalogue_item, platform_default", "platform_default, audit_entry"),
    ("002", "tenant (exists, Active), catalogue_item, tenant_model_mapping, monthly_count", "tenant_model_mapping, tenant_provider_key_ref, secrets store, audit_entry"),
    ("003", "tenant_limit", "tenant_limit, audit_entry, cache (snapshot cleared)"),
    ("004", "usage_record, monthly_count", "usage_record, cache (live counter), monthly_count"),
    ("005", "tenant_limit, cache (live counter), usage_warning", "usage_warning"),
    ("006", "tenant, tenant_limit, monthly_count", "none"),
    ("007", "tenant_limit, monthly_count", "none"),
    ("008", "none", "limit_change_request, audit_entry"),
    ("009", "tenant_model_mapping, tenant_limit, cache", "usage_record (through the meter)"),
    ("010", "usage_warning", "usage_warning (sent), outbox_entry"),
    ("011 to 013", "none (screens use the operations above)", "none"),
]

R = lambda path, cls, meths, crit="", kind="BE", use="", ext=False: (path, cls, meths, crit, kind, use, ext)
S = {}
def sl(no, title, rows, steps=None, note="", uses=None, hf=None, seq=None, contract_of=None):
    S[no] = dict(title=title, rows=rows, steps=steps or [], note=note, uses=uses or [], hf=hf, seq=seq, contract_of=contract_of or {})

TEN_LIB = "libs/tenants/src"
sl(1, "Catalogue and platform default set", [
    R("apps/admin-api/src/controllers/tenants/model-catalogue.controller.ts", "ModelCatalogueController", "read, saveDefault", "45-01,45-05=saveDefault"),
    R("apps/admin-api/src/dtos/tenants/model-default.dto.ts", "ModelDefaultDto", "(request and result classes)", "45-04"),
    R("apps/admin-api/src/transformer/model-catalogue.transformer.ts", "ModelCatalogueTransformer", "toCatalogue", ""),
    R(f"{TEN_LIB}/services/model-catalogue.service.ts", "ModelCatalogueService", "readCatalogue, readDefault, saveDefault", "45-02,45-05", use="Read side: the active catalogue and default; the tenant mapping and the chat adapter use readDefault."),
    R(f"{TEN_LIB}/policies/model-set.policy.ts", "ModelSetPolicy", "assertValid", "45-04=assertValid", use="Checks that all four parts exist in the catalogue and the length is a whole number of seconds from 30 to 1800."),
    R(f"{TEN_LIB}/repositories/catalogue-item/contract.ts", "CatalogueItemRepository", "listActive, byIds", "45-04", use="One repository folder."),
    R(f"{TEN_LIB}/repositories/platform-default/contract.ts", "PlatformDefaultRepository", "find, saveIfVersion", "45-05"),
    R(f"{TEN_LIB}/models/catalogue-item.model.ts", "CatalogueItem", "(model)", ""),
    R(f"{TEN_LIB}/models/platform-default.model.ts", "PlatformDefault", "(model)", ""),
    R(f"{TEN_LIB}/errors/version-conflict.exception.ts", "VersionConflictException", "(409 CONFLICT)", "46-05", use="Thrown when a save carries an old version (used by defaults, mappings and limits)."),
    R("migrations/YYYYMMDDHHmm_create_catalogue_item.ts", "CreateCatalogueItemMigration", "up, down", ""),
    R("migrations/YYYYMMDDHHmm_create_platform_default.ts", "CreatePlatformDefaultMigration", "up, down", ""),
    R("seeds/model-catalogue.ts", "ModelCatalogueSeed", "run", "", use=""),
], [
    ("ModelCatalogueService.saveDefault", "1 **ModelSetPolicy.assertValid: all four parts present and in the catalogue, length a whole number 30 to 1800 (ValidationFailedException with the field names).** 2 In one transaction (TransactionHelper.run): PlatformDefaultRepository.saveIfVersion (**version compared, a stale save is refused**), AuditWriter.record with old and new values. 3 Answer with the saved set. **A repeat with the same Idempotency-Key returns the first answer** (IdempotencyInterceptor), so one real change writes one audit entry.", "ModelSetPolicy.assertValid, PlatformDefaultRepository.saveIfVersion, TransactionHelper.run, AuditWriter.record"),
    ("ModelCatalogueController.read", "Permission `platform.models.read` (**RouteGuard**); one call to readCatalogue and readDefault; the transformer shapes names and tiers (text only).", "ModelCatalogueService.readCatalogue, ModelCatalogueService.readDefault"),
], uses=["RouteGuard", "RequirePermission", "IdempotencyInterceptor", "StrictValidationPipe", "ValidationFailedException", "TransactionHelper", "AuditWriter", "RbacMatrix"],
   note="TBD-TNT02-06: the catalogue content (open item OI-002) is not decided; the seed holds sample entries that the platform replaces.",
   contract_of={"ModelCatalogueController": "API-PLT-07, API-PLT-08", "ModelDefaultDto": "API-PLT-08", "ModelCatalogueTransformer": "API-PLT-07"})

sl(2, "Map a tenant to the default set or its own set", [
    R("apps/admin-api/src/controllers/tenants/model-mapping.controller.ts", "ModelMappingController", "map", "45-01=map,45-05=map"),
    R("apps/admin-api/src/dtos/tenants/tenant-models.dto.ts", "TenantModelsDto", "(request and result classes)", "45-04"),
    R(f"{TEN_LIB}/services/tenant-model-mapping.service.ts", "TenantModelMappingService", "map, read", "45-02=map,45-04,45-05", use="`read(tenantId)` returns the active set of a tenant; the chat adapter and the tenant page use it."),
    R(f"{TEN_LIB}/services/tenant-provider-key-store.service.ts", "TenantProviderKeyStore", "put, flags", "45-03", use=""),
    R(f"{TEN_LIB}/services/provider-key-mask.service.ts", "ProviderKeyMask", "show", "45-03=show"),
    R(f"{TEN_LIB}/repositories/tenant-model-mapping/contract.ts", "TenantModelMappingRepository", "find, saveIfVersion", "45-05"),
    R(f"{TEN_LIB}/repositories/tenant-provider-key-ref/contract.ts", "TenantProviderKeyRefRepository", "find, save", "45-03"),
    R(f"{TEN_LIB}/models/tenant-model-mapping.model.ts", "TenantModelMapping", "(model)", ""),
    R(f"{TEN_LIB}/models/tenant-provider-key-ref.model.ts", "TenantProviderKeyRef", "(model)", ""),
    R("libs/infrastructure/src/ports/secrets-store.port.ts", "SecretsStorePort", "put, has, remove", "45-03", use="Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an epic."),
    R("libs/infrastructure/src/ports/secrets-store.fakes.ts", "InMemorySecretsStore", "put, has, remove", "", use="Stand-in for tests and development."),
    R("migrations/YYYYMMDDHHmm_create_tenant_model_mapping.ts", "CreateTenantModelMappingMigration", "up, down", ""),
    R("migrations/YYYYMMDDHHmm_create_tenant_provider_key_ref.ts", "CreateTenantProviderKeyRefMigration", "up, down", ""),
], [
    ("TenantModelMappingService.map", "1 **Load the tenant through TenantStateReader.stateOf (must exist and be Active); refuse otherwise.** 2 **For 'own set' check every part against the catalogue (ModelSetPolicy.assertValid); for 'platform default' clear the own parts.** 3 In one transaction: TenantModelMappingRepository.saveIfVersion, TenantProviderKeyStore.put for each supplied key (**secrets store by tenant path; keep only path and last four**), AuditWriter.record with tenant, old set and new set. 4 Read this month's use per engine from UsageReportService.forTenant and return it with the mapping and the key-present flags.", "TenantStateReader.stateOf, ModelSetPolicy.assertValid, TenantModelMappingRepository.saveIfVersion, TenantProviderKeyStore.put, AuditWriter.record, UsageReportService.forTenant"),
    ("ProviderKeyMask.show", "Return at most the last four characters of a stored key; **never the whole key in a response, a log line or a screen** (logs also pass LogMasker and the field is on SensitiveFieldList).", "LogMasker.mask, SensitiveFieldList"),
], uses=["RouteGuard", "RequirePermission", "IdempotencyInterceptor", "StrictValidationPipe", "ValidationFailedException", "TransactionHelper", "AuditWriter", "LogMasker", "SensitiveFieldList", "KeyServicePort"],
   note="TBD-TNT02-04: the picker for 'own set' and the key entry are not drawn on PLT-45; the operation accepts the shape; the screen shows the key-present flag only.",
   contract_of={"ModelMappingController": "API-PLT-09", "TenantModelsDto": "API-PLT-09"})

sl(3, "Limits, switches and voice length for a tenant", [
    R("apps/admin-api/src/controllers/tenants/tenant-limit.controller.ts", "TenantLimitController", "set", "46-01,46-02,46-04=set"),
    R("apps/admin-api/src/dtos/tenants/tenant-limits.dto.ts", "TenantLimitsDto", "(request and result classes)", "46-04"),
    R(f"{TEN_LIB}/services/tenant-limit.service.ts", "TenantLimitService", "set, read", "46-03=set,46-05", use="`read(tenantId)` returns limits, switches and length; the limit checker, the chat adapter and the usage pages use it."),
    R(f"{TEN_LIB}/policies/limit-value.policy.ts", "LimitValuePolicy", "assertValid", "46-04=assertValid"),
    R(f"{TEN_LIB}/services/limit-snapshot-cache.service.ts", "LimitSnapshotCache", "get, invalidate", "46-05"),
    R(f"{TEN_LIB}/repositories/tenant-limit/contract.ts", "TenantLimitRepository", "find, listForTenants, saveIfVersion", "46-05=saveIfVersion"),
    R(f"{TEN_LIB}/models/tenant-limit.model.ts", "TenantLimit", "(model)", ""),
    R("config/limits.ts", "LimitsConfig", "values", "", use="Warning percent, default limits for a new tenant, voice length range and default."),
    R("migrations/YYYYMMDDHHmm_create_tenant_limit.ts", "CreateTenantLimitMigration", "up, down", ""),
], [
    ("TenantLimitService.set", "1 Load the tenant (TenantStateReader.exists); read the stored version. 2 **LimitValuePolicy.assertValid: each present field a whole number in range, null clears a limit, the voice length 30 to 1800 (field error list).** 3 In one transaction: TenantLimitRepository.saveIfVersion (**a stale version is refused as a conflict and nothing is overwritten**), AuditWriter.record with fields, old and new values. 4 LimitSnapshotCache.invalidate(tenant) so that the checker uses the new values at once.", "TenantStateReader.exists, LimitValuePolicy.assertValid, TenantLimitRepository.saveIfVersion, AuditWriter.record, LimitSnapshotCache.invalidate"),
], uses=["RouteGuard", "RequirePermission", "IdempotencyInterceptor", "StrictValidationPipe", "ValidationFailedException", "TransactionHelper", "AuditWriter", "CachePort"],
   note="The tenant's own voice length and fallback setting (programme settings, EPIC-TEN-01) are read, not written, here; `TenantSettingsReader` is cited from the settings epic (to come).",
   contract_of={"TenantLimitController": "API-PLT-11", "TenantLimitsDto": "API-PLT-11"})

METER_SEQ = r"""
sequenceDiagram
  participant CH as Conversation chat
  participant CP as ChatPolicyService
  participant LC as LimitChecker
  participant FC as FailClosedRunner
  participant UM as UsageMeter
  participant LV as LiveCounter
  participant RJ as UsageRollupJob
  participant WR as WarningRaiser
  CH->>CP: mayUse(tenant, capability)
  CP->>FC: run(check)
  FC->>LC: mayUse
  LC->>LV: read counter, LimitSnapshotCache.get
  alt switch off, or counter at or over limit, or any error
    LC-->>CH: not allowed (capability, reset date)
  else allowed
    LC-->>CH: allowed
    CH->>CP: reportUse(useId, tenant, capability, engine, amount)
    CP->>UM: record (once per use id)
    UM->>LV: increment after commit
  end
  RJ->>RJ: hourly: sum records per tenant, capability and month
  RJ->>WR: raiseDue (80 percent or more, none this month)
"""
sl(4, "Count every use per tenant and month", [
    R(f"{TEN_LIB}/services/usage-meter.service.ts", "UsageMeter", "record, liveCount", "X-02=record", use="The only way a use is counted; the chat adapter calls `record(useId, tenant, capability, engine, amount)`."),
    R(f"{TEN_LIB}/services/live-counter.service.ts", "LiveCounter", "increment, read, rebuild", "X-02"),
    R(f"{TEN_LIB}/enums/capability.enum.ts", "Capability", "(enum: assistant questions, model calls, speech minutes)", ""),
    R(f"{TEN_LIB}/repositories/usage-record/contract.ts", "UsageRecordRepository", "insertOnce, sumByMonth", "X-02"),
    R(f"{TEN_LIB}/repositories/monthly-count/contract.ts", "MonthlyCountRepository", "upsert, forTenant, listForMonth", ""),
    R(f"{TEN_LIB}/models/usage-record.model.ts", "UsageRecord", "(model)", ""),
    R(f"{TEN_LIB}/models/monthly-count.model.ts", "MonthlyCount", "(model)", ""),
    R("apps/scheduler-job/src/services/usage-rollup.service.ts", "UsageRollupJob", "run", "", use=""),
    R("migrations/YYYYMMDDHHmm_create_usage_record.ts", "CreateUsageRecordMigration", "up, down", ""),
    R("migrations/YYYYMMDDHHmm_create_monthly_count.ts", "CreateMonthlyCountMigration", "up, down", ""),
], [
    ("UsageMeter.record", "1 **UsageRecordRepository.insertOnce(useId): a use id already seen is ignored.** 2 In TransactionHelper.run write the record; register LiveCounter.increment with TransactionHelper.afterCommit so a rollback never raises the counter. 3 The record holds tenant, capability, engine, amount and time only: **no customer name, number or provider key reaches a record, a log line (MaskedLogger) or a report.**", "UsageRecordRepository.insertOnce, TransactionHelper.run, TransactionHelper.afterCommit, LiveCounter.increment, MaskedLogger.log"),
    ("UsageRollupJob.run", "1 Hourly, for each tenant and capability sum the records of the month (UsageRecordRepository.sumByMonth) and MonthlyCountRepository.upsert; **running again gives the same numbers.** 2 At the first moment of a new month the live counters start at zero (LiveCounter.rebuild from the new month's records). 3 Call WarningRaiser.raiseDue (slice 5) and UsageWarningNotifier.deliver (slice 10).", "UsageRecordRepository.sumByMonth, MonthlyCountRepository.upsert, LiveCounter.rebuild, WarningRaiser.raiseDue, UsageWarningNotifier.deliver"),
], uses=["TransactionHelper", "CachePort", "LogMasker", "MaskedLogger", "SensitiveFieldList"], seq=METER_SEQ,
   note="TBD-TNT02-02: the chat reports each use through the adapter of slice 9; until then the unit and API tests call `UsageMeter.record` directly.", contract_of={})

sl(5, "Warn at 80 percent and stop at the limit", [
    R(f"{TEN_LIB}/services/limit-checker.service.ts", "LimitChecker", "mayUse", "X-01=mayUse", use="Answers 'allowed' or 'not allowed' (capability, reset date) for one tenant and capability."),
    R(f"{TEN_LIB}/services/warning-raiser.service.ts", "WarningRaiser", "raiseDue", "X-01"),
    R(f"{TEN_LIB}/repositories/usage-warning/contract.ts", "UsageWarningRepository", "existsFor, insert, listUnsent, markSent", ""),
    R(f"{TEN_LIB}/models/usage-warning.model.ts", "UsageWarning", "(model)", ""),
    R("migrations/YYYYMMDDHHmm_create_usage_warning.ts", "CreateUsageWarningMigration", "up, down", ""),
], [
    ("LimitChecker.mayUse", "1 **Run inside FailClosedRunner.run: any error means 'not allowed' for the paid capabilities (the assistant keeps answering from approved content only).** 2 Read the tenant's snapshot (LimitSnapshotCache.get): a switch that is off refuses. 3 No limit set: allow and count. 4 Compare LiveCounter.read with the limit: at or above 100 percent refuse with the capability and the reset date; otherwise allow.", "FailClosedRunner.run, LimitSnapshotCache.get, LiveCounter.read, UsageStateCalculator.stateOf"),
    ("WarningRaiser.raiseDue", "For each tenant and capability at 80 percent or more with no warning this month: UsageWarningRepository.insert (one row per tenant, capability and month). Called by the roll-up.", "UsageWarningRepository.existsFor, UsageWarningRepository.insert, UsageStateCalculator.stateOf"),
], uses=["FailClosedRunner", "SecurityEventEmitter", "CachePort"], note="The meter and the roll-up are in slice 4; the delivery of the notice is slice 10.")

sl(6, "Usage against limits for all tenants", [
    R("apps/admin-api/src/controllers/tenants/platform-limits.controller.ts", "PlatformLimitsController", "list", "46-01=list,46-02=list"),
    R("apps/admin-api/src/dtos/tenants/limits-query.dto.ts", "LimitsQueryDto", "(query class: page, sort, filter, month; result class)", "46-06"),
    R("apps/admin-api/src/transformer/usage-limits.transformer.ts", "UsageLimitsTransformer", "toPage", ""),
    R(f"{TEN_LIB}/services/usage-report.service.ts", "UsageReportService", "listAll, forTenant", "46-06=listAll,46-02", use="`forTenant(tenantId, period)` returns counts and limits of one tenant; the model mapping and the tenant details page use it."),
    R(f"{TEN_LIB}/services/usage-state-calculator.service.ts", "UsageStateCalculator", "stateOf, percent", "", use="Percent, left and state (within, over 80, reached) for a count and a limit."),
    R(f"{TEN_LIB}/ports/usage-export.port.ts", "UsageExportPort", "start", "46-07=start", use="TBD-TNT02-01: starts the export job and returns a short-lived address; stand-in until the export story exists."),
    R(f"{TEN_LIB}/ports/usage-export.fakes.ts", "InMemoryUsageExport", "start", ""),
], [
    ("UsageReportService.listAll", "1 **SortFilterWhitelist.assertSort and assertFilter; RequestLimitsPolicy.assertWithin(pageSize): an unknown sort or a page above the maximum is refused.** 2 Read the tenants of the page (TenantStateReader.listPage) with their counts and limits. 3 UsageStateCalculator gives percent, over-80, over-100 and 'no limit set'; count the tenants over 80 percent. 4 Return the page with the cursor.", "SortFilterWhitelist.assertSort, RequestLimitsPolicy.assertWithin, TenantStateReader.listPage, MonthlyCountRepository.listForMonth, TenantLimitRepository.listForTenants, UsageStateCalculator.percent"),
    ("PlatformLimitsController.list", "Permission `platform.limits.read`: **a Tenant Administrator gets the refusal (403 and a security-log entry), never their own row; their figures come only from API-RES-06.**", "RouteGuard.canActivate, AccessDeniedException"),
    ("UsageExportPort.start", "TBD-Future: starts the export as a background job (B16) and returns a short-lived address for the requesting Platform Administrator only (FileStore and DownloadPermissionGuard of the platform).", "FileStore.put, DownloadPermissionGuard.canActivate"),
], uses=["RouteGuard", "RequirePermission", "SortFilterWhitelist", "RequestLimitsPolicy", "AccessDeniedException", "RbacMatrix", "FileStore", "DownloadPermissionGuard"],
   note="TBD-TNT02-01: the export of platform usage is not an operation yet; the port and its stand-in keep the screen's Export button honest.", contract_of={"PlatformLimitsController": "API-PLT-10", "LimitsQueryDto": "API-PLT-10", "UsageLimitsTransformer": "API-PLT-10"})

sl(7, "A tenant reads its own usage", [
    R("apps/admin-api/src/controllers/reports/tenant-usage.controller.ts", "TenantUsageController", "read", "38-01=read,38-02=read"),
    R("apps/admin-api/src/dtos/reports/usage-report.dto.ts", "UsageReportQueryDto", "(query class: period; result class)", "38-01"),
    R("apps/admin-api/src/transformer/tenant-usage.transformer.ts", "TenantUsageTransformer", "toItems", ""),
    R(f"{TEN_LIB}/policies/usage-period.policy.ts", "UsagePeriodPolicy", "resolve, resetDate", ""),
], [
    ("TenantUsageController.read", "1 **Permission `reports.usage.read` (RouteGuard): any other role gets the standard refusal and a security-log entry.** 2 **The tenant is read from the session (TenantContext.requireTenant), never from the request**, so a changed tenant id has no effect. 3 UsagePeriodPolicy.resolve (this month or last month). 4 UsageReportService.forTenant (slice 6), then the transformer adds percent, left, state and the reset date.", "RouteGuard.canActivate, TenantContext.requireTenant, UsagePeriodPolicy.resolve, UsageReportService.forTenant, UsageStateCalculator.stateOf"),
], uses=["RouteGuard", "RequirePermission", "TenantContext", "RbacMatrix", "TenancyProbe"], note="The export of the tenant's own usage (API-RES-07 and API-RES-08) belongs to EPIC-TEN-03 and is not designed here.", contract_of={"TenantUsageController": "API-RES-06", "UsageReportQueryDto": "API-RES-06", "TenantUsageTransformer": "API-RES-06"})

sl(8, "Ask the platform owner to change a limit", [
    R("apps/admin-api/src/controllers/settings/limit-change-request.controller.ts", "LimitChangeRequestController", "send", "38-04=send,38-03=send"),
    R("apps/admin-api/src/dtos/settings/limit-change-request.dto.ts", "LimitChangeRequestDto", "(request and result classes; reason up to a set length)", "38-03"),
    R(f"{TEN_LIB}/services/limit-change-request.service.ts", "LimitChangeRequestService", "send", "38-05=send,38-01,38-02", use="Platform-side list and answer (TBD-TNT02-03) will read the stored requests."),
    R(f"{TEN_LIB}/repositories/limit-change-request/contract.ts", "LimitChangeRequestRepository", "save", ""),
    R(f"{TEN_LIB}/models/limit-change-request.model.ts", "LimitChangeRequest", "(model, extends BaseModel)", ""),
    R("migrations/YYYYMMDDHHmm_create_limit_change_request.ts", "CreateLimitChangeRequestMigration", "up, down", ""),
], [
    ("LimitChangeRequestService.send", "1 **Tenant from TenantContext.requireTenant; role check by the route (Tenant Administrator or Platform Administrator).** 2 Fields checked by the DTO: capability from the list, a whole number, **reason limited in length and stored as plain text**. 3 In one transaction: LimitChangeRequestRepository.save and AuditWriter.record (who, which limit, new number, when). 4 **A repeat with the same Idempotency-Key returns the first answer, so one request is stored.** 5 Answer 201.", "TenantContext.requireTenant, TransactionHelper.run, LimitChangeRequestRepository.save, AuditWriter.record"),
], uses=["RouteGuard", "RequirePermission", "TenantContext", "IdempotencyInterceptor", "StrictValidationPipe", "TransactionHelper", "AuditWriter", "BaseModel", "TenantPolicyBuilder"],
   note="TBD-TNT02-03: the platform-side list of requests and the answer are not designed; the stored rows are the hand-off.", contract_of={"LimitChangeRequestController": "API-SET-09", "LimitChangeRequestDto": "API-SET-09"})

sl(9, "Platform gives the chat the set, limits and switches and receives each use", [
    R(f"{TEN_LIB}/services/chat-policy.service.ts", "ChatPolicyService", "session, mayUse, reportUse", "", use="Platform-side surface for the conversation chat: the active set, length and switches of a tenant; the 'may use' answer; the use report."),
    R("apps/voice-gateway/src/controllers/chat-policy.controller.ts", "ChatPolicyController", "session, mayUse, reportUse", "", use="TBD-Future transport (TBD-TNT02-02): route of the chat's calls, signed (SignatureGuard); no contract id yet."),
], [
    ("ChatPolicyService.session", "Read the tenant from the chat's session; return the active set (TenantModelMappingService.read or the default), the voice length and the switches (TenantLimitService.read). No provider key is ever returned.", "TenantModelMappingService.read, ModelCatalogueService.readDefault, TenantLimitService.read"),
    ("ChatPolicyService.mayUse", "Call LimitChecker.mayUse; **on any failure return 'not allowed' for the paid capabilities.**", "LimitChecker.mayUse, FailClosedRunner.run"),
    ("ChatPolicyService.reportUse", "Pass the use to UsageMeter.record once per use id.", "UsageMeter.record"),
], uses=["SignatureGuard", "SignatureVerifier", "ReplayGuard", "FailClosedRunner"],
   note="The chat is a separate code base (B18); only these platform-side classes are written. The call shapes `getSession`, `mayUse`, `reportUse` are suggested and fixed with the chat team (TBD-TNT02-02).")

sl(10, "The 80 percent warning reaches the administrators", [
    R(f"{TEN_LIB}/services/usage-warning-notifier.service.ts", "UsageWarningNotifier", "deliver", ""),
    R(f"{TEN_LIB}/ports/warning-notice.port.ts", "WarningNoticePort", "send", "", use="Implemented by the notification service (e-mail and in-app bell); one notice per tenant and capability."),
    R(f"{TEN_LIB}/ports/warning-notice.fakes.ts", "InMemoryWarningNotice", "send", ""),
], [
    ("UsageWarningNotifier.deliver", "1 UsageWarningRepository.listUnsent. 2 Build one notice per tenant and capability (no personal data in the body). 3 WarningNoticePort.send with a time-out (OutsideCallClient rules when the notice leaves the platform); retry later on failure. 4 UsageWarningRepository.markSent on success.", "UsageWarningRepository.listUnsent, WarningNoticePort.send, UsageWarningRepository.markSent"),
], uses=["OutboxWriter", "RetryPolicy", "OutsideCallClient"], note="The notification service is confirmed but its LLD is not in this set: `WarningNoticePort` is the stand-in boundary.")

FE = "frontend/src"
sl(11, "Models and avatar (platform administrator)", [
    R(f"{FE}/features/platform/components/ModelsAvatarPage/ModelsAvatarPage.tsx", "ModelsAvatarPage", "render", "", kind="FE"),
    R(f"{FE}/features/platform/components/DefaultSetCard/DefaultSetCard.tsx", "DefaultSetCard", "render, save", "", kind="FE"),
    R(f"{FE}/features/platform/components/TenantMappingTable/TenantMappingTable.tsx", "TenantMappingTable", "render", "45-06=render", kind="FE"),
    R(f"{FE}/features/platform/components/MappingDrawer/MappingDrawer.tsx", "MappingDrawer", "render, submit", "", kind="FE"),
    R(f"{FE}/features/platform/hooks/useModels.ts", "useModels", "load", "", kind="FE"),
    R(f"{FE}/features/platform/hooks/useSaveDefault.ts", "useSaveDefault", "save", "", kind="FE"),
    R(f"{FE}/features/platform/hooks/useMapTenant.ts", "useMapTenant", "map", "", kind="FE"),
    R(f"{FE}/features/platform/services/models.service.ts", "ModelsApi", "catalogue, saveDefault, mapTenant", "", kind="FE"),
    R(f"{FE}/features/platform/schemas/defaultSetSchema.ts", "defaultSetSchema", "parse", "", kind="FE"),
    R(f"{FE}/app/(platform)/platform/models/page.tsx", "ModelsAvatarRoute", "default export", "", kind="FE"),
], [
    ("DefaultSetCard.save", "1 defaultSetSchema (four parts chosen, length a whole number 30 to 1800: shows 'voice length out of range'). 2 useSaveDefault with a new Idempotency-Key and the version read earlier. 3 A leaving-page warning while there are unsaved changes (the 'unsaved changes' state). 4 On 409 reload and tell the person.", "useSaveDefault.save"),
    ("TenantMappingTable.render", "Rows from API-PLT-07 (tenants and their mode). **Tenant and catalogue names are shown through OutputEncoder.** 'Change' opens MappingDrawer.", "OutputEncoder.render, useModels.load"),
], hf=dict(page="HF-PLT-45 models and avatar", states=["main", "unsaved changes", "voice length out of range", "mapping drawer"],
           blocks=[("Card 'Platform default set' with four pickers and voice length", "DefaultSetCard", "Pickers fed by the catalogue"),
                   ("Unsaved-changes bar with Discard and Save defaults", "ModelsAvatarPage", "Local form state only (F9)"),
                   ("Table of tenants and mapping", "TenantMappingTable", "Names as text"),
                   ("Drawer 'change mapping'", "MappingDrawer", "Own pick list and key entry not drawn (TBD-TNT02-04)")]),
   uses=["OutputEncoder"], note="Back-end contracts used: API-PLT-07, API-PLT-08, API-PLT-09.")

sl(12, "Limits and usage for all tenants (platform administrator)", [
    R(f"{FE}/features/platform/components/LimitsUsagePage/LimitsUsagePage.tsx", "LimitsUsagePage", "render", "", kind="FE"),
    R(f"{FE}/features/platform/components/UsageTable/UsageTable.tsx", "UsageTable", "render", "46-08=render", kind="FE"),
    R(f"{FE}/features/platform/components/LimitsDrawer/LimitsDrawer.tsx", "LimitsDrawer", "render, submit", "", kind="FE"),
    R(f"{FE}/features/platform/hooks/useLimits.ts", "useLimits", "load", "", kind="FE"),
    R(f"{FE}/features/platform/hooks/useSaveLimits.ts", "useSaveLimits", "save", "", kind="FE"),
    R(f"{FE}/features/platform/services/limits.service.ts", "LimitsApi", "list, setLimits", "", kind="FE"),
    R(f"{FE}/features/platform/schemas/limitsSchema.ts", "limitsSchema", "parse", "", kind="FE"),
    R(f"{FE}/app/(platform)/platform/limits/page.tsx", "LimitsUsageRoute", "default export", "", kind="FE"),
], [
    ("UsageTable.render", "1 Rows come from useLimits (server paged, B19, F22; search and month filter sent to the server). 2 Bars: normal, warning at 80 percent, over at 100 percent; the 'no limit set' row says so. 3 **Tenant names through OutputEncoder.** 4 'Set limits' opens LimitsDrawer.", "OutputEncoder.render, useLimits.load"),
    ("LimitsDrawer.submit", "limitsSchema (whole numbers, empty clears a limit, length 30 to 1800); useSaveLimits with a new Idempotency-Key and the version; on 409 reload.", "useSaveLimits.save"),
], hf=dict(page="HF-PLT-46 limits and usage (all tenants)", states=["main", "over 100 percent", "no limit set", "loading", "set limits drawer"],
           blocks=[("Alert 'passed 80 percent' or 'over a limit'", "LimitsUsagePage", "From the response flags"),
                   ("Toolbar: search, month, Export", "LimitsUsagePage", "Export is TBD-TNT02-01"),
                   ("Table with usage bars and Set limits", "UsageTable", "Skeleton rows for the loading state"),
                   ("Drawer 'set limits' with switches", "LimitsDrawer", "Fields as API-PLT-11")]),
   uses=["OutputEncoder"], note="Back-end contracts used: API-PLT-10, API-PLT-11.")

sl(13, "Usage and limits for the tenant administrator", [
    R(f"{FE}/features/tenant-settings/components/TenantUsagePage/TenantUsagePage.tsx", "TenantUsagePage", "render", "", kind="FE"),
    R(f"{FE}/features/tenant-settings/components/UsageCard/UsageCard.tsx", "UsageCard", "render", "", kind="FE"),
    R(f"{FE}/features/tenant-settings/components/RequestChangeDialog/RequestChangeDialog.tsx", "RequestChangeDialog", "render, submit", "38-06=submit", kind="FE"),
    R(f"{FE}/features/tenant-settings/hooks/useTenantUsage.ts", "useTenantUsage", "load", "", kind="FE"),
    R(f"{FE}/features/tenant-settings/hooks/useRequestChange.ts", "useRequestChange", "send", "", kind="FE"),
    R(f"{FE}/features/tenant-settings/services/usage.service.ts", "UsageApi", "read, requestChange", "", kind="FE"),
    R(f"{FE}/features/tenant-settings/schemas/changeRequestSchema.ts", "changeRequestSchema", "parse", "", kind="FE"),
    R(f"{FE}/app/(console)/results/usage/page.tsx", "TenantUsageRoute", "default export", "", kind="FE"),
], [
    ("RequestChangeDialog.submit", "changeRequestSchema (capability, whole number, reason up to the server limit); useRequestChange with a new Idempotency-Key; the button is disabled while sending. **The reason is only sent and shown back as text (OutputEncoder); the platform-side display is TBD-TNT02-03.**", "useRequestChange.send, OutputEncoder.render"),
    ("TenantUsagePage.render", "Period switch (this month, last month); one UsageCard per capability with the bar, percent, left and 'Ask for more'; the alert for over 80 percent or a reached limit with the reset date; the 'no usage yet' state.", "useTenantUsage.load"),
], hf=dict(page="HF-TEN-38 usage and limits", states=["main", "limit reached", "no usage yet", "request a change dialog"],
           blocks=[("Period selector and Request a change button", "TenantUsagePage", "Opens the dialog"),
                   ("Alert over 80 percent or limit reached", "TenantUsagePage", "Reset date from the server"),
                   ("Card per capability with bar", "UsageCard", "Ported bar styles"),
                   ("Dialog 'Request a change'", "RequestChangeDialog", "Platform contact name is TBD-TNT02-03")]),
   uses=["OutputEncoder"], note="Back-end contracts used: API-RES-06, API-SET-09.")

CONTRACT_ROWS = [
    ("API-PLT-07 read catalogue, API-PLT-08 save default", "US-TNT02-001", "ModelCatalogueController, ModelCatalogueService (slice 1)"),
    ("API-PLT-09 map a tenant", "US-TNT02-002", "ModelMappingController, TenantModelMappingService (slice 2)"),
    ("API-PLT-11 set limits", "US-TNT02-003", "TenantLimitController, TenantLimitService (slice 3)"),
    ("API-PLT-10 usage against limits (all tenants)", "US-TNT02-006", "PlatformLimitsController, UsageReportService (slice 6)"),
    ("API-RES-06 own usage", "US-TNT02-007", "TenantUsageController (slice 7)"),
    ("API-SET-09 change request", "US-TNT02-008", "LimitChangeRequestController, LimitChangeRequestService (slice 8)"),
    ("Chat calls (session, may use, report use)", "US-TNT02-009, TBD-TNT02-02", "ChatPolicyService, ChatPolicyController (slice 9); no contract id until the chat team fixes it"),
    ("API-RES-07 and API-RES-08 (usage export)", "US-TEN03-005 (EPIC-TEN-03)", "Not used here; `UsageExportPort` is the stand-in for the platform export (TBD-TNT02-01)"),
    ("Standard error body (Error schema in `docs/openapi/admin.v1.json`)", "Contract files", "Produced by StandardErrorFilter (PLT-01)"),
]
CTRL = {
    "45-01": ("Only a Platform Administrator may map a tenant or save the default set; others get the standard refusal and a security-log entry", 2, "ModelMappingController.map", f"Reuse RouteGuard, RequirePermission {PLT}"),
    "45-02": ("Every default or mapping save is audited with who, tenant, old set, new set and when", 2, "TenantModelMappingService.map", f"Reuse AuditWriter {PLT}"),
    "45-03": ("A provider key is never shown in full: at most its last four characters", 2, "ProviderKeyMask.show", "New: epic-specific mask; logs also use LogMasker (LLD-EPIC-PLT-01)"),
    "45-04": ("A wrong type or an unknown catalogue id is refused with a field error and nothing is stored", 1, "ModelSetPolicy.assertValid", f"Reuse StrictValidationPipe, ValidationFailedException {PLT}"),
    "45-05": ("The same save sent twice gives the same result and one audit entry per real change", 1, "ModelCatalogueController.saveDefault", f"Reuse IdempotencyInterceptor {PLT}"),
    "45-06": ("Catalogue and tenant names with markup are shown as plain text", 11, "TenantMappingTable.render", f"Reuse OutputEncoder {PLT}"),
    "46-01": ("Only a Platform Administrator may read all tenants' usage or set limits", 3, "TenantLimitController.set", f"Reuse RouteGuard, RequirePermission {PLT}"),
    "46-02": ("A Tenant Administrator calling the all-tenants usage gets the refusal; own figures only from API-RES-06", 6, "PlatformLimitsController.list", f"Reuse RouteGuard, RbacMatrix {PLT}"),
    "46-03": ("Saving limits, switches or length is audited with fields, old and new values", 3, "TenantLimitService.set", f"Reuse AuditWriter {PLT}"),
    "46-04": ("A limit that is out of range, not a whole number or a text is refused with a field error", 3, "LimitValuePolicy.assertValid", f"Reuse StrictValidationPipe, ValidationFailedException {PLT}"),
    "46-05": ("Two saves at the same moment: the one with an old version is refused as a conflict", 3, "TenantLimitRepository.saveIfVersion", "New: version column compared on save, VersionConflictException (409); epic-specific"),
    "46-06": ("A page size above the maximum or an unknown sort name is refused", 6, "UsageReportService.listAll", f"Reuse SortFilterWhitelist, RequestLimitsPolicy {PLT}"),
    "46-07": ("The exported file is reached only through a short-lived address for the requesting Platform Administrator", 6, "UsageExportPort.start", f"Reuse DownloadPermissionGuard, FileStore {PLT}"),
    "46-08": ("A tenant name with markup is shown as plain text in the table", 12, "UsageTable.render", f"Reuse OutputEncoder {PLT}"),
    "38-01": ("A changed tenant id in the request has no effect: only the caller's tenant is read or changed", 7, "TenantUsageController.read", f"Reuse TenantContext {PLT}"),
    "38-02": ("A caller who is not a Tenant Administrator or Platform Administrator is refused and logged", 7, "TenantUsageController.read", f"Reuse RouteGuard, RbacMatrix {PLT}"),
    "38-03": ("The reason of a change request is limited in length and stored as plain text", 8, "LimitChangeRequestController.send", f"Reuse StrictValidationPipe {PLT}"),
    "38-04": ("A double click on Send makes one request", 8, "LimitChangeRequestController.send", f"Reuse IdempotencyInterceptor {PLT}"),
    "38-05": ("A change request is audited with who, which limit, new number and when", 8, "LimitChangeRequestService.send", f"Reuse AuditWriter {PLT}"),
    "38-06": ("The reason is shown as plain text wherever it is displayed", 13, "RequestChangeDialog.submit", f"Reuse OutputEncoder {PLT}"),
    "X-01": ("If the check or the roll-up fails, paid capabilities are 'not allowed' (fail closed); the assistant keeps answering from approved content", 5, "LimitChecker.mayUse", f"Reuse FailClosedRunner {PLT}"),
    "X-02": ("No customer name, mobile number or provider key is in a count, log or report", 4, "UsageMeter.record", f"Reuse LogMasker, SensitiveFieldList, MaskedLogger {PLT}"),
}
NA = {
    "A05": ("Settings, headers and error detail", "Not applicable here: headers, cookies and error bodies are the platform defaults; the numbers of LimitsConfig carry no secret and come from config/ (B12)"),
    "A06": ("Libraries and their versions", "Not applicable here: no new library is introduced; the dependency review of LLD-EPIC-PLT-01 covers the build"),
    "A07": ("Sign-in, session and passwords", "Not applicable here: this epic has no sign-in or session of its own; the staff session and its rules belong to EPIC-STF-01 and the platform session classes"),
    "A08": ("Integrity of files, updates and data in transit", "Not applicable here: no file is read or stored by this epic; the signed route of the chat adapter (SignatureGuard) is TBD-Future and carries no criterion in the stories"),
    "A10": ("Calls to other addresses on a user's behalf", "Not applicable here: no address comes from a user; the warning notice leaves through the notification port and the platform outside-call client with a fixed target"),
}
CTRL_NOTE = ("Two controls are `New` and are epic-specific: the key mask (`ProviderKeyMask`) and the version check on save (`TenantLimitRepository.saveIfVersion` with `VersionConflictException`); both are in the register of section 3. "
             "`SecretsStorePort` is added to the platform with the action \"add to platform\" (request R-1 in section 11). Criteria used by two stories (for example 45-01, 38-01) are also on the rows of both slices.")
DEPS = [
    ("Tenant record: exists, state, page of tenants", "Confirmed: EPIC-TNT-01 (LLD in this set)", "Slices 2, 3, 6", "`TenantStateReader` (exists, stateOf, listPage)", "Test sets tenants directly"),
    ("Platform classes (guards, audit, idempotency, outbox, cache, fail-closed)", "Confirmed: EPIC-PLT-01", "All back-end slices", "Register classes", "InMemory stand-ins of that LLD"),
    ("Secrets store for provider keys", "TBD-Future (not in the platform register)", "Slice 2", "`SecretsStorePort`", "InMemorySecretsStore"),
    ("Conversation chat (separate code base)", "TBD-Future, TBD-TNT02-02", "Slices 4, 5, 9", "`ChatPolicyService`, `ChatPolicyController` (signed route)", "Tests call the service directly"),
    ("Notification service (e-mail and in-app bell)", "Confirmed, LLD to come", "Slice 10", "`WarningNoticePort`", "InMemoryWarningNotice"),
    ("Usage export", "TBD-Future, TBD-TNT02-01", "Slice 6", "`UsageExportPort`", "InMemoryUsageExport"),
    ("Platform-side list and answer of change requests", "TBD-Future, TBD-TNT02-03", "Slice 8", "Stored rows", "None needed"),
    ("Own pick list and key entry on PLT-45", "TBD-Future, TBD-TNT02-04", "Slices 2, 11", "Not drawn", "Screen shows flags only"),
    ("Catalogue content (OI-002)", "TBD-Future, TBD-TNT02-06", "Slice 1", "Seed", "Sample entries"),
    ("Tenant's own voice length and fallback switch (programme settings)", "Confirmed: EPIC-TEN-01, LLD to come", "Slice 3, 9", "`TenantSettingsReader`", "Read from tenant_limit only"),
]
NEEDED_BY = ("EPIC-TNT-01 reads the model summary and the usage summary of one tenant (`TenantModelMappingService.read`, `UsageReportService.forTenant`). The conversation and assessment epics ask `ChatPolicyService` (through the chat) before a paid capability. "
             "EPIC-TEN-03 export stories read `UsageReportService`. The platform shell menu links to PLT-45 and PLT-46.")
CITED = [
    ("TenantStateReader", "EPIC-TNT-01, LLD-EPIC-TNT-01 (this set)", "Defined in the same set", "2, 3, 6", "Test sets tenants"),
    ("TenantSettingsReader", "Settings epic EPIC-TEN-01 (to come)", "LLD to come", "3, 9", "Own table only"),
    ("WarningNoticePort implementation (notification service)", "Notification service owner (to come)", "LLD to come", "10", "InMemoryWarningNotice"),
    ("Export operations API-RES-07 and API-RES-08", "EPIC-TEN-03 (to come)", "LLD to come", "7", "None"),
    ("ConsoleShell and platform shell, ConfirmDialog (front end)", "Console and platform shell owner (to come)", "LLD to come", "11, 12, 13", "Frame stubs in tests"),
]
RISKS = [
    ("The live counter is lost (cache restart)", "A tenant could go over its limit for up to an hour", "`LiveCounter.rebuild` reads the month's records; the roll-up repairs the counter every hour"),
    ("A very busy tenant writes many usage rows", "Table growth", "{blue}Suggested: one row per use now; if volume needs it, group per minute with the same use-id rule{/blue}"),
    ("Platform tables carry `tenant_id` as a key without the tenant filter", "A mistake could expose another tenant's count", "Only the services of this epic read them; the tenancy probe covers API-RES-06; point P-2"),
    ("The chat's transport is not fixed", "Adapter shape may change", "Service methods stay; only the controller changes (TBD-TNT02-02)"),
]
BUILD = [
    ("1", "Config, enum, catalogue, default, mapping and limit tables, models, repositories", "1, 2 (data), 3 (data)", "PLT-01 base classes, EPIC-TNT-01 tenant record"),
    ("2", "Secrets port, key store, mask, mapping service", "2", "step 1"),
    ("3", "Limit set, snapshot cache, value policy", "3", "step 1"),
    ("4", "Usage meter, live counter, roll-up", "4", "steps 1 and 3"),
    ("5", "Limit checker, warning raiser, notifier", "5, 10", "steps 3 and 4"),
    ("6", "Platform and tenant usage reads, change request", "6, 7, 8", "steps 3 and 4"),
    ("7", "Chat adapter", "9", "steps 2 to 5"),
    ("8", "Screens PLT-45, PLT-46, TEN-38 (phase 2)", "11, 12, 13", "steps 2, 3, 6"),
]
N_OPS = 7
N_E2E = "3 journeys in phase 2 (set the default and map a tenant; set limits and see the bar change; ask for a limit change)"
WF_LINE = "IT chat adapter journey (use, warn, stop) and WF tenant limit change"
SUITES = "O: the 22 criteria; N: one per refusal row; F: meter ingest rate and limit-check latency"
POINTS = [
    ("P-1", "Limits and usage live in `libs/tenants` (as structure v0.6 says), not in new libs `policy` and `metering` (as the story hints say; B14 weighs the other way)", "Accept `tenants`; split a `metering` lib later if it grows past a few thousand lines"),
    ("P-2", "Platform administrators read and write rows of every tenant, but T2 says the tenant comes from the caller", "Platform-owned tables with `tenant_id` as a key, reached only through the services of this epic after a platform permission check; platform class request R-2 asks LLD-EPIC-PLT-01 to confirm a platform scope for `TenantContext`"),
    ("P-3", "Request R-1 to the platform register: `SecretsStorePort` (put, has, remove) and its adapter", "Add to platform in `libs/infrastructure`; this epic only calls it"),
    ("P-4", "Route group `(platform)` for PLT-45 and PLT-46 (structure rule F16 says later)", "Add now, same decision as point P-2 of LLD-EPIC-STF-01"),
    ("P-5", "Optimistic version check on save is written here (`New`)", "If another epic needs it, move `saveIfVersion` and `VersionConflictException` to the platform"),
    ("P-6", "Idempotency-Key on the limit and mapping saves plus the version: both are used", "Keep both: the key stops a double click, the version stops two people overwriting each other"),
    ("P-7", "Chat transport (HTTP route or message) and its signing", "Signed HTTP route in `apps/voice-gateway` using `SignatureGuard`; fixed with the chat team"),
    ("P-8", "Warning percent is 80 and the default limits for a new tenant", "Suggested in `LimitsConfig`; values from the platform owner"),
    ("P-9", "Counting 'speech minutes' (rounding)", "Whole seconds stored, minutes shown rounded up; owner to confirm"),
]
