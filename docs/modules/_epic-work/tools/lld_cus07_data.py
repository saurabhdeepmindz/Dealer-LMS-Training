# -*- coding: utf-8 -*-
"""Data of LLD-EPIC-CUS-07 (certificate, sharing, public check). Read by build_lld_cus07.py through lld_cus567_lib.py."""
from lld_cus567_lib import R

EPIC = dict(id="EPIC-CUS-07", short="CUS07", folder="EPIC-CUS-07", title="Safety Ready certificate, sharing and public check page",
            name="certificate", stories_json="docs/modules/CUS/stories/EPIC-CUS-07-certificate/stories.json",
            out_dir="docs/modules/CUS/lld/EPIC-CUS-07",
            purpose="This is the Low-Level Design of **EPIC-CUS-07**. It designs the Safety Ready certificate: the issue (once, with a serial number and a signed code), the customer's view and the not-yet-earned state, the signed time-limited address of the PDF, the share text and picture, the public check page, the background job that makes the PDF and share image, and the later-phase message through the tenant's channel. It **owns** API-CRT-01 to 03 and API-PUB-01 and **implements** `CertificateIssuerPort` of EPIC-CUS-06 (the submit step calls it inside its transaction).")

SEC1 = [
    ("Stories", "12 (US-CUS07-001 to 012): 5 Backend, 5 Frontend, 2 Integration; story 012 is later phase"),
    ("Epic criteria", "{blue}32 distinct security criteria (AC-SEC-CUS-...) in section 7a; all A01 to A10 present (2 N/A with reasons){/blue}"),
    ("Contracts", "Owns API-CRT-01 (my certificate), API-CRT-02 (PDF address), API-CRT-03 (share), API-PUB-01 (public check, no sign-in). Uses the certificate issue call from US-CUS06-005 and the file address port of LLD-EPIC-CUS-06"),
    ("Screens", "CUS-16 (certificate on the phone), CUS-17 (full view and download), CUS-18 (share), CUS-19 (not yet earned), CUS-24 (public check page); 14 screen states in the stories"),
    ("Sources read", "The epic and its stories; the HF pages CUS-16 to CUS-19 and CUS-24; the project structure v0.6 (module M005); the scaffold; HLD v3 (W8); the customer and public contract files; LLD-EPIC-PLT-01 (reuse register); LLD-EPIC-CUS-06"),
]

APPROACH = [
    "**Issue once, inside the submit.** `CertificateIssueService.issueIfEligible` runs inside the quiz submit transaction of EPIC-CUS-06. A lock on the customer and a unique index allow one certificate per customer. If any step fails, the quiz result and the certificate are both not saved (AC-SEC-CUS-07-X-03).",
    "**Signed once, never changed.** The serial number and the signed code are made at issue with `DocumentSigner` (LLD-EPIC-PLT-01; the key is read only from the key service) and are never rewritten, even if the tenant later changes the name, wording, logo or design. The design is applied when the PDF is made, from a stored reference.",
    "**The public check says as little as possible.** One route is public (`GET /api/public/v1/certificates/{serial}`); it returns first name and last initial, date, issuer and programme, or one fixed Not found answer for every other case, and fails closed.",
    "**Slow work is a job.** The PDF and share image are made by `CertificateRenderProcessor` from an outbox message written at issue (B16); the certificate is valid whether or not the files exist yet.",
    "**One owner per class.** The submit call and the stage and quiz readers come from EPIC-CUS-06; the file address port is defined in LLD-EPIC-CUS-06 (section 3.6) and used here; the register of certificates for the tenant administrator (list, revoke) belongs to EPIC-TEN-03 and calls the store port that this epic implements.",
]

SCAFFOLD = [
    ("backend/libs/certificates", "`src/index.ts` and `src/module.ts` only; domain layer; the PLT-01 epic adds `DocumentSigner` here", "Keep, extend", "Home of the certificate classes (structure module M005: models, services, ports)"),
    ("backend/apps/customer-api", "`main.ts`, `module.ts` (empty), folders with `.gitkeep`", "Keep, extend", "`controllers/certificate/` and `controllers/public/` (B15), DTOs, transformers; the public route is added to the written list `config/public-routes.ts` of LLD-EPIC-PLT-01"),
    ("backend/apps/background-worker", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "`processors/certificate-render.processor.ts`, `processors/certificate-message.processor.ts`, `messages/`"),
    ("backend/config/", "`.gitkeep` only", "Extend", "New `certificate.ts` (serial format, address lifetime, check and share limits, alert threshold; B12)"),
    ("backend/migrations/, tests/rbac, tests/tenancy", "`.gitkeep` only", "Extend", "Three migrations; entries for the direct-call matrix and tenancy probe of LLD-EPIC-PLT-01"),
    ("frontend/src/features/certificates", "Folders `components hooks schemas services types` with `.gitkeep`, `index.ts` (empty export)", "Keep, extend", "Five screens; the public check page also lives here (structure module M005, `CheckPage` is public)"),
    ("frontend/src/app", "`layout.tsx`, `page.tsx`; no route groups yet", "Extend", "Routes under `(customer)/certificate` and `(public)/check` (F16, F18)"),
    ("frontend/src/proxy.ts", "Two-line stub", "Keep, extended by LLD-EPIC-PLT-01", "Gives the public page its security header set; nothing added here"),
    ("frontend/src/constants/addressMap.ts, resources, components/shared", "`ROUTES` exists; folders empty", "Extend", "Five addresses; texts in `resources/<language>/certificate.ts` (F20)"),
]

PLATFORM_DOMAIN = "Everything here is **domain** code (`libs/certificates`) and the customer shell. No platform class is added: signing (`DocumentSigner`, `HmacSigner`), checksum, file store, audit, headers and the public route list are those of LLD-EPIC-PLT-01. The one new port used (`FileAddressPort`) is defined in LLD-EPIC-CUS-06 (section 3.6)."

HINTS = [
    ("CertificateService and CertificateSigner (libs/certificates)", "CertificateIssueService (issue), CertificateViewService (read), `DocumentSigner` of LLD-EPIC-PLT-01 (signing)", "Structure module M005 names `certificate-issue.service.ts`; the signer already exists in the platform register (criterion AC-SEC-PLT-51), so it is reused, not rewritten"),
    ("CertificateController and file services (apps/file-services)", "CertificateController (customer-api); the address comes from `FileAddressPort`", "The PDF address is made in the certificate library through the port; `file-services` serves the bytes behind `DownloadPermissionGuard`"),
    ("PublicCertificateController; CertificateSigner", "PublicCertificateController; `DocumentSigner.verify`", "Same reason"),
    ("CertificateRenderJob (apps/background-worker)", "CertificateRenderProcessor", "A runner of jobs is a `.processor.ts` in `processors/` (B9, B11)"),
    ("CertificateMessageJob (name suggested)", "CertificateMessageProcessor", "Same reason"),
    ("CertificateScreen, CertificateFullView, ShareCertificate, CertificateNotEarned, PublicCheckPage (frontend)", "CertificatePage, CertificateFullPage, SharePage, CertificateNotEarnedPage, CheckPage", "A whole screen is `<Thing>Page` (F3); `CheckPage` is the name in the project structure"),
    ("CertificateIssueFailedException, StatusTransitionException", "CertificateIssueFailedException; IllegalTransitionException of LLD-EPIC-PLT-01", "The platform already has the illegal-step exception"),
    ("CheckFailedException, RateLimitedException", "Same names of LLD-EPIC-PLT-01", "Platform classes; nothing new"),
    ("SessionInvalidException", "SessionGuard refusal of LLD-EPIC-PLT-01", "Platform class"),
]

CITED = [
    ("CertificateIssuerPort, AttemptSummaryService, StageCompletionReaderPort, AssessmentPortStandIns", "LLD-EPIC-CUS-06", "Written", "Implemented and called (slices 1, 2)", "Stand-ins of LLD-EPIC-CUS-06"),
    ("FileAddressPort", "LLD-EPIC-CUS-06 (section 3.6), implemented by `SignedFileAddressAdapter` of LLD-EPIC-CNT-01", "Written", "Slice 3: address of the PDF valid 5 minutes", "`AssessmentPortStandIns.fileAddress`"),
    ("TenantSettingsReader (certificate name, wording, logo, design)", "LLD-EPIC-TEN-01 (written; design settings screens are phase 2, TBD-CUS07-04)", "Written", "Slice 2: `CertificateDesignReader.read`", "`InMemoryTenantSettings` with placeholder wording"),
    ("TenantResolverPort (tenant of a public route)", "LLD-EPIC-PLT-02 (written; point P-9 of LLD-EPIC-PLT-01)", "Written", "Slice 5: the public check needs the tenant before sign-in", "Test sets the tenant directly"),
    ("ConsentReaderPort", "LLD-EPIC-CUS-01 (written; `ConsentService.isGiven`)", "Written", "Slice 12", "Stand-in that answers no consent"),
    ("MessageConnectorPort", "LLD-EPIC-INT-02 (written)", "Written", "Slice 12 through `OutsideCallClient`", "Stand-in that raises ConnectorNotConfiguredException"),
    ("CertificateRegisterService (list and revoke for the tenant administrator)", "LLD-EPIC-TEN-03 (written; US-TEN03-003, 004)", "Written", "Reads and revokes through `CertificateStorePort` (findPage, findOne, countByStatus, markRevoked), which `CertificateStoreAdapter` of this epic implements over `CertificateRepository`; its migration `AddCertificateRevokeColumnsMigration` runs after the certificate table of slice 1", "None needed"),
    ("Customer frame, language switch, assistant card, Ask button, `lib/api-client.ts`, `useText`, `TenantProvider`", "LLD-EPIC-CUS-02 and CUS-04 (written)", "Written", "The five screens (section 6.0)", "Plain stand-ins in screen tests"),
    ("DocumentSigner and the other platform classes", "LLD-EPIC-PLT-01", "Written", "Section 3.5", "None needed"),
]

PLT_USED = [
    ("RouteGuard", "Global; `@RequirePermission('certificate.view')` on the three customer routes"),
    ("RequirePermission", "On every method of `CertificateController`"),
    ("SessionGuard", "Refuses a customer route without a valid session and writes the refusal"),
    ("PublicRouteList", "Only the public check is on the written list"),
    ("BaseModel", "Models extend it; reads go through `forTenant`; the customer filter is added by the repository"),
    ("TenantContext", "`requireTenant` gives the tenant to the repositories"),
    ("TenantPolicyBuilder", "Called in each migration"),
    ("StrictValidationPipe", "Checks the id and serial forms"),
    ("IdempotencyInterceptor", "On the share route"),
    ("RateLimitGuard", "Rules: 30 share calls a minute for a customer, 30 checks a minute for an address"),
    ("StatusTransitionPolicy", "`assertAllowed(CertificateTransitions.table, from, to)`"),
    ("TransactionHelper", "The issue joins the transaction of the quiz submit"),
    ("OutboxWriter", "Writes the render message in the issue transaction"),
    ("OutboxDispatcher", "Hands the message to the render processor"),
    ("AuditWriter", "Issue, download and share entries, with no mobile number"),
    ("ResponseMapper", "Every transformer calls `map(entity, shape)`"),
    ("NoStoreInterceptor", "On the certificate routes"),
    ("SecurityHeadersInterceptor", "On the public check route"),
    ("StandardErrorFilter", "Standard failure body; the check never says Genuine on a failure"),
    ("FailClosedRunner", "Wraps the check so an internal error refuses"),
    ("DocumentSigner", "`sign` at issue, `verify` on the public check; key read only from the key service"),
    ("KeyServicePort", "Used by `DocumentSigner`; never read from code"),
    ("ChecksumGuard", "`compute` after rendering, `verify` before an address is made"),
    ("FileStore", "Stores the rendered PDF and image (type and size checked)"),
    ("PlainDataReader", "Reads the render message body"),
    ("SecurityEventEmitter", "The alert line when the check limit is passed often"),
    ("CheckFailedException", "Refusal on an internal failure of the check"),
    ("OutputEncoder", "Front-end: every name, wording and serial shown as text"),
    ("OutsideCallClient", "Later phase: the message through the tenant's channel"),
    ("TenancyProbe", "Entries for certificate, file and serial reads"),
    ("RbacMatrix", "Entries for the three customer routes"),
]

MISSING = [
    ("A confirmation that `FileAddressPort` (LLD-EPIC-CUS-06, section 3.6) goes into `libs/infrastructure` and who implements it", "This epic needs the address valid for 5 minutes and bound to one customer (AC-SEC-CUS-17-02); the PLT-01 register has no class for it", "The files epic (EPIC-CNT-01) on top of `HmacSigner`; until then the stand-in"),
    ("`TenantResolverPort` (already point P-9 of LLD-EPIC-PLT-01)", "The public check has no session, so the tenant must come from the address of the page or QR link, never from a field", "Platform foundation epic (EPIC-PLT-02)"),
]

ARCH = """
flowchart TB
  subgraph APP["apps/customer-api"]
    CTL["CertificateController: current, pdf, share"]
    PUB["PublicCertificateController: check"]
    TRF["CertificateTransformer, PdfAddressTransformer, ShareTransformer, PublicCertificateTransformer"]
  end
  subgraph WRK["apps/background-worker"]
    RND["CertificateRenderProcessor"]
    MSG["CertificateMessageProcessor (later phase)"]
  end
  subgraph CER["libs/certificates (domain)"]
    ISS["CertificateIssueService, SerialNumberService"]
    VIEW["CertificateViewService, NotEarnedBuilder, CertificateDesignReader, CheckLinkService"]
    DL["CertificateDownloadService, ShareService"]
    CHK["CertificateCheckService, CheckAnswerBuilder, CheckAlertPolicy"]
    REN["CertificateRenderer, PdfRenderPort"]
    REP["CertificateRepository, CertificateFileRepository, SerialCounterRepository"]
    SIGN["DocumentSigner (LLD-EPIC-PLT-01)"]
  end
  subgraph ASM["libs/assessment (LLD-EPIC-CUS-06)"]
    PORT["CertificateIssuerPort, AttemptSummaryService, StageCompletionReaderPort"]
  end
  subgraph TECH["technical libs"]
    DB["libs/database: BaseModel, TransactionHelper, OutboxWriter"]
    INF["libs/infrastructure: FileStore, ChecksumGuard, KeyServicePort, FileAddressPort"]
    AUD["libs/audit: AuditWriter"]
  end
  CTL --> VIEW
  CTL --> DL
  CTL --> TRF
  PUB --> CHK
  RND --> REN
  MSG --> DL
  ISS --> SIGN
  ISS --> REP
  CHK --> SIGN
  CHK --> REP
  DL --> REP
  VIEW --> REP
  VIEW --> PORT
  ISS --> PORT
  REN --> INF
  DL --> INF
  REP --> DB
  ISS --> AUD
"""
ARCH_NOTE = "An arrow means \"may import\". `libs/certificates` is above `libs/assessment` in the domain order (B3), so it may import the assessment classes it reads; the assessment library never imports certificates, it calls `CertificateIssuerPort`, which `CertificateIssueService` implements and the app module wires."

LIFE = [
    ("Certificate and file life", """
stateDiagram-v2
  [*] --> Issued: CertificateIssueService.issueIfEligible (once per customer)
  Issued --> Revoked: TEN-03 CertificateRegisterService (written reason)
  Revoked --> [*]
  state "Files" as F {
    [*] --> Pending: render message written at issue
    Pending --> Ready: CertificateRenderProcessor stores and checksums
    Pending --> Failed: retries used up, alarm
    Failed --> Pending: retry
  }
"""),
]

FE_FOLDERS = "Only `frontend/src/features/certificates/` and its route files are touched: `components/` (`CertificatePage`, `CertificateCard`, `QrCode`, `CertificateFullPage`, `PdfDownloadButton`, `SharePage`, `ShareFallbackNotice`, `CertificateNotEarnedPage`, `CertificateSteps`, `CheckPage`, `SerialInput`, `CheckResultCard`), `hooks/` (`useCertificate`, `usePdfAddress`, `useShare`, `useCertificateCheck`, `certificate.keys.ts`), `services/` (`certificate.service.ts`, `check.service.ts`), `schemas/serialSchema.ts`, `types/certificate.types.ts`. Routes: `src/app/(customer)/certificate/page.tsx`, `certificate/full/page.tsx`, `certificate/share/page.tsx` and `src/app/(public)/check/page.tsx`. Texts in `resources/en/certificate.ts` and `resources/hi/certificate.ts`."

FE_FOUNDATION = "Every screen slice uses pieces of other epics that are only cited: the customer frame (tenant logo, programme name, EN / हिं switch, menu), the assistant line and Ask Mitra button (EPIC-CUS-04), `lib/api-client.ts`, `useText()`, `TenantProvider`, and `OutputEncoder` (LLD-EPIC-PLT-01). The public check page uses the public shell: the same header with no menu and no assistant. The certificate card (`CertificateCard`) is drawn once and used by CUS-16, 17 and 18. The marks K-D7, K-D22 to K-D24 on the HF pages are review tags and are not drawn."

TABLES = [
    ("certificate", "libs/certificates", "id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language", "Unique on tenant and customer (one per customer); unique on tenant and serial; serial and signed code never updated", "07-X-01, 07-X-02, 24-03"),
    ("certificate_file", "libs/certificates", "id, tenant_id, certificate_id, kind (pdf, share_image), file_ref, checksum, state (pending, ready, failed), attempts", "Unique on certificate and kind, so a second render makes no second file", "17-03, 17-04"),
    ("certificate_serial_counter", "libs/certificates", "tenant_id, year, last_value", "One row per tenant and year; read with a row lock when a serial is made", "07-X-01"),
    ("idempotency_record, audit_entry, outbox_entry", "libs/core, libs/audit, libs/database (LLD-EPIC-PLT-01)", "as in the platform LLD", "Reused", "18-03, 07-X-04"),
]

RW = [
    ("001", "certificate (locked), certificate_serial_counter, quiz status and stage completion (ports)", "certificate, certificate_file (pending), certificate_serial_counter, outbox_entry, audit_entry"),
    ("002", "certificate, certificate design settings (port), customer name and language, stage and quiz status (ports)", "none"),
    ("003", "certificate, certificate_file", "audit_entry"),
    ("004", "certificate, certificate_file", "idempotency_record, audit_entry"),
    ("005", "certificate", "audit_entry (check log without personal data)"),
    ("006 to 010", "none (the screens use the contracts)", "none"),
    ("011", "certificate, tenant design settings", "certificate_file, stored file (through the file store)"),
    ("012", "consent (port)", "outbox_entry"),
]

CTL = "apps/customer-api/src/controllers/certificate/certificate.controller.ts"
CS = "libs/certificates/src/services/"
SLICES = {}

SLICES[1] = dict(story=1, title="Issue the certificate once, with a serial number and a signed code", rows=[
    R("migrations/YYYYMMDDHHmm_create_certificate.ts", "CreateCertificateMigration", "up, down", 1, "BE", "07-X-01"),
    R("migrations/YYYYMMDDHHmm_create_certificate_file.ts", "CreateCertificateFileMigration", "up, down", 1, "BE", "17-04"),
    R("migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts", "CreateSerialCounterMigration", "up, down", 1, "BE", "07-X-01"),
    R("libs/certificates/src/models/certificate.model.ts", "CertificateModel", "(model, extends BaseModel)", 1, "BE", "07-X-06"),
    R("libs/certificates/src/models/certificate-file.model.ts", "CertificateFileModel", "(model, extends BaseModel)", 1, "BE", ""),
    R("libs/certificates/src/repositories/certificate/contract.ts", "CertificateRepository", "lockForCustomer, insert, findOwned, findCurrent, findBySerial, findForRender, listForTenant, markRevoked", 1, "BE", "07-X-01, 16-01, 07-X-06", "", "new", "The tenant results epic (TEN-03) lists and revokes through listForTenant and markRevoked; nothing else writes the status."),
    R("libs/certificates/src/adapters/certificate-store.adapter.ts", "CertificateStoreAdapter", "findPage, findOne, countByStatus, markRevoked", 1, "BE", "", "", "new", "Implements CertificateStorePort of EPIC-TEN-03 over CertificateRepository; the register and revoke classes of that epic call the port."),
    R("libs/certificates/src/repositories/certificate-file/contract.ts", "CertificateFileRepository", "find, insertPending, markReady, markFailed", 1, "BE", "17-03"),
    R("libs/certificates/src/repositories/certificate-serial-counter/contract.ts", "SerialCounterRepository", "next", 1, "BE", "07-X-01"),
    R("libs/certificates/src/enums/certificate-status.enum.ts", "CertificateStatus", "(enum)", 1, "BE", "", "", "new", "Used by the register of the tenant results epic."),
    R("libs/certificates/src/policies/certificate-transitions.policy.ts", "CertificateTransitions", "table", 1, "BE", "07-X-02"),
    R("libs/certificates/src/services/serial-number.service.ts", "SerialNumberService", "next, isWellFormed", 1, "BE", "07-X-01, 24-06"),
    R(CS + "certificate-issue.service.ts", "CertificateIssueService", "issueIfEligible, currentFor", 1, "BE", "07-X-01, 07-X-03, 07-X-04, 07-X-05", "", "new", "Implements CertificateIssuerPort of the assessment library; called inside the quiz submit transaction."),
    R("libs/certificates/src/errors/certificate-issue-failed.exception.ts", "CertificateIssueFailedException", "toBody", 1, "BE", "07-X-03"),
    R("config/certificate.ts", "CertificateConfig", "defaults", 1, "BE", "", "", "new"),
    R("libs/certificates/src/module.ts", "CertificatesModule", "providers", 1, "BE", "", "", "extend"),
    R("libs/certificates/src/index.ts", "CertificatesIndex", "exports", 1, "BE", "", "", "extend"),
], steps=[
    ("CertificateIssueService.issueIfEligible", "1 Join the caller's transaction (TransactionHelper.run of the quiz submit; no new one). 2 CertificateRepository.lockForCustomer: advisory lock on the customer, and the unique index on tenant and customer is the second lock (**control**: two passes at the same moment give one certificate). 3 When a certificate exists return it unchanged. 4 Check AttemptSummaryService.summarise says PASSED and StageCompletionReaderPort.openStages is empty; otherwise return no certificate. 5 StatusTransitionPolicy.assertAllowed(CertificateTransitions.table, none, ISSUED) (**control**). 6 SerialNumberService.next; DocumentSigner.sign(tenant, serial, issued date) with the key from KeyServicePort (**control**: key only from the key service, never in code, images or logs). 7 CertificateRepository.insert and CertificateFileRepository.insertPending for the pdf and the share image. 8 OutboxWriter.add('certificate.render', certificateId). 9 AuditWriter.record: who, what, when, result, no mobile number (**control**). 10 Any failure throws CertificateIssueFailedException; the caller's transaction rolls back the quiz result too (**control**).", "TransactionHelper.run, CertificateRepository.lockForCustomer, AttemptSummaryService.summarise, StageCompletionReaderPort.openStages, StatusTransitionPolicy.assertAllowed, SerialNumberService.next, DocumentSigner.sign, OutboxWriter.add, AuditWriter.record"),
    ("SerialNumberService.next", "Lock the counter row of the tenant and year (SerialCounterRepository.next), add one, return the serial in the configured format (the sample on the HF pages is SR-2027-000123; {blue}the format is not agreed, kept in CertificateConfig{/blue}). isWellFormed checks the shape with a fixed pattern, nothing else.", "SerialCounterRepository.next, CertificateConfig.defaults"),
    ("CertificateIssueService.currentFor", "CertificateRepository.findCurrent for the session's customer (used by the quiz result to show certificate id and serial).", "CertificateRepository.findCurrent"),
])

SLICES[2] = dict(story=2, title="My certificate, or the not-yet-earned state (API-CRT-01)", rows=[
    R(CTL, "CertificateController", "current", 2, "BE", "16-02", "API-CRT-01"),
    R("apps/customer-api/src/transformer/certificate/certificate.transformer.ts", "CertificateTransformer", "toView", 2, "BE", "16-03"),
    R(CS + "certificate-view.service.ts", "CertificateViewService", "current", 2, "BE", "19-01, 07-X-06", "", "new", "None."),
    R(CS + "not-earned-builder.service.ts", "NotEarnedBuilder", "build", 2, "BE", "19-02"),
    R(CS + "certificate-design-reader.service.ts", "CertificateDesignReader", "read", 2, "BE", ""),
    R(CS + "check-link.service.ts", "CheckLinkService", "build", 2, "BE", "", "", "new", "Share and PDF use the same link."),
    R("libs/certificates/src/errors/certificate-not-found.exception.ts", "CertificateNotFoundException", "toBody", 2, "BE", "16-01"),
    R("tests/rbac/certificate.rbac.ts", "CertificateRbacEntries", "register", 2, "BE", "16-02"),
    R("tests/tenancy/certificate.tenancy.ts", "CertificateTenancyEntries", "register", 2, "BE", "07-X-06, 16-01"),
    R("apps/customer-api/src/module.ts", "CustomerApiModule", "imports", 2, "BE", "", "", "extend"),
], steps=[
    ("CertificateController.current", "1 SessionGuard refuses a call with no valid session with the standard sign-in error and a security-log entry (**control**). 2 The route carries NoStoreInterceptor (**control**). 3 CertificateViewService.current with no id: the customer is the session's. 4 CertificateTransformer.toView.", "SessionGuard, NoStoreInterceptor, CertificateViewService.current, CertificateTransformer.toView"),
    ("CertificateViewService.current", "1 CertificateRepository.findCurrent through BaseModel.forTenant and the session's customer (**control**: a certificate of another tenant or customer is never returned). 2 Found: add the tenant's wording, logo and design through CertificateDesignReader.read, the customer's name and language, and CheckLinkService.build. 3 Not found: NotEarnedBuilder.build; no certificate is created and no id the caller sends is read (**control**).", "CertificateRepository.findCurrent, CertificateDesignReader.read, CheckLinkService.build, NotEarnedBuilder.build"),
    ("NotEarnedBuilder.build", "**control** Read the stored stage completion (StageCompletionReaderPort.openStages) and the stored quiz status (AttemptSummaryService.summarise); ignore any progress or result value in the request. Return the three steps and what is still open.", "StageCompletionReaderPort.openStages, AttemptSummaryService.summarise"),
    ("CertificateTransformer.toView", "**control** ResponseMapper.map with the named shape (state, certificate fields, missing steps); the shape has no mobile number. `dealerName` is for the certificate and PDF only.", "ResponseMapper.map"),
])

SLICES[3] = dict(story=3, title="Signed, time-limited address of the PDF (API-CRT-02)", rows=[
    R(CTL, "CertificateController", "pdf", 3, "BE", "17-01", "API-CRT-02", "extend"),
    R("apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts", "CertificateIdParamDto", "schema", 3, "BE", ""),
    R("apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts", "PdfAddressTransformer", "toView", 3, "BE", ""),
    R(CS + "certificate-download.service.ts", "CertificateDownloadService", "addressFor", 3, "BE", "17-01, 17-02, 17-03, 17-05, 07-X-06", "", "new", "None."),
    R("libs/certificates/src/errors/certificate-file.exception.ts", "CertificateFileException", "toBody", 3, "BE", "17-03"),
], steps=[
    ("CertificateController.pdf", "1 SessionGuard and the rate rule. 2 CertificateIdParamDto through StrictValidationPipe. 3 CertificateDownloadService.addressFor. 4 PdfAddressTransformer.toView: state READY with address and expiresInSeconds, or PREPARING.", "SessionGuard, StrictValidationPipe, CertificateDownloadService.addressFor"),
    ("CertificateDownloadService.addressFor", "1 CertificateRepository.findOwned (**control**: another customer's id, another tenant's id or a made-up id give the standard not-found error and no address). 2 CertificateFileRepository.find; when the state is not READY return PREPARING (no file or job is made here, **control**: a second tap makes nothing new). 3 ChecksumGuard.verify of the stored file; a changed file gives CertificateFileException (**control**). 4 FileAddressPort.addressFor(fileRef, customerId, CertificateConfig.addressSeconds = 300) so the address is valid 5 minutes and made for this customer only (**control**). 5 AuditWriter.record (who, what, when; no mobile number, **control**). 6 Return the address.", "CertificateRepository.findOwned, CertificateFileRepository.find, ChecksumGuard.verify, FileAddressPort.addressFor, AuditWriter.record"),
], seq="""
sequenceDiagram
  participant S as Screen CUS-17
  participant C as CertificateController
  participant D as CertificateDownloadService
  participant R as CertificateRepository
  participant F as CertificateFileRepository
  participant K as ChecksumGuard
  participant A as FileAddressPort
  participant AU as AuditWriter
  S->>C: GET pdf
  C->>D: addressFor
  D->>R: findOwned (tenant and customer)
  alt not found or not theirs
    R-->>S: standard not-found error
  else found
    D->>F: find
    alt not ready
      D-->>S: PREPARING
    else ready
      D->>K: verify checksum
      K-->>D: ok or refuse
      D->>A: addressFor 5 minutes, this customer
      D->>AU: record
      D-->>S: READY with address
    end
  end
""", seq_title="Sequence of the PDF address:")

SLICES[4] = dict(story=4, title="Share text, picture and public check link (API-CRT-03)", rows=[
    R(CTL, "CertificateController", "share", 4, "BE", "18-03, 18-04", "API-CRT-03", "extend"),
    R("apps/customer-api/src/transformer/certificate/share.transformer.ts", "ShareTransformer", "toView", 4, "BE", ""),
    R(CS + "share.service.ts", "ShareService", "build", 4, "BE", "18-01, 18-02", "", "new", "None."),
], steps=[
    ("CertificateController.share", "1 IdempotencyInterceptor (**control**: same key, same answer, nothing new) and RateLimitGuard with 30 a minute for a customer (**control**). 2 CertificateIdParamDto. 3 ShareService.build. 4 ShareTransformer.toView.", "IdempotencyInterceptor, RateLimitGuard, ShareService.build"),
    ("ShareService.build", "1 CertificateRepository.findOwned (**control**: another customer's id gives the standard not-found error). 2 Build the text from first name, last initial, serial, certificate name and CheckLinkService.build only (**control**: no mobile number, dealer, full name or session value). 3 Add the address of the share picture (CertificateFileRepository.find, FileAddressPort.addressFor) when the image is ready. 4 AuditWriter.record. No outside service is called; the phone's own share sheet sends.", "CertificateRepository.findOwned, CheckLinkService.build, CertificateFileRepository.find, FileAddressPort.addressFor, AuditWriter.record"),
])

SLICES[5] = dict(story=5, title="Public check page: genuine or not found (API-PUB-01)", rows=[
    R("apps/customer-api/src/controllers/public/public-certificate.controller.ts", "PublicCertificateController", "check", 5, "BE", "24-05, 24-08, 24-10", "API-PUB-01"),
    R("config/public-routes.ts", "PublicRoutes", "list", 5, "BE", "24-01", "", "extend"),
    R("apps/customer-api/src/dtos/public/serial-param.dto.ts", "SerialParamDto", "schema", 5, "BE", "24-06"),
    R("apps/customer-api/src/transformer/public/public-certificate.transformer.ts", "PublicCertificateTransformer", "toView", 5, "BE", "24-02"),
    R(CS + "certificate-check.service.ts", "CertificateCheckService", "check", 5, "BE", "24-03, 24-07", "", "new", "None."),
    R(CS + "check-answer.builder.ts", "CheckAnswerBuilder", "genuine, notFound", 5, "BE", "24-04, 24-08"),
    R("libs/certificates/src/policies/check-alert.policy.ts", "CheckAlertPolicy", "note", 5, "BE", "24-09"),
], steps=[
    ("PublicCertificateController.check", "1 The route is on the written public list (PublicRoutes.list; **control**: every other certificate route stays guarded). 2 SecurityHeadersInterceptor adds the header set with the frame ban (**control**). 3 RateLimitGuard 30 a minute for an address (**control**), keyed by the address. 4 SerialParamDto: the serial is upper case and in the fixed form, or the call is refused as plain Not found (**control**: hostile or long text never reaches a query). 5 CertificateCheckService.check inside FailClosedRunner.run. 6 PublicCertificateTransformer.toView.", "PublicRouteList.isPublic, SecurityHeadersInterceptor.intercept, RateLimitGuard.canActivate, StrictValidationPipe.transform, FailClosedRunner.run, CertificateCheckService.check"),
    ("CertificateCheckService.check", "1 Tenant of the page from TenantResolverPort. 2 SerialNumberService.isWellFormed; odd form gives the not-found answer. 3 CertificateRepository.findBySerial (parameterised, tenant filter). 4 When a signed code is carried, DocumentSigner.verify; a changed code gives the same not-found answer (**control**). 5 Found, valid and ISSUED: CheckAnswerBuilder.genuine(first name, last initial, date, issuer, programme). 6 Every other case: CheckAnswerBuilder.notFound, one fixed body, so unknown and changed cannot be told apart (**control**). 7 An internal error (database, signature service) is never Genuine: FailClosedRunner turns it into the standard failure body (**control**). 8 CheckAlertPolicy.note counts failed or limited checks and emits an alert past the threshold; the log line holds no personal data (**control**).", "TenantResolverPort.fromRequest, SerialNumberService.isWellFormed, CertificateRepository.findBySerial, DocumentSigner.verify, CheckAnswerBuilder.genuine, CheckAnswerBuilder.notFound, CheckAlertPolicy.note"),
    ("CheckAlertPolicy.note", "CachePort.incrementWithExpiry on the address and the minute; past the threshold in CertificateConfig call SecurityEventEmitter.emit('certificate.check.abuse') without the serial or the address in clear text beyond what the log rule allows.", "CachePort.incrementWithExpiry, SecurityEventEmitter.emit"),
], seq="""
sequenceDiagram
  participant P as Public page CUS-24
  participant H as SecurityHeadersInterceptor
  participant RL as RateLimitGuard
  participant C as PublicCertificateController
  participant FC as FailClosedRunner
  participant K as CertificateCheckService
  participant DB as CertificateRepository
  participant SG as DocumentSigner
  P->>H: GET certificates/serial
  H->>RL: header set added
  RL->>C: within 30 a minute
  C->>FC: run
  FC->>K: check
  K->>DB: findBySerial
  K->>SG: verify signed code when carried
  alt found, valid, issued
    K-->>P: valid, first name and last initial, date, issuer, programme
  else every other case or any failure
    K-->>P: one fixed Not found answer (or the standard failure body)
  end
""", seq_title="Sequence of the public check:")

SLICES[6] = dict(story=6, title="Certificate on the phone (CUS-16)", rows=[
    R("frontend/src/app/(customer)/certificate/page.tsx", "CertificateRoute", "render", 6, "FE", ""),
    R("src/features/certificates/components/CertificatePage/CertificatePage.tsx", "CertificatePage", "render", 6, "FE", "16-04"),
    R("src/features/certificates/components/CertificateCard/CertificateCard.tsx", "CertificateCard", "render", 6, "FE", "16-04"),
    R("src/features/certificates/components/QrCode/QrCode.tsx", "QrCode", "render", 6, "FE", ""),
    R("src/features/certificates/hooks/useCertificate.ts", "useCertificate", "query", 6, "FE", ""),
    R("src/features/certificates/hooks/certificate.keys.ts", "certificateKeys", "all, current", 6, "FE", ""),
    R("src/features/certificates/services/certificate.service.ts", "certificateService", "getCurrent", 6, "FE", ""),
    R("src/features/certificates/types/certificate.types.ts", "CertificateTypes", "(types)", 6, "FE", ""),
    R("frontend/resources/en/certificate.ts", "CertificateTextEn", "(texts)", 6, "FE", ""),
    R("frontend/resources/hi/certificate.ts", "CertificateTextHi", "(texts)", 6, "FE", ""),
    R("src/constants/addressMap.ts", "AddressMap", "routes", 6, "FE", "", "", "extend"),
], hf=dict(states="CUS-16 main view; Hindi text; Long name (3 states).", blocks=[
    ("Header, `Congratulations!` and the assistant line `You did it, <first name>!`", "CustomerFrame, AssistantCard (cited), CertificatePage", "name from the session profile"),
    ("Certificate card: logo, `Certificate`, `Safety Ready`, wording, name, date, serial, issuer, QR", "CertificateCard, QrCode", "all values from API-CRT-01 and the tenant's design; long names wrap; {blue}wording and layout are placeholders until the tenant approves the design (TBD-CUS07-04){/blue}"),
    ("Three buttons (View full certificate, Share, Back to home) and Ask Mitra", "CertificatePage, AskButton (cited)", "{blue}dealer name and serial format not agreed (TBD-CUS07-01, 03){/blue}"),
]), steps=[
    ("CertificateCard.render", "**control** Every name, wording line and serial is drawn through OutputEncoder.render as text; markup in a name never runs.", "OutputEncoder.render"),
])

SLICES[7] = dict(story=7, title="Full certificate and PDF download (CUS-17)", rows=[
    R("frontend/src/app/(customer)/certificate/full/page.tsx", "CertificateFullRoute", "render", 7, "FE", ""),
    R("src/features/certificates/components/CertificateFullPage/CertificateFullPage.tsx", "CertificateFullPage", "render", 7, "FE", ""),
    R("src/features/certificates/components/PdfDownloadButton/PdfDownloadButton.tsx", "PdfDownloadButton", "render", 7, "FE", "17-04"),
    R("src/features/certificates/hooks/usePdfAddress.ts", "usePdfAddress", "query", 7, "FE", "17-04"),
    R("src/features/certificates/services/certificate.service.ts", "certificateService", "getPdfAddress", 7, "FE", "", "", "extend"),
], hf=dict(states="CUS-17 main view; Preparing the PDF; Download failed (3 states).", blocks=[
    ("Title and large certificate card", "CertificateFullPage, CertificateCard (shared)", "-"),
    ("Two notes (check by serial and QR; landscape A4 page)", "CertificateFullPage", "text from useText()"),
    ("Download PDF with three states (ready, preparing, failed)", "PdfDownloadButton", "disabled while the call runs; polls while PREPARING; failed shows Try again {blue}(HF offers sharing the link, the epic Try again: to confirm){/blue}"),
    ("Share and Ask Mitra", "CertificateFullPage, AskButton (cited)", "-"),
]))

SLICES[8] = dict(story=8, title="Share through the phone's share options (CUS-18)", rows=[
    R("frontend/src/app/(customer)/certificate/share/page.tsx", "ShareRoute", "render", 8, "FE", ""),
    R("src/features/certificates/components/SharePage/SharePage.tsx", "SharePage", "render", 8, "FE", ""),
    R("src/features/certificates/components/ShareFallbackNotice/ShareFallbackNotice.tsx", "ShareFallbackNotice", "render", 8, "FE", ""),
    R("src/features/certificates/hooks/useShare.ts", "useShare", "mutate", 8, "FE", "18-03"),
    R("src/features/certificates/services/certificate.service.ts", "certificateService", "share", 8, "FE", "", "", "extend"),
], hf=dict(states="CUS-18 main view; No app to share with; Sharing cancelled (3 states).", blocks=[
    ("Title and preview card", "SharePage, CertificateCard (shared)", "-"),
    ("Share sheet (WhatsApp, Messages, Email, Save image, Copy link, More)", "SharePage uses the browser share function (`navigator.share`)", "the HF sheet is a stand-in for the phone's own sheet and is not built; the WhatsApp channel of the tenant is later phase (slice 12)"),
    ("Note and `Open the check page`", "SharePage", "link from API-CRT-03"),
    ("No app to share with / Sharing cancelled", "ShareFallbackNotice", "{blue}HF says copy the link, the epic says offer the PDF download (FR-031.3): both offered, to confirm (TBD-CUS07-08){/blue}"),
]), steps=[
    ("useShare.mutate", "One Idempotency-Key per tap (**control**), disable the button while the call runs; call certificateService.share; hand the text, picture and link to `navigator.share`; when it is not available show ShareFallbackNotice.", "certificateService.share"),
])

SLICES[9] = dict(story=9, title="What is left to do before the certificate (CUS-19)", rows=[
    R("frontend/src/app/(customer)/certificate/page.tsx", "CertificateRoute", "render", 9, "FE", "", "", "extend"),
    R("src/features/certificates/components/CertificateNotEarnedPage/CertificateNotEarnedPage.tsx", "CertificateNotEarnedPage", "render", 9, "FE", ""),
    R("src/features/certificates/components/CertificateSteps/CertificateSteps.tsx", "CertificateSteps", "render", 9, "FE", ""),
], hf=dict(states="CUS-19 main view (1 state).", blocks=[
    ("Title `Your certificate is waiting`, assistant line, lock badge", "CertificateNotEarnedPage, AssistantCard (cited)", "state NOT_EARNED of API-CRT-01 picks this page in `CertificateRoute`"),
    ("Three steps: Awareness and Education together, the quiz, the certificate", "CertificateSteps", "real progress only; the note `Sample progress` is a review aid and is not built"),
    ("Buttons: Continue learning, Go to the quiz, Back to home", "CertificateNotEarnedPage", "{blue}HF has two main buttons, the epic names only Go to the quiz (TBD-CUS07-10, 11){/blue}"),
]))

SLICES[10] = dict(story=10, title="Public certificate check page (CUS-24)", rows=[
    R("frontend/src/app/(public)/check/page.tsx", "CheckRoute", "render", 10, "FE", ""),
    R("src/features/certificates/components/CheckPage/CheckPage.tsx", "CheckPage", "render", 10, "FE", "24-06, 24-07, 24-10"),
    R("src/features/certificates/components/SerialInput/SerialInput.tsx", "SerialInput", "render", 10, "FE", "24-06"),
    R("src/features/certificates/components/CheckResultCard/CheckResultCard.tsx", "CheckResultCard", "render", 10, "FE", "24-07"),
    R("src/features/certificates/hooks/useCertificateCheck.ts", "useCertificateCheck", "query", 10, "FE", "24-07"),
    R("src/features/certificates/services/check.service.ts", "checkService", "check", 10, "FE", ""),
    R("src/features/certificates/schemas/serialSchema.ts", "serialSchema", "parse", 10, "FE", "24-06"),
], hf=dict(states="CUS-24 main view; Genuine; Not found; Hindi text (4 states).", blocks=[
    ("Header (logo, programme name, EN / हिं), no menu, no assistant", "public shell header (CustomerFrame public variant, cited)", "{blue}no session, so the language comes from the page address or the tenant default (TBD-CUS07-12){/blue}"),
    ("Title, serial field with hint, Check button", "CheckPage, SerialInput", "serialSchema trims, upper-cases and refuses other forms before any call"),
    ("Genuine card: issued by, name as first name and last initial, date, serial, certificate", "CheckResultCard", "shows only what API-PUB-01 returns"),
    ("Not found card and the failure card", "CheckResultCard", "a failure or limit never shows Genuine (AC-SEC-CUS-24-07)"),
    ("Public-page note", "CheckPage", "review aid, not built"),
]), steps=[
    ("useCertificateCheck.query", "Parse the serial with serialSchema (**control**: hostile text, spaces, small letters or long text are refused on the page and again by the server); call checkService.check; map 404 to Not found, 429 to the wait message and any other failure to the failure card; never to Genuine (**control**).", "serialSchema.parse, checkService.check"),
])

SLICES[11] = dict(story=11, title="Background job: make the PDF and share image once", rows=[
    R("apps/background-worker/src/processors/certificate-render.processor.ts", "CertificateRenderProcessor", "handle", 11, "BE", "17-03, 17-04, 07-X-07"),
    R("apps/background-worker/src/messages/certificate-render.message.ts", "CertificateRenderMessage", "(message shape)", 11, "BE", ""),
    R(CS + "certificate-renderer.service.ts", "CertificateRenderer", "renderPdf, renderShareImage", 11, "BE", "07-X-07"),
    R("libs/certificates/src/ports/pdf-render.port.ts", "PdfRenderPort", "render", 11, "BE", ""),
    R("libs/certificates/src/ports/pdf-render.fakes.ts", "StubPdfRender", "render", 11, "BE", ""),
], steps=[
    ("CertificateRenderProcessor.handle", "1 PlainDataReader.parse of the message body. 2 CertificateFileRepository.find: when a file of this kind exists in state READY, stop (**control**: no second file). 3 CertificateRepository.findForRender (the certificate by id for the tenant of the message) and CertificateDesignReader.read. 4 CertificateRenderer.renderPdf (landscape A4, the customer's language) and renderShareImage. 5 FileStore.put (type and size checked) and ChecksumGuard.compute; CertificateFileRepository.markReady with the checksum (**control**: a changed file fails at read). 6 On failure retry with back-off, then markFailed and SecurityEventEmitter.emit for the alarm.", "PlainDataReader.parse, CertificateFileRepository.find, CertificateRepository.findForRender, CertificateDesignReader.read, CertificateRenderer.renderPdf, FileStore.put, ChecksumGuard.compute, SecurityEventEmitter.emit"),
    ("CertificateRenderer.renderPdf", "**control** Print the tenant's name, logo reference and wording as text only (no markup, no script) through PdfRenderPort; {blue}the PDF tool is chosen at dependency review{/blue}.", "PdfRenderPort.render"),
])

SLICES[12] = dict(story=12, title="Certificate through the tenant's WhatsApp channel, only with consent (later phase, TBD-Future)", rows=[
    R("apps/background-worker/src/processors/certificate-message.processor.ts", "CertificateMessageProcessor", "handle", 12, "BE", "", "TBD-CUS07-09"),
    R("apps/background-worker/src/messages/certificate-message.message.ts", "CertificateMessage", "(message shape)", 12, "BE", ""),
], steps=[
    ("CertificateMessageProcessor.handle", "1 ConsentReaderPort and the tenant's channel setting; when either is missing stop and show no option. 2 OutboxWriter.add with the share link only. 3 Send through MessageConnectorPort with OutsideCallClient (time limit, back-off, breaker). 4 On failure the job goes to the dead-letter state and the screen offers the PDF download (FR-031.3).", "ConsentReaderPort, OutboxWriter.add, OutsideCallClient.call"),
], note="No message is sent by the platform until this feature is built. Later phase.")

CONTRACTS = [
    ("API-CRT-01 My certificate or not yet earned", "US-CUS07-002", "`CertificateController.current`, `CertificateViewService`"),
    ("API-CRT-02 PDF address", "US-CUS07-003", "`pdf`, `CertificateDownloadService`"),
    ("API-CRT-03 Share", "US-CUS07-004", "`share`, `ShareService`"),
    ("API-PUB-01 Public check (no sign-in)", "US-CUS07-005", "`PublicCertificateController.check`, `CertificateCheckService`"),
    ("Certificate issue (internal)", "US-CUS07-001", "`CertificateIssueService` implements `CertificateIssuerPort` of LLD-EPIC-CUS-06; called inside the quiz submit"),
    ("Quiz submit API-ASM-05", "US-CUS06-005", "Calls the issue; the response carries certificate id and serial"),
    ("Register list and revoke (API-RES-04, 05)", "US-TEN03-003, 004", "Call `CertificateStorePort` (`CertificateStoreAdapter` here); a revoked certificate answers Not found on the public page"),
    ("Message through the tenant channel", "none yet (TBD-CUS07-09)", "Class behind a port with a stand-in"),
]

CONTROLS = {
    "07-X-01": ("CertificateIssueService", "issueIfEligible", 1, None, None),
    "07-X-02": ("CertificateTransitions", "table", 1, "StatusTransitionPolicy", None),
    "07-X-03": ("CertificateIssueService", "issueIfEligible", 1, "TransactionHelper", None),
    "07-X-04": ("CertificateIssueService", "issueIfEligible", 1, "AuditWriter", None),
    "07-X-05": ("CertificateIssueService", "issueIfEligible", 1, "DocumentSigner and KeyServicePort", None),
    "16-01": ("CertificateRepository", "findOwned", 1, "BaseModel", None),
    "07-X-06": ("CertificateViewService", "current", 2, "TenantContext", None),
    "16-02": ("CertificateController", "current", 2, "SessionGuard", None),
    "16-03": ("CertificateTransformer", "toView", 2, "ResponseMapper and NoStoreInterceptor", None),
    "19-01": ("CertificateViewService", "current", 2, None, None),
    "19-02": ("NotEarnedBuilder", "build", 2, None, None),
    "17-01": ("CertificateDownloadService", "addressFor", 3, "BaseModel", None),
    "17-02": ("CertificateDownloadService", "addressFor", 3, "New: the address comes from FileAddressPort (LLD-EPIC-CUS-06, section 3.6); the platform register has no class for it", None),
    "17-03": ("CertificateDownloadService", "addressFor", 3, "ChecksumGuard", None),
    "17-04": ("CertificateRenderProcessor", "handle", 11, None, None),
    "17-05": ("CertificateDownloadService", "addressFor", 3, "AuditWriter", None),
    "18-01": ("ShareService", "build", 4, "BaseModel", None),
    "18-02": ("ShareService", "build", 4, None, None),
    "18-03": ("CertificateController", "share", 4, "IdempotencyInterceptor", None),
    "18-04": ("CertificateController", "share", 4, "RateLimitGuard", None),
    "24-01": ("PublicRoutes", "list", 5, "PublicRouteList", None),
    "24-02": ("PublicCertificateTransformer", "toView", 5, "ResponseMapper", None),
    "24-03": ("CertificateCheckService", "check", 5, "DocumentSigner", None),
    "24-04": ("CheckAnswerBuilder", "notFound", 5, None, None),
    "24-05": ("PublicCertificateController", "check", 5, "RateLimitGuard", None),
    "24-06": ("SerialParamDto", "schema", 5, "StrictValidationPipe", None),
    "24-07": ("CertificateCheckService", "check", 5, "FailClosedRunner", None),
    "24-08": ("CheckAnswerBuilder", "genuine", 5, None, None),
    "24-09": ("CheckAlertPolicy", "note", 5, "SecurityEventEmitter", None),
    "24-10": ("PublicCertificateController", "check", 5, "SecurityHeadersInterceptor", None),
    "16-04": ("CertificateCard", "render", 6, "OutputEncoder", None),
    "07-X-07": ("CertificateRenderer", "renderPdf", 11, "OutputEncoder", None),
}

NA = {
    "A06": "no new library is added by this epic as a control; the PDF and QR libraries are chosen at the dependency review of LLD-EPIC-PLT-01 and no criterion of the stories names one",
    "A10": "no call to another address on a customer's behalf in phase 1; the later message through the tenant's channel uses OutsideCallClient (LLD-EPIC-PLT-01) and no criterion of the stories names it",
}

NEEDS = [
    ("Quiz submit that calls the issue", "Written (EPIC-CUS-06)", "Slice 1", "`CertificateIssuerPort`", "Stand-in in the assessment tests"),
    ("Stage completion and quiz status", "Written port (CUS-06); implementation TBD-Future (CUS-03)", "Slices 1, 2", "`StageCompletionReaderPort`, `AttemptSummaryService`", "`AssessmentPortStandIns`"),
    ("File address valid 5 minutes", "TBD-Future (files epic CNT-01)", "Slices 3, 4", "`FileAddressPort`", "`AssessmentPortStandIns.fileAddress`"),
    ("Certificate design settings (name, wording, logo, design)", "TBD-Future (tenant epic; screens phase 2, TBD-CUS07-04)", "Slices 2, 11", "`TenantSettingsReader`", "Placeholder wording and layout"),
    ("Tenant of a public route", "Open (PLT-02, point P-9 of LLD-EPIC-PLT-01)", "Slice 5", "`TenantResolverPort`", "Test sets the tenant directly"),
    ("Signing key", "Confirmed (key service, LLD-EPIC-PLT-01)", "Slice 1", "`KeyServicePort`", "Local file key in development only"),
    ("Consent and message channel", "TBD-Future (CUS-01, INT-02)", "Slice 12", "ports", "Stand-ins that refuse"),
    ("Language of the public page", "{blue}Open: no session, so address or tenant default (TBD-CUS07-12){/blue}", "Slice 10", "query value or tenant default", "Tenant default"),
]

NEEDED_BY = "EPIC-CUS-06 calls `CertificateIssuerPort` (this epic implements it). EPIC-TEN-03 (results) lists and revokes certificates through `CertificateStorePort` (`CertificateStoreAdapter` here) and exports without the mobile number. EPIC-CUS-02 may show the certificate in the menu (state from API-CRT-01). EPIC-RWD-01 (rewards, later) may read the issue event from the audit trail."

RISKS = [
    ("The serial format and what the QR holds are not agreed (TBD-CUS07-01, 02)", "Rework of the check link and the pattern", "Format kept in `CertificateConfig`; the check accepts serial alone and serial with signed code"),
    ("Sequential serials can be tried one after another", "Someone learns which serials exist", "Rate limit, one fixed Not found answer, minimum data; {blue}suggested: serial alone shows only valid or not found, name only with the signed code (point P-2){/blue}"),
    ("The PDF tool is not chosen", "Render job cannot run for real", "`PdfRenderPort` with a stub; tool chosen at the dependency review"),
    ("A revoked certificate", "Public page must not say Genuine", "The check requires status ISSUED; TEN-03 owns the revoke"),
    ("Issue fails inside the quiz submit", "A pass is not stored", "By design the submit is rolled back and repeated by the customer (LLD-EPIC-CUS-06, P-6)"),
]

ORDER = [
    ("1", "Tables, models, repositories, serial service, issue service, status table", "1", "LLD-EPIC-CUS-06 slice 5 ports; LLD-EPIC-PLT-01 `DocumentSigner`"),
    ("2", "Customer view, not-earned state, check link, design reader", "2", "step 1"),
    ("3", "PDF address and share", "3, 4", "step 1; `FileAddressPort` stand-in"),
    ("4", "Render job", "11", "step 1; file store"),
    ("5", "Public check", "5", "step 1; `TenantResolverPort` stand-in"),
    ("6", "Screens CUS-16 to CUS-19 and CUS-24", "6, 7, 8, 9, 10", "steps 2, 3, 5 (or a mock server)"),
    ("7", "Later phase message", "12", "step 1; no deadline"),
]

TESTS_E2E = "4 journeys: pass then see the certificate, download and share, not-yet-earned state, public check genuine and not found"
TESTS_WF = "WF-W8 (quiz and certificate) and IT-ASM-CRT (submit issues the certificate), IT-CRT-PUB (QR to check page)"

OPEN = [
    ("P-1", "Serial format (HF pages SR-2027-000123, epic sample SM-2026-004217)", "Keep the format in `CertificateConfig`; start with the HF format until the tenant agrees"),
    ("P-2", "What the QR link and the public check show", "The QR link holds serial and signed code; a typed serial alone shows only valid or not found, and the name only with the signed code"),
    ("P-3", "Dealer name on the certificate (FR-030.3) is not on the HF pages", "Store it for the PDF only; never on the public page"),
    ("P-4", "Certificate design settings screens are phase 2", "Placeholder wording and layout from `InMemoryTenantSettings` until the tenant approves"),
    ("P-5", "Time limit of the PDF address", "5 minutes, in `CertificateConfig`"),
    ("P-6", "Hazard pass is not a condition of the certificate in the MVP", "Issue on the quiz pass and the three stages only (as in LLD-EPIC-CUS-06)"),
    ("P-7", "Language of the public page without a session", "Language from the address, else the tenant default"),
    ("P-8", "Who implements `FileAddressPort`", "The files epic (EPIC-CNT-01), see LLD-EPIC-CUS-06 section 3.6"),
    ("P-9", "A revoked certificate", "Answers Not found on the public page; status table allows ISSUED to REVOKED only"),
    ("P-10", "Address of the pages and place of the texts", "`ROUTES` in `addressMap.ts` and `frontend/resources/<language>/certificate.ts`; the owner of the shell confirms"),
]
