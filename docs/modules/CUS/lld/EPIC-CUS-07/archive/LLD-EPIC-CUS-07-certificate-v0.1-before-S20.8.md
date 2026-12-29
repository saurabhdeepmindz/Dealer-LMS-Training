# LLD · EPIC-CUS-07 Safety Ready certificate, sharing and public check page

**Version 0.1** · 27 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CUS-07**. It designs the Safety Ready certificate: the issue (once, with a serial number and a signed code), the customer's view and the not-yet-earned state, the signed time-limited address of the PDF, the share text and picture, the public check page, the background job that makes the PDF and share image, and the later-phase message through the tenant's channel. It **owns** API-CRT-01 to 03 and API-PUB-01 and **implements** `CertificateIssuerPort` of EPIC-CUS-06 (the submit step calls it inside its transaction).

| Item | Value |
|---|---|
| Stories | 12 (US-CUS07-001 to 012): 5 Backend, 5 Frontend, 2 Integration; story 012 is later phase |
| Epic criteria | {blue}32 distinct security criteria (AC-SEC-CUS-...) in section 7a; all A01 to A10 present (2 N/A with reasons){/blue} |
| Contracts | Owns API-CRT-01 (my certificate), API-CRT-02 (PDF address), API-CRT-03 (share), API-PUB-01 (public check, no sign-in). Uses the certificate issue call from US-CUS06-005 and the file address port of LLD-EPIC-CUS-06 |
| Screens | CUS-16 (certificate on the phone), CUS-17 (full view and download), CUS-18 (share), CUS-19 (not yet earned), CUS-24 (public check page); 14 screen states in the stories |
| Sources read | The epic and its stories; the HF pages CUS-16 to CUS-19 and CUS-24; the project structure v0.6 (module M005); the scaffold; HLD v3 (W8); the customer and public contract files; LLD-EPIC-PLT-01 (reuse register); LLD-EPIC-CUS-06 |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, and `docs/` at the repository root. Admin screens are phase 2; back-end slices are phase 1. The platform security classes are those of the reuse register of LLD-EPIC-PLT-01; this LLD names them and does not redesign them.

## 2. Approach in plain words

- **Issue once, inside the submit.** `CertificateIssueService.issueIfEligible` runs inside the quiz submit transaction of EPIC-CUS-06. A lock on the customer and a unique index allow one certificate per customer. If any step fails, the quiz result and the certificate are both not saved (AC-SEC-CUS-07-X-03).
- **Signed once, never changed.** The serial number and the signed code are made at issue with `DocumentSigner` (LLD-EPIC-PLT-01; the key is read only from the key service) and are never rewritten, even if the tenant later changes the name, wording, logo or design. The design is applied when the PDF is made, from a stored reference.
- **The public check says as little as possible.** One route is public (`GET /api/public/v1/certificates/{serial}`); it returns first name and last initial, date, issuer and programme, or one fixed Not found answer for every other case, and fails closed.
- **Slow work is a job.** The PDF and share image are made by `CertificateRenderProcessor` from an outbox message written at issue (B16); the certificate is valid whether or not the files exist yet.
- **One owner per class.** The submit call and the stage and quiz readers come from EPIC-CUS-06; the file address port is defined in LLD-EPIC-CUS-06 (section 3.6) and used here; the register of certificates for the tenant administrator (list, revoke) belongs to EPIC-TEN-03 and calls the store port that this epic implements.
- **Reuse first.** Security controls come from the platform register of LLD-EPIC-PLT-01 (guards, pipe, idempotency, transaction helper, audit, error body, headers, outside-call client, signer). Only what is specific to this epic is written here.
- **Thin controllers, small classes.** A controller has a route, a guard, a DTO and one service call (B4); a class stays within 250 lines and a method within 30.
- **One owner per class.** A class that another epic owns is cited with its LLD, and a stand-in port is kept as a test double (section 3.4, section 8). Nothing blocks.
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate. The tenant is written "the tenant"; stage names are Awareness, Education and Assessment.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/certificates | `src/index.ts` and `src/module.ts` only; domain layer; the PLT-01 epic adds `DocumentSigner` here | Keep, extend | Home of the certificate classes (structure module M005: models, services, ports) |
| backend/apps/customer-api | `main.ts`, `module.ts` (empty), folders with `.gitkeep` | Keep, extend | `controllers/certificate/` and `controllers/public/` (B15), DTOs, transformers; the public route is added to the written list `config/public-routes.ts` of LLD-EPIC-PLT-01 |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | `processors/certificate-render.processor.ts`, `processors/certificate-message.processor.ts`, `messages/` |
| backend/config/ | `.gitkeep` only | Extend | New `certificate.ts` (serial format, address lifetime, check and share limits, alert threshold; B12) |
| backend/migrations/, tests/rbac, tests/tenancy | `.gitkeep` only | Extend | Three migrations; entries for the direct-call matrix and tenancy probe of LLD-EPIC-PLT-01 |
| frontend/src/features/certificates | Folders `components hooks schemas services types` with `.gitkeep`, `index.ts` (empty export) | Keep, extend | Five screens; the public check page also lives here (structure module M005, `CheckPage` is public) |
| frontend/src/app | `layout.tsx`, `page.tsx`; no route groups yet | Extend | Routes under `(customer)/certificate` and `(public)/check` (F16, F18) |
| frontend/src/proxy.ts | Two-line stub | Keep, extended by LLD-EPIC-PLT-01 | Gives the public page its security header set; nothing added here |
| frontend/src/constants/addressMap.ts, resources, components/shared | `ROUTES` exists; folders empty | Extend | Five addresses; texts in `resources/<language>/certificate.ts` (F20) |

### 3.2 Platform and domain

Everything here is **domain** code (`libs/certificates`) and the customer shell. No platform class is added: signing (`DocumentSigner`, `HmacSigner`), checksum, file store, audit, headers and the public route list are those of LLD-EPIC-PLT-01. The one new port used (`FileAddressPort`) is defined in LLD-EPIC-CUS-06 (section 3.6).

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name, folder or owner, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| CertificateService and CertificateSigner (libs/certificates) | CertificateIssueService (issue), CertificateViewService (read), `DocumentSigner` of LLD-EPIC-PLT-01 (signing) | Structure module M005 names `certificate-issue.service.ts`; the signer already exists in the platform register (criterion AC-SEC-PLT-51), so it is reused, not rewritten |
| CertificateController and file services (apps/file-services) | CertificateController (customer-api); the address comes from `FileAddressPort` | The PDF address is made in the certificate library through the port; `file-services` serves the bytes behind `DownloadPermissionGuard` |
| PublicCertificateController; CertificateSigner | PublicCertificateController; `DocumentSigner.verify` | Same reason |
| CertificateRenderJob (apps/background-worker) | CertificateRenderProcessor | A runner of jobs is a `.processor.ts` in `processors/` (B9, B11) |
| CertificateMessageJob (name suggested) | CertificateMessageProcessor | Same reason |
| CertificateScreen, CertificateFullView, ShareCertificate, CertificateNotEarned, PublicCheckPage (frontend) | CertificatePage, CertificateFullPage, SharePage, CertificateNotEarnedPage, CheckPage | A whole screen is `<Thing>Page` (F3); `CheckPage` is the name in the project structure |
| CertificateIssueFailedException, StatusTransitionException | CertificateIssueFailedException; IllegalTransitionException of LLD-EPIC-PLT-01 | The platform already has the illegal-step exception |
| CheckFailedException, RateLimitedException | Same names of LLD-EPIC-PLT-01 | Platform classes; nothing new |
| SessionInvalidException | SessionGuard refusal of LLD-EPIC-PLT-01 | Platform class |

### 3.4 Classes cited from other epics

A class owned by another epic is not designed here. Every owner LLD in this table is written; a stand-in port is a test double only.

| Class | Owner LLD | Status | How this epic uses it | Stand-in until it exists |
|---|---|---|---|---|
| CertificateIssuerPort (ST-CUS06-005-BE-10), AttemptSummaryService, StageCompletionReaderPort (ST-CUS06-005-BE-08), AssessmentPortStandIns | LLD-EPIC-CUS-06 | Written | Implemented and called (slices 1, 2) | Stand-ins of LLD-EPIC-CUS-06 |
| FileAddressPort | LLD-EPIC-CUS-06 (section 3.6), implemented by `SignedFileAddressAdapter` of LLD-EPIC-CNT-01 (ST-CNT01-005-BE-11) | Written | Slice 3: address of the PDF valid 5 minutes | `AssessmentPortStandIns.fileAddress` |
| TenantSettingsReader (certificate name, wording, logo, design) | LLD-EPIC-TEN-01 (written; design settings screens are phase 2, TBD-CUS07-04) | Written | Slice 2: `CertificateDesignReader.read` | `InMemoryTenantSettings` with placeholder wording |
| TenantResolverPort (tenant of a public route) | LLD-EPIC-PLT-02 (written; point P-9 of LLD-EPIC-PLT-01) | Written | Slice 5: the public check needs the tenant before sign-in | Test sets the tenant directly |
| ConsentReaderPort | LLD-EPIC-CUS-01 (written; `ConsentService.isGiven`, ST-CUS01-002-BE-06) | Written | Slice 12 | Stand-in that answers no consent |
| TextMessagePort (isConfigured, send; the story hint says MessageConnectorPort) | LLD-EPIC-CUS-01 (ST-CUS01-011-BE-02), implemented by `ConnectorTextMessage` of LLD-EPIC-INT-02 (ST-INT02-006-BE-08) | Written | Slice 12 through `OutsideCallClient` | Stand-in that raises ConnectorNotConfiguredException (ST-CUS01-011-BE-05) |
| CertificateRegisterService (list and revoke for the tenant administrator) | LLD-EPIC-TEN-03 (written; US-TEN03-003, 004) | Written | Reads and revokes through `CertificateStorePort` (findPage, findOne, countByStatus, markRevoked), which `CertificateStoreAdapter` of this epic implements over `CertificateRepository`; its migration `AddCertificateRevokeColumnsMigration` runs after the certificate table of slice 1 | None needed |
| Customer frame `CustomerShell` (ST-CUS01-007-FE-15), `LanguageSwitch` (FE-17), `lib/api-client.ts` (FE-12), `useText` (FE-11), `TenantProvider` (FE-14): LLD-EPIC-CUS-01 slice 7; assistant card `AssistantCard` (ST-CUS04-009-FE-02) and Ask button `AskButton` (ST-CUS04-008-FE-01): LLD-EPIC-CUS-04 | Written | The five screens (section 6.0) | Plain stand-ins in screen tests |
| DocumentSigner and the other platform classes | LLD-EPIC-PLT-01 | Written | Section 3.5 | None needed |

### 3.5 Platform security classes used (from LLD-EPIC-PLT-01)

| Platform class | How this epic uses it |
|---|---|
| RouteGuard | Global; `@RequirePermission('certificate.view')` on the three customer routes |
| RequirePermission | On every method of `CertificateController` |
| SessionGuard | Refuses a customer route without a valid session and writes the refusal |
| PublicRouteList | Only the public check is on the written list |
| BaseModel | Models extend it; reads go through `forTenant`; the customer filter is added by the repository |
| TenantContext | `requireTenant` gives the tenant to the repositories |
| TenantPolicyBuilder | Called in each migration |
| StrictValidationPipe | Checks the id and serial forms |
| IdempotencyInterceptor | On the share route |
| RateLimitGuard | Rules: 30 share calls a minute for a customer, 30 checks a minute for an address |
| StatusTransitionPolicy | `assertAllowed(CertificateTransitions.table, from, to)` |
| TransactionHelper | The issue joins the transaction of the quiz submit |
| OutboxWriter | Writes the render message in the issue transaction |
| OutboxDispatcher | Hands the message to the render processor |
| AuditWriter | Issue, download and share entries, with no mobile number |
| ResponseMapper | Every transformer calls `map(entity, shape)` |
| NoStoreInterceptor | On the certificate routes |
| SecurityHeadersInterceptor | On the public check route |
| StandardErrorFilter | Standard failure body; the check never says Genuine on a failure |
| FailClosedRunner | Wraps the check so an internal error refuses |
| DocumentSigner | `sign` at issue, `verify` on the public check; key read only from the key service |
| KeyServicePort | Used by `DocumentSigner`; never read from code |
| ChecksumGuard | `compute` after rendering, `verify` before an address is made |
| FileStore | Stores the rendered PDF and image (type and size checked) |
| PlainDataReader | Reads the render message body |
| SecurityEventEmitter | The alert line when the check limit is passed often |
| CheckFailedException | Refusal on an internal failure of the check |
| OutputEncoder | Front-end: every name, wording and serial shown as text |
| OutsideCallClient | Later phase: the message through the tenant's channel |
| TenancyProbe | Entries for certificate, file and serial reads |
| RbacMatrix | Entries for the three customer routes |

### 3.6 Platform class missing (requests to the owner)

| Request | Why | Suggested place |
|---|---|---|
| A confirmation that `FileAddressPort` (LLD-EPIC-CUS-06, section 3.6) goes into `libs/infrastructure` and who implements it | This epic needs the address valid for 5 minutes and bound to one customer (AC-SEC-CUS-17-02); the PLT-01 register has no class for it | Written: `SignedFileAddressAdapter` of LLD-EPIC-CNT-01 (ST-CNT01-005-BE-11) on top of `HmacSigner`; the stand-in remains a test double |
| `TenantResolverPort` (already point P-9 of LLD-EPIC-PLT-01) | The public check has no session, so the tenant must come from the address of the page or QR link, never from a field | Platform foundation epic (EPIC-PLT-02) |

### 3.7 Classes of this epic that other epics use (register)

Names, folders and methods are stable. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| CertificateRepository | `backend/libs/certificates/src/repositories/certificate/` | lockForCustomer, insert, findOwned, findCurrent, findBySerial, findForRender, listForTenant, markRevoked | The tenant results epic (TEN-03) lists and revokes through listForTenant and markRevoked; nothing else writes the status. | ST-CUS07-001-BE-06 |
| CertificateStoreAdapter | `backend/libs/certificates/src/adapters/` | findPage, findOne, countByStatus, markRevoked | Implements CertificateStorePort of EPIC-TEN-03 over CertificateRepository; the register and revoke classes of that epic call the port. | ST-CUS07-001-BE-07 |
| CertificateStatus | `backend/libs/certificates/src/enums/` | (enum) | Used by the register of the tenant results epic. | ST-CUS07-001-BE-10 |
| CertificateIssueService | `backend/libs/certificates/src/services/` | issueIfEligible, currentFor | Implements CertificateIssuerPort of the assessment library; called inside the quiz submit transaction. | ST-CUS07-001-BE-13 |
| CertificateViewService | `backend/libs/certificates/src/services/` | current | None. | ST-CUS07-002-BE-03 |
| CheckLinkService | `backend/libs/certificates/src/services/` | build | Share and PDF use the same link. | ST-CUS07-002-BE-06 |
| CertificateDownloadService | `backend/libs/certificates/src/services/` | addressFor | None. | ST-CUS07-003-BE-04 |
| ShareService | `backend/libs/certificates/src/services/` | build | None. | ST-CUS07-004-BE-03 |
| CertificateCheckService | `backend/libs/certificates/src/services/` | check | None. | ST-CUS07-005-BE-05 |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Server data on screens | `@tanstack/react-query` 5 | Every read and save of server data |
| Forms | `react-hook-form`, `zod` | Form state and its schema |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `certificate`, `certificate_file`, `certificate_serial_counter`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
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
```

An arrow means "may import". `libs/certificates` is above `libs/assessment` in the domain order (B3), so it may import the assessment classes it reads; the assessment library never imports certificates, it calls `CertificateIssuerPort`, which `CertificateIssueService` implements and the app module wires.

### 4.2 Certificate and file life

```mermaid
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
```

### 4.3 Front-end folders

Only `frontend/src/features/certificates/` and its route files are touched: `components/` (`CertificatePage`, `CertificateCard`, `QrCode`, `CertificateFullPage`, `PdfDownloadButton`, `SharePage`, `ShareFallbackNotice`, `CertificateNotEarnedPage`, `CertificateSteps`, `CheckPage`, `SerialInput`, `CheckResultCard`), `hooks/` (`useCertificate`, `usePdfAddress`, `useShare`, `useCertificateCheck`, `certificate.keys.ts`), `services/` (`certificate.service.ts`, `check.service.ts`), `schemas/serialSchema.ts`, `types/certificate.types.ts`. Routes: `src/app/(customer)/certificate/page.tsx`, `certificate/full/page.tsx`, `certificate/share/page.tsx` and `src/app/(public)/check/page.tsx`. Texts in `resources/en/certificate.ts` and `resources/hi/certificate.ts`.

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01).{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| certificate | libs/certificates | id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language | Unique on tenant and customer (one per customer); unique on tenant and serial; serial and signed code never updated | 07-X-01, 07-X-02, 24-03 |
| certificate_file | libs/certificates | id, tenant_id, certificate_id, kind (pdf, share_image), file_ref, checksum, state (pending, ready, failed), attempts | Unique on certificate and kind, so a second render makes no second file | 17-03, 17-04 |
| certificate_serial_counter | libs/certificates | tenant_id, year, last_value | One row per tenant and year; read with a row lock when a serial is made | 07-X-01 |
| idempotency_record, audit_entry, outbox_entry | libs/core, libs/audit, libs/database (LLD-EPIC-PLT-01) | as in the platform LLD | Reused | 18-03, 07-X-04 |

{/blue}

Read and write per story (tables of other epics are read only, through a port):

| Story | Reads | Writes |
|---|---|---|
| 001 | certificate (locked), certificate_serial_counter, quiz status and stage completion (ports) | certificate, certificate_file (pending), certificate_serial_counter, outbox_entry, audit_entry |
| 002 | certificate, certificate design settings (port), customer name and language, stage and quiz status (ports) | none |
| 003 | certificate, certificate_file | audit_entry |
| 004 | certificate, certificate_file | idempotency_record, audit_entry |
| 005 | certificate | audit_entry (check log without personal data) |
| 006 to 010 | none (the screens use the contracts) | none |
| 011 | certificate, tenant design settings | certificate_file, stored file (through the file store) |
| 012 | consent (port) | outbox_entry |

## 5a. Schema corrections from the HLD data dictionary check (29 Dec 2026)

The migrations stay the authority. Existing migrations are not edited: a built table is changed by a new migration. Where this section and section 5 differ, this section applies. To be planned in a sprint; not built yet.

| Table | Change | Files | Sub-task |
|---|---|---|---|
| `certificate` | unique `(tenant_id, signed_code)` | `backend/migrations/YYYYMMDDHHmm_add_certificate_code_index.ts` | ST-CUS07-001-BE-18 |

## 6. Slices

12 slices, 80 files (sub-tasks), 75 classes. A slice is one story, with its classes; front-end slices are per screen group and list the high-fidelity (HF) screens and states. Sub-task kinds: **BE** back-end code (49), **FE** front-end code (31), **IN** infrastructure, rule and document items (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository folder (`contract.ts`, `database.ts`, `index.ts`) has one ID. A file that several stories touch has one ID per story, the first `new`, the others `extend`. Each class is planned within 250 lines and each method within 30 lines.

### 6.0 Front-end foundation used by every screen slice

Every screen slice uses pieces of other epics that are only cited: the customer frame (`CustomerShell`, `CustomerHeader`, `LanguageSwitch`: tenant logo, programme name, EN / हिं switch, menu; LLD-EPIC-CUS-01 slice 7, ST-CUS01-007-FE-15 to 17), the assistant line and Ask Mitra button (`AssistantCard`, `AskButton`; LLD-EPIC-CUS-04), `lib/api-client.ts`, `useText()`, `TenantProvider` (LLD-EPIC-CUS-01, ST-CUS01-007-FE-12, -11, -14), and `OutputEncoder` (LLD-EPIC-PLT-01). The public check page uses the public shell: the same header with no menu and no assistant. The certificate card (`CertificateCard`) is drawn once and used by CUS-16, 17 and 18. The marks K-D7, K-D22 to K-D24 on the HF pages are review tags and are not drawn.

### Slice 1: Issue the certificate once, with a serial number and a signed code (US-CUS07-001)

Story: Platform issues the Safety Ready certificate once, with a serial number and a signed code. Type: BE. Size: High. Screens: CUS-16. Criteria served: 07-X-01, 07-X-02, 07-X-03, 07-X-04, 07-X-05, 07-X-06, 16-01, 17-03, 17-04, 24-06 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-001-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_certificate.ts` | CreateCertificateMigration: up, down | 07-X-01 | none | new |
| ST-CUS07-001-BE-02 | `backend/migrations/YYYYMMDDHHmm_create_certificate_file.ts` | CreateCertificateFileMigration: up, down | 17-04 | none | new |
| ST-CUS07-001-BE-03 | `backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts` | CreateSerialCounterMigration: up, down | 07-X-01 | none | new |
| ST-CUS07-001-BE-04 | `backend/libs/certificates/src/models/certificate.model.ts` | CertificateModel: (model, extends BaseModel) | 07-X-06 | none | new |
| ST-CUS07-001-BE-05 | `backend/libs/certificates/src/models/certificate-file.model.ts` | CertificateFileModel: (model, extends BaseModel) | - | none | new |
| ST-CUS07-001-BE-06 | `backend/libs/certificates/src/repositories/certificate/contract.ts` | CertificateRepository: lockForCustomer, insert, findOwned, findCurrent, findBySerial, findForRender, listForTenant, markRevoked | 07-X-01, 16-01, 07-X-06 | none | new |
| ST-CUS07-001-BE-07 | `backend/libs/certificates/src/adapters/certificate-store.adapter.ts` | CertificateStoreAdapter: findPage, findOne, countByStatus, markRevoked | - | none | new |
| ST-CUS07-001-BE-08 | `backend/libs/certificates/src/repositories/certificate-file/contract.ts` | CertificateFileRepository: find, insertPending, markReady, markFailed | 17-03 | none | new |
| ST-CUS07-001-BE-09 | `backend/libs/certificates/src/repositories/certificate-serial-counter/contract.ts` | SerialCounterRepository: next | 07-X-01 | none | new |
| ST-CUS07-001-BE-10 | `backend/libs/certificates/src/enums/certificate-status.enum.ts` | CertificateStatus: (enum) | - | none | new |
| ST-CUS07-001-BE-11 | `backend/libs/certificates/src/policies/certificate-transitions.policy.ts` | CertificateTransitions: table | 07-X-02 | none | new |
| ST-CUS07-001-BE-12 | `backend/libs/certificates/src/services/serial-number.service.ts` | SerialNumberService: next, isWellFormed | 07-X-01, 24-06 | none | new |
| ST-CUS07-001-BE-13 | `backend/libs/certificates/src/services/certificate-issue.service.ts` | CertificateIssueService: issueIfEligible, currentFor | 07-X-01, 07-X-03, 07-X-04, 07-X-05 | none | new |
| ST-CUS07-001-BE-14 | `backend/libs/certificates/src/errors/certificate-issue-failed.exception.ts` | CertificateIssueFailedException: toBody | 07-X-03 | none | new |
| ST-CUS07-001-BE-15 | `backend/config/certificate.ts` | CertificateConfig: defaults | - | none | new |
| ST-CUS07-001-BE-16 | `backend/libs/certificates/src/module.ts` | CertificatesModule: providers | - | none | extend |
| ST-CUS07-001-BE-17 | `backend/libs/certificates/src/index.ts` | CertificatesIndex: exports | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| CertificateIssueService.issueIfEligible | 1 Join the caller's transaction (TransactionHelper.run of the quiz submit; no new one). 2 CertificateRepository.lockForCustomer: advisory lock on the customer, and the unique index on tenant and customer is the second lock (**control**: two passes at the same moment give one certificate). 3 When a certificate exists return it unchanged. 4 Check AttemptSummaryService.summarise says PASSED and StageCompletionReaderPort.openStages is empty; otherwise return no certificate. 5 StatusTransitionPolicy.assertAllowed(CertificateTransitions.table, none, ISSUED) (**control**). 6 SerialNumberService.next; DocumentSigner.sign(tenant, serial, issued date) with the key from KeyServicePort (**control**: key only from the key service, never in code, images or logs). 7 CertificateRepository.insert and CertificateFileRepository.insertPending for the pdf and the share image. 8 OutboxWriter.add('certificate.render', certificateId). 9 AuditWriter.record: who, what, when, result, no mobile number (**control**). 10 Any failure throws CertificateIssueFailedException; the caller's transaction rolls back the quiz result too (**control**). | TransactionHelper.run, CertificateRepository.lockForCustomer, AttemptSummaryService.summarise, StageCompletionReaderPort.openStages, StatusTransitionPolicy.assertAllowed, SerialNumberService.next, DocumentSigner.sign, OutboxWriter.add, AuditWriter.record |
| SerialNumberService.next | Lock the counter row of the tenant and year (SerialCounterRepository.next), add one, return the serial in the configured format (the sample on the HF pages is SR-2027-000123; {blue}the format is not agreed, kept in CertificateConfig{/blue}). isWellFormed checks the shape with a fixed pattern, nothing else. | SerialCounterRepository.next, CertificateConfig.defaults |
| CertificateIssueService.currentFor | CertificateRepository.findCurrent for the session's customer (used by the quiz result to show certificate id and serial). | CertificateRepository.findCurrent |

### Slice 2: My certificate, or the not-yet-earned state (API-CRT-01) (US-CUS07-002)

Story: Platform gives the customer's certificate or the not-yet-earned state. Type: BE. Size: Medium. Screens: CUS-16, CUS-19. Criteria served: 07-X-06, 16-01, 16-02, 16-03, 19-01, 19-02 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-002-BE-01 | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` | CertificateController: current | 16-02 | API-CRT-01 | new |
| ST-CUS07-002-BE-02 | `backend/apps/customer-api/src/transformer/certificate/certificate.transformer.ts` | CertificateTransformer: toView | 16-03 | none | new |
| ST-CUS07-002-BE-03 | `backend/libs/certificates/src/services/certificate-view.service.ts` | CertificateViewService: current | 19-01, 07-X-06 | none | new |
| ST-CUS07-002-BE-04 | `backend/libs/certificates/src/services/not-earned-builder.service.ts` | NotEarnedBuilder: build | 19-02 | none | new |
| ST-CUS07-002-BE-05 | `backend/libs/certificates/src/services/certificate-design-reader.service.ts` | CertificateDesignReader: read | - | none | new |
| ST-CUS07-002-BE-06 | `backend/libs/certificates/src/services/check-link.service.ts` | CheckLinkService: build | - | none | new |
| ST-CUS07-002-BE-07 | `backend/libs/certificates/src/errors/certificate-not-found.exception.ts` | CertificateNotFoundException: toBody | 16-01 | none | new |
| ST-CUS07-002-BE-08 | `backend/tests/rbac/certificate.rbac.ts` | CertificateRbacEntries: register | 16-02 | none | new |
| ST-CUS07-002-BE-09 | `backend/tests/tenancy/certificate.tenancy.ts` | CertificateTenancyEntries: register | 07-X-06, 16-01 | none | new |
| ST-CUS07-002-BE-10 | `backend/apps/customer-api/src/module.ts` | CustomerApiModule: imports | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| CertificateController.current | 1 SessionGuard refuses a call with no valid session with the standard sign-in error and a security-log entry (**control**). 2 The route carries NoStoreInterceptor (**control**). 3 CertificateViewService.current with no id: the customer is the session's. 4 CertificateTransformer.toView. | SessionGuard, NoStoreInterceptor, CertificateViewService.current, CertificateTransformer.toView |
| CertificateViewService.current | 1 CertificateRepository.findCurrent through BaseModel.forTenant and the session's customer (**control**: a certificate of another tenant or customer is never returned). 2 Found: add the tenant's wording, logo and design through CertificateDesignReader.read, the customer's name and language, and CheckLinkService.build. 3 Not found: NotEarnedBuilder.build; no certificate is created and no id the caller sends is read (**control**). | CertificateRepository.findCurrent, CertificateDesignReader.read, CheckLinkService.build, NotEarnedBuilder.build |
| NotEarnedBuilder.build | **control** Read the stored stage completion (StageCompletionReaderPort.openStages) and the stored quiz status (AttemptSummaryService.summarise); ignore any progress or result value in the request. Return the three steps and what is still open. | StageCompletionReaderPort.openStages, AttemptSummaryService.summarise |
| CertificateTransformer.toView | **control** ResponseMapper.map with the named shape (state, certificate fields, missing steps); the shape has no mobile number. `dealerName` is for the certificate and PDF only. | ResponseMapper.map |

### Slice 3: Signed, time-limited address of the PDF (API-CRT-02) (US-CUS07-003)

Story: Platform gives a signed, time-limited address of the certificate PDF. Type: BE. Size: Medium. Screens: CUS-17. Criteria served: 07-X-06, 17-01, 17-02, 17-03, 17-05 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-003-BE-01 | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` | CertificateController: pdf | 17-01 | API-CRT-02 | extend |
| ST-CUS07-003-BE-02 | `backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts` | CertificateIdParamDto: schema | - | none | new |
| ST-CUS07-003-BE-03 | `backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts` | PdfAddressTransformer: toView | - | none | new |
| ST-CUS07-003-BE-04 | `backend/libs/certificates/src/services/certificate-download.service.ts` | CertificateDownloadService: addressFor | 17-01, 17-02, 17-03, 17-05, 07-X-06 | none | new |
| ST-CUS07-003-BE-05 | `backend/libs/certificates/src/errors/certificate-file.exception.ts` | CertificateFileException: toBody | 17-03 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| CertificateController.pdf | 1 SessionGuard and the rate rule. 2 CertificateIdParamDto through StrictValidationPipe. 3 CertificateDownloadService.addressFor. 4 PdfAddressTransformer.toView: state READY with address and expiresInSeconds, or PREPARING. | SessionGuard, StrictValidationPipe, CertificateDownloadService.addressFor |
| CertificateDownloadService.addressFor | 1 CertificateRepository.findOwned (**control**: another customer's id, another tenant's id or a made-up id give the standard not-found error and no address). 2 CertificateFileRepository.find; when the state is not READY return PREPARING (no file or job is made here, **control**: a second tap makes nothing new). 3 ChecksumGuard.verify of the stored file; a changed file gives CertificateFileException (**control**). 4 FileAddressPort.addressFor(fileRef, customerId, CertificateConfig.addressSeconds = 300) so the address is valid 5 minutes and made for this customer only (**control**). 5 AuditWriter.record (who, what, when; no mobile number, **control**). 6 Return the address. | CertificateRepository.findOwned, CertificateFileRepository.find, ChecksumGuard.verify, FileAddressPort.addressFor, AuditWriter.record |

Sequence of the PDF address:

```mermaid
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
```

### Slice 4: Share text, picture and public check link (API-CRT-03) (US-CUS07-004)

Story: Platform gives the share text, picture and public check link. Type: BE. Size: Low. Screens: CUS-18. Criteria served: 18-01, 18-02, 18-03, 18-04 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-004-BE-01 | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` | CertificateController: share | 18-03, 18-04 | API-CRT-03 | extend |
| ST-CUS07-004-BE-02 | `backend/apps/customer-api/src/transformer/certificate/share.transformer.ts` | ShareTransformer: toView | - | none | new |
| ST-CUS07-004-BE-03 | `backend/libs/certificates/src/services/share.service.ts` | ShareService: build | 18-01, 18-02 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| CertificateController.share | 1 IdempotencyInterceptor (**control**: same key, same answer, nothing new) and RateLimitGuard with 30 a minute for a customer (**control**). 2 CertificateIdParamDto. 3 ShareService.build. 4 ShareTransformer.toView. | IdempotencyInterceptor, RateLimitGuard, ShareService.build |
| ShareService.build | 1 CertificateRepository.findOwned (**control**: another customer's id gives the standard not-found error). 2 Build the text from first name, last initial, serial, certificate name and CheckLinkService.build only (**control**: no mobile number, dealer, full name or session value). 3 Add the address of the share picture (CertificateFileRepository.find, FileAddressPort.addressFor) when the image is ready. 4 AuditWriter.record. No outside service is called; the phone's own share sheet sends. | CertificateRepository.findOwned, CheckLinkService.build, CertificateFileRepository.find, FileAddressPort.addressFor, AuditWriter.record |

### Slice 5: Public check page: genuine or not found (API-PUB-01) (US-CUS07-005)

Story: Anyone can check a certificate on a public page and learn only the minimum. Type: BE. Size: High. Screens: CUS-24. Criteria served: 24-01, 24-02, 24-03, 24-04, 24-05, 24-06, 24-07, 24-08, 24-09, 24-10 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-005-BE-01 | `backend/apps/customer-api/src/controllers/public/public-certificate.controller.ts` | PublicCertificateController: check | 24-05, 24-08, 24-10 | API-PUB-01 | new |
| ST-CUS07-005-BE-02 | `backend/config/public-routes.ts` | PublicRoutes: list | 24-01 | none | extend |
| ST-CUS07-005-BE-03 | `backend/apps/customer-api/src/dtos/public/serial-param.dto.ts` | SerialParamDto: schema | 24-06 | none | new |
| ST-CUS07-005-BE-04 | `backend/apps/customer-api/src/transformer/public/public-certificate.transformer.ts` | PublicCertificateTransformer: toView | 24-02 | none | new |
| ST-CUS07-005-BE-05 | `backend/libs/certificates/src/services/certificate-check.service.ts` | CertificateCheckService: check | 24-03, 24-07 | none | new |
| ST-CUS07-005-BE-06 | `backend/libs/certificates/src/services/check-answer.builder.ts` | CheckAnswerBuilder: genuine, notFound | 24-04, 24-08 | none | new |
| ST-CUS07-005-BE-07 | `backend/libs/certificates/src/policies/check-alert.policy.ts` | CheckAlertPolicy: note | 24-09 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| PublicCertificateController.check | 1 The route is on the written public list (PublicRoutes.list; **control**: every other certificate route stays guarded). 2 SecurityHeadersInterceptor adds the header set with the frame ban (**control**). 3 RateLimitGuard 30 a minute for an address (**control**), keyed by the address. 4 SerialParamDto: the serial is upper case and in the fixed form, or the call is refused as plain Not found (**control**: hostile or long text never reaches a query). 5 CertificateCheckService.check inside FailClosedRunner.run. 6 PublicCertificateTransformer.toView. | PublicRouteList.isPublic, SecurityHeadersInterceptor.intercept, RateLimitGuard.canActivate, StrictValidationPipe.transform, FailClosedRunner.run, CertificateCheckService.check |
| CertificateCheckService.check | 1 Tenant of the page from TenantResolverPort. 2 SerialNumberService.isWellFormed; odd form gives the not-found answer. 3 CertificateRepository.findBySerial (parameterised, tenant filter). 4 When a signed code is carried, DocumentSigner.verify; a changed code gives the same not-found answer (**control**). 5 Found, valid and ISSUED: CheckAnswerBuilder.genuine(first name, last initial, date, issuer, programme). 6 Every other case: CheckAnswerBuilder.notFound, one fixed body, so unknown and changed cannot be told apart (**control**). 7 An internal error (database, signature service) is never Genuine: FailClosedRunner turns it into the standard failure body (**control**). 8 CheckAlertPolicy.note counts failed or limited checks and emits an alert past the threshold; the log line holds no personal data (**control**). | TenantResolverPort.fromRequest, SerialNumberService.isWellFormed, CertificateRepository.findBySerial, DocumentSigner.verify, CheckAnswerBuilder.genuine, CheckAnswerBuilder.notFound, CheckAlertPolicy.note |
| CheckAlertPolicy.note | CachePort.incrementWithExpiry on the address and the minute; past the threshold in CertificateConfig call SecurityEventEmitter.emit('certificate.check.abuse') without the serial or the address in clear text beyond what the log rule allows. | CachePort.incrementWithExpiry, SecurityEventEmitter.emit |

Sequence of the public check:

```mermaid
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
```

### Slice 6: Certificate on the phone (CUS-16) (US-CUS07-006)

Story: Customer sees the Safety Ready certificate on the phone. Type: FE. Size: Medium. Screens: CUS-16. Criteria served: 16-04 (AC-SEC-CUS-nn).

HF screens and states: CUS-16 main view; Hindi text; Long name (3 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Header, `Congratulations!` and the assistant line `You did it, <first name>!` | CustomerShell, AssistantCard (cited), CertificatePage | name from the session profile |
| Certificate card: logo, `Certificate`, `Safety Ready`, wording, name, date, serial, issuer, QR | CertificateCard, QrCode | all values from API-CRT-01 and the tenant's design; long names wrap; {blue}wording and layout are placeholders until the tenant approves the design (TBD-CUS07-04){/blue} |
| Three buttons (View full certificate, Share, Back to home) and Ask Mitra | CertificatePage, AskButton (cited) | {blue}dealer name and serial format not agreed (TBD-CUS07-01, 03){/blue} |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-006-FE-01 | `frontend/src/app/(customer)/certificate/page.tsx` | CertificateRoute: render | - | none | new |
| ST-CUS07-006-FE-02 | `frontend/src/features/certificates/components/CertificatePage/CertificatePage.tsx` | CertificatePage: render | 16-04 | none | new |
| ST-CUS07-006-FE-03 | `frontend/src/features/certificates/components/CertificateCard/CertificateCard.tsx` | CertificateCard: render | 16-04 | none | new |
| ST-CUS07-006-FE-04 | `frontend/src/features/certificates/components/QrCode/QrCode.tsx` | QrCode: render | - | none | new |
| ST-CUS07-006-FE-05 | `frontend/src/features/certificates/hooks/useCertificate.ts` | useCertificate: query | - | none | new |
| ST-CUS07-006-FE-06 | `frontend/src/features/certificates/hooks/certificate.keys.ts` | certificateKeys: all, current | - | none | new |
| ST-CUS07-006-FE-07 | `frontend/src/features/certificates/services/certificate.service.ts` | certificateService: getCurrent | - | none | new |
| ST-CUS07-006-FE-08 | `frontend/src/features/certificates/types/certificate.types.ts` | CertificateTypes: (types) | - | none | new |
| ST-CUS07-006-FE-09 | `frontend/resources/en/certificate.ts` | CertificateTextEn: (texts) | - | none | new |
| ST-CUS07-006-FE-10 | `frontend/resources/hi/certificate.ts` | CertificateTextHi: (texts) | - | none | new |
| ST-CUS07-006-FE-11 | `frontend/src/constants/addressMap.ts` | AddressMap: routes | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| CertificateCard.render | **control** Every name, wording line and serial is drawn through OutputEncoder.render as text; markup in a name never runs. | OutputEncoder.render |

### Slice 7: Full certificate and PDF download (CUS-17) (US-CUS07-007)

Story: Customer views the full certificate and downloads the PDF. Type: FE. Size: Medium. Screens: CUS-17. Criteria served: 17-04 (AC-SEC-CUS-nn).

HF screens and states: CUS-17 main view; Preparing the PDF; Download failed (3 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Title and large certificate card | CertificateFullPage, CertificateCard (shared) | - |
| Two notes (check by serial and QR; landscape A4 page) | CertificateFullPage | text from useText() |
| Download PDF with three states (ready, preparing, failed) | PdfDownloadButton | disabled while the call runs; polls while PREPARING; failed shows Try again {blue}(HF offers sharing the link, the epic Try again: to confirm){/blue} |
| Share and Ask Mitra | CertificateFullPage, AskButton (cited) | - |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-007-FE-01 | `frontend/src/app/(customer)/certificate/full/page.tsx` | CertificateFullRoute: render | - | none | new |
| ST-CUS07-007-FE-02 | `frontend/src/features/certificates/components/CertificateFullPage/CertificateFullPage.tsx` | CertificateFullPage: render | - | none | new |
| ST-CUS07-007-FE-03 | `frontend/src/features/certificates/components/PdfDownloadButton/PdfDownloadButton.tsx` | PdfDownloadButton: render | 17-04 | none | new |
| ST-CUS07-007-FE-04 | `frontend/src/features/certificates/hooks/usePdfAddress.ts` | usePdfAddress: query | 17-04 | none | new |
| ST-CUS07-007-FE-05 | `frontend/src/features/certificates/services/certificate.service.ts` | certificateService: getPdfAddress | - | none | extend |

### Slice 8: Share through the phone's share options (CUS-18) (US-CUS07-008)

Story: Customer shares the certificate through the phone's share options. Type: FE. Size: Medium. Screens: CUS-18. Criteria served: 18-03 (AC-SEC-CUS-nn).

HF screens and states: CUS-18 main view; No app to share with; Sharing cancelled (3 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Title and preview card | SharePage, CertificateCard (shared) | - |
| Share sheet (WhatsApp, Messages, Email, Save image, Copy link, More) | SharePage uses the browser share function (`navigator.share`) | the HF sheet is a stand-in for the phone's own sheet and is not built; the WhatsApp channel of the tenant is later phase (slice 12) |
| Note and `Open the check page` | SharePage | link from API-CRT-03 |
| No app to share with / Sharing cancelled | ShareFallbackNotice | {blue}HF says copy the link, the epic says offer the PDF download (FR-031.3): both offered, to confirm (TBD-CUS07-08){/blue} |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-008-FE-01 | `frontend/src/app/(customer)/certificate/share/page.tsx` | ShareRoute: render | - | none | new |
| ST-CUS07-008-FE-02 | `frontend/src/features/certificates/components/SharePage/SharePage.tsx` | SharePage: render | - | none | new |
| ST-CUS07-008-FE-03 | `frontend/src/features/certificates/components/ShareFallbackNotice/ShareFallbackNotice.tsx` | ShareFallbackNotice: render | - | none | new |
| ST-CUS07-008-FE-04 | `frontend/src/features/certificates/hooks/useShare.ts` | useShare: mutate | 18-03 | none | new |
| ST-CUS07-008-FE-05 | `frontend/src/features/certificates/services/certificate.service.ts` | certificateService: share | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| useShare.mutate | One Idempotency-Key per tap (**control**), disable the button while the call runs; call certificateService.share; hand the text, picture and link to `navigator.share`; when it is not available show ShareFallbackNotice. | certificateService.share |

### Slice 9: What is left to do before the certificate (CUS-19) (US-CUS07-009)

Story: Customer sees what is left to do before the certificate. Type: FE. Size: Medium. Screens: CUS-19. Criteria served: none (AC-SEC-CUS-nn).

HF screens and states: CUS-19 main view (1 state).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Title `Your certificate is waiting`, assistant line, lock badge | CertificateNotEarnedPage, AssistantCard (cited) | state NOT_EARNED of API-CRT-01 picks this page in `CertificateRoute` |
| Three steps: Awareness and Education together, the quiz, the certificate | CertificateSteps | real progress only; the note `Sample progress` is a review aid and is not built |
| Buttons: Continue learning, Go to the quiz, Back to home | CertificateNotEarnedPage | {blue}HF has two main buttons, the epic names only Go to the quiz (TBD-CUS07-10, 11){/blue} |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-009-FE-01 | `frontend/src/app/(customer)/certificate/page.tsx` | CertificateRoute: render | - | none | extend |
| ST-CUS07-009-FE-02 | `frontend/src/features/certificates/components/CertificateNotEarnedPage/CertificateNotEarnedPage.tsx` | CertificateNotEarnedPage: render | - | none | new |
| ST-CUS07-009-FE-03 | `frontend/src/features/certificates/components/CertificateSteps/CertificateSteps.tsx` | CertificateSteps: render | - | none | new |

### Slice 10: Public certificate check page (CUS-24) (US-CUS07-010)

Story: Anyone checks a certificate on the public page. Type: FE. Size: Medium. Screens: CUS-24. Criteria served: 24-06, 24-07, 24-10 (AC-SEC-CUS-nn).

HF screens and states: CUS-24 main view; Genuine; Not found; Hindi text (4 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Header (logo, programme name, EN / हिं), no menu, no assistant | public shell header (CustomerShell public variant, cited) | {blue}no session, so the language comes from the page address or the tenant default (TBD-CUS07-12){/blue} |
| Title, serial field with hint, Check button | CheckPage, SerialInput | serialSchema trims, upper-cases and refuses other forms before any call |
| Genuine card: issued by, name as first name and last initial, date, serial, certificate | CheckResultCard | shows only what API-PUB-01 returns |
| Not found card and the failure card | CheckResultCard | a failure or limit never shows Genuine (AC-SEC-CUS-24-07) |
| Public-page note | CheckPage | review aid, not built |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-010-FE-01 | `frontend/src/app/(public)/check/page.tsx` | CheckRoute: render | - | none | new |
| ST-CUS07-010-FE-02 | `frontend/src/features/certificates/components/CheckPage/CheckPage.tsx` | CheckPage: render | 24-06, 24-07, 24-10 | none | new |
| ST-CUS07-010-FE-03 | `frontend/src/features/certificates/components/SerialInput/SerialInput.tsx` | SerialInput: render | 24-06 | none | new |
| ST-CUS07-010-FE-04 | `frontend/src/features/certificates/components/CheckResultCard/CheckResultCard.tsx` | CheckResultCard: render | 24-07 | none | new |
| ST-CUS07-010-FE-05 | `frontend/src/features/certificates/hooks/useCertificateCheck.ts` | useCertificateCheck: query | 24-07 | none | new |
| ST-CUS07-010-FE-06 | `frontend/src/features/certificates/services/check.service.ts` | checkService: check | - | none | new |
| ST-CUS07-010-FE-07 | `frontend/src/features/certificates/schemas/serialSchema.ts` | serialSchema: parse | 24-06 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| useCertificateCheck.query | Parse the serial with serialSchema (**control**: hostile text, spaces, small letters or long text are refused on the page and again by the server); call checkService.check; map 404 to Not found, 429 to the wait message and any other failure to the failure card; never to Genuine (**control**). | serialSchema.parse, checkService.check |

### Slice 11: Background job: make the PDF and share image once (US-CUS07-011)

Story: Background job makes the certificate PDF and the share image once. Type: INT. Size: Medium. Screens: none. Criteria served: 07-X-07, 17-03, 17-04 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-011-BE-01 | `backend/apps/background-worker/src/processors/certificate-render.processor.ts` | CertificateRenderProcessor: handle | 17-03, 17-04, 07-X-07 | none | new |
| ST-CUS07-011-BE-02 | `backend/apps/background-worker/src/messages/certificate-render.message.ts` | CertificateRenderMessage: (message shape) | - | none | new |
| ST-CUS07-011-BE-03 | `backend/libs/certificates/src/services/certificate-renderer.service.ts` | CertificateRenderer: renderPdf, renderShareImage | 07-X-07 | none | new |
| ST-CUS07-011-BE-04 | `backend/libs/certificates/src/ports/pdf-render.port.ts` | PdfRenderPort: render | - | none | new |
| ST-CUS07-011-BE-05 | `backend/libs/certificates/src/ports/pdf-render.fakes.ts` | StubPdfRender: render | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| CertificateRenderProcessor.handle | 1 PlainDataReader.parse of the message body. 2 CertificateFileRepository.find: when a file of this kind exists in state READY, stop (**control**: no second file). 3 CertificateRepository.findForRender (the certificate by id for the tenant of the message) and CertificateDesignReader.read. 4 CertificateRenderer.renderPdf (landscape A4, the customer's language) and renderShareImage. 5 FileStore.put (type and size checked) and ChecksumGuard.compute; CertificateFileRepository.markReady with the checksum (**control**: a changed file fails at read). 6 On failure retry with back-off, then markFailed and SecurityEventEmitter.emit for the alarm. | PlainDataReader.parse, CertificateFileRepository.find, CertificateRepository.findForRender, CertificateDesignReader.read, CertificateRenderer.renderPdf, FileStore.put, ChecksumGuard.compute, SecurityEventEmitter.emit |
| CertificateRenderer.renderPdf | **control** Print the tenant's name, logo reference and wording as text only (no markup, no script) through PdfRenderPort; {blue}the PDF tool is chosen at dependency review{/blue}. | PdfRenderPort.render |

### Slice 12: Certificate through the tenant's WhatsApp channel, only with consent (later phase, TBD-Future) (US-CUS07-012)

Story: Certificate goes out through the tenant's WhatsApp channel, only with consent (later phase). Type: INT. Size: Low. Screens: none. Criteria served: none (AC-SEC-CUS-nn).

No message is sent by the platform until this feature is built. Later phase.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS07-012-BE-01 | `backend/apps/background-worker/src/processors/certificate-message.processor.ts` | CertificateMessageProcessor: handle | - | TBD-CUS07-09 | new |
| ST-CUS07-012-BE-02 | `backend/apps/background-worker/src/messages/certificate-message.message.ts` | CertificateMessage: (message shape) | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| CertificateMessageProcessor.handle | 1 ConsentReaderPort and the tenant's channel setting; when either is missing stop and show no option. 2 OutboxWriter.add with the share link only. 3 Send through TextMessagePort with OutsideCallClient (time limit, back-off, breaker). 4 On failure the job goes to the dead-letter state and the screen offers the PDF download (FR-031.3). | ConsentReaderPort, OutboxWriter.add, OutsideCallClient.call |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-CRT-01 My certificate or not yet earned | US-CUS07-002 | `CertificateController.current`, `CertificateViewService` |
| API-CRT-02 PDF address | US-CUS07-003 | `pdf`, `CertificateDownloadService` |
| API-CRT-03 Share | US-CUS07-004 | `share`, `ShareService` |
| API-PUB-01 Public check (no sign-in) | US-CUS07-005 | `PublicCertificateController.check`, `CertificateCheckService` |
| Certificate issue (internal) | US-CUS07-001 | `CertificateIssueService` implements `CertificateIssuerPort` of LLD-EPIC-CUS-06; called inside the quiz submit |
| Quiz submit API-ASM-05 | US-CUS06-005 | Calls the issue; the response carries certificate id and serial |
| Register list and revoke (API-RES-04, 05) | US-TEN03-003, 004 | Call `CertificateStorePort` (`CertificateStoreAdapter` here); a revoked certificate answers Not found on the public page |
| Message through the tenant channel | none yet (TBD-CUS07-09) | Class behind a port with a stand-in |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 32 security criteria of the epic's stories are here. A code that does not apply shows N/A with its reason. Every row says `Reuse <platform class> (LLD-EPIC-PLT-01)` or `New`; the Class.method and sub-task are those of this epic's own slice that calls or configures the platform class.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | A certificate of tenant A - when a signed-in customer of tenant B asks for its ID or serial number on a customer route : nothing is returned. | US-CUS07-002 | CertificateViewService.current | ST-CUS07-002-BE-03 | AC-SEC-CUS-07-X-06 | Reuse TenantContext (LLD-EPIC-PLT-01) |
| A01 | A signed-in customer - when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID) : no certificate data is returned ... | US-CUS07-002 | CertificateRepository.findOwned | ST-CUS07-001-BE-06 | AC-SEC-CUS-16-01 | Reuse BaseModel (LLD-EPIC-PLT-01) |
| A01 | No valid session - when the certificate data (API-CRT-01) is requested : the server refuses with the standard sign-in error and writes a security-log entry. | US-CUS07-002 | CertificateController.current | ST-CUS07-002-BE-01 | AC-SEC-CUS-16-02 | Reuse SessionGuard (LLD-EPIC-PLT-01) |
| A01 | A signed-in customer - when they request the PDF address (API-CRT-02) of a certificate that is not theirs : no address is returned and the standard not-found error is shown. | US-CUS07-003 | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-01 | Reuse BaseModel (LLD-EPIC-PLT-01) |
| A01 | A signed-in customer - when they call share (API-CRT-03) with another customer's certificate ID : nothing is returned and the standard not-found error is shown. | US-CUS07-004 | ShareService.build | ST-CUS07-004-BE-03 | AC-SEC-CUS-18-01 | Reuse BaseModel (LLD-EPIC-PLT-01) |
| A01 | A caller with no session - when the public check (API-PUB-01) is called : it answers; and given the same caller with no session, when any other certificate route is called, then it is refused. Only the check is on the written ... | US-CUS07-005 | PublicRoutes.list | ST-CUS07-005-BE-02 | AC-SEC-CUS-24-01 | Reuse PublicRouteList (LLD-EPIC-PLT-01) |
| A02 | The signing key - when the repository, images and logs are scanned : the key is not found; it is read only from the key service. | US-CUS07-001 | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-05 | Reuse DocumentSigner and KeyServicePort (LLD-EPIC-PLT-01) |
| A02 | The certificate response - when it is read : it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. | US-CUS07-002 | CertificateTransformer.toView | ST-CUS07-002-BE-02 | AC-SEC-CUS-16-03 | Reuse ResponseMapper and NoStoreInterceptor (LLD-EPIC-PLT-01) |
| A02 | The share text, picture and link - when they are read : they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. | US-CUS07-004 | ShareService.build | ST-CUS07-004-BE-03 | AC-SEC-CUS-18-02 | New |
| A02 | A genuine certificate - when the public check answers : the body holds only valid, first name and last initial, issue date, issuer and programme; no mobile number, dealer, full name, customer ID or internal certificate ID. | US-CUS07-005 | PublicCertificateTransformer.toView | ST-CUS07-005-BE-04 | AC-SEC-CUS-24-02 | Reuse ResponseMapper (LLD-EPIC-PLT-01) |
| A03 | The tenant's logo or wording - when it is put on the PDF : markup in it is printed as text and nothing runs. | US-CUS07-011 | CertificateRenderer.renderPdf | ST-CUS07-011-BE-03 | AC-SEC-CUS-07-X-07 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A name that contains markup or script - when CUS-16 shows it : it is shown as text and does not run. | US-CUS07-006 | CertificateCard.render | ST-CUS07-006-FE-03 | AC-SEC-CUS-16-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A PDF address was returned - when it is opened after 5 minutes : it is refused; an address made for one customer does not open another customer's file. | US-CUS07-003 | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-02 | New: the address comes from FileAddressPort (LLD-EPIC-CUS-06, section 3.6); the platform register has no class for it |
| A03 | A serial field that holds hostile strings, spaces, small letters or a very long text - when it is sent : it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with ... | US-CUS07-005 | SerialParamDto.schema | ST-CUS07-005-BE-03 | AC-SEC-CUS-24-06 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A04 | Two pass results for the same customer arrive at the same moment - when both are handled : only one certificate is created. | US-CUS07-001 | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-01 | New |
| A04 | A certificate status - when a change that is not an allowed step is requested (for example issued back to not earned) : it is refused and the status stays. | US-CUS07-001 | CertificateTransitions.table | ST-CUS07-001-BE-11 | AC-SEC-CUS-07-X-02 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A04 | The issue of a certificate fails after a step - when the failure happens : the pass result and the certificate are either both saved or both not saved. | US-CUS07-001 | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-03 | Reuse TransactionHelper (LLD-EPIC-PLT-01) |
| A04 | The Download PDF button is tapped twice - when the second request arrives : no second certificate or second file is made. | US-CUS07-003 | CertificateRenderProcessor.handle | ST-CUS07-011-BE-01 | AC-SEC-CUS-17-04 | New |
| A04 | The share call is sent twice with the same idempotency key - when the second arrives : the same answer is returned and nothing new is created. | US-CUS07-004 | CertificateController.share | ST-CUS07-004-BE-01 | AC-SEC-CUS-18-03 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | A customer sends share requests faster than 30 a minute - when the limit is passed : further calls are refused with the standard too-many-requests error. | US-CUS07-004 | CertificateController.share | ST-CUS07-004-BE-01 | AC-SEC-CUS-18-04 | Reuse RateLimitGuard (LLD-EPIC-PLT-01) |
| A04 | A customer who has not earned the certificate - when they call any certificate route with a guessed or made-up certificate ID : no certificate is returned and none is created. | US-CUS07-002 | CertificateViewService.current | ST-CUS07-002-BE-03 | AC-SEC-CUS-19-01 | New |
| A04 | A customer sees the not-yet-earned state - when they change the progress or result values in the request : the server ignores them and uses the stored progress and result. | US-CUS07-002 | NotEarnedBuilder.build | ST-CUS07-002-BE-04 | AC-SEC-CUS-19-02 | New |
| A04 | More than 30 checks a minute from one address - when the next check is sent : it is refused with the standard too-many-requests error. | US-CUS07-005 | PublicCertificateController.check | ST-CUS07-005-BE-01 | AC-SEC-CUS-24-05 | Reuse RateLimitGuard (LLD-EPIC-PLT-01) |
| A04 | A failure inside the check (database or signature service) - when the request is handled : the answer is never Genuine; it is the standard failure body and no internal detail. | US-CUS07-005 | CertificateCheckService.check | ST-CUS07-005-BE-05 | AC-SEC-CUS-24-07 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A04 | Serial numbers are issued in order - when someone tries serial numbers one after another : the rate limit stops them and no response shows more than the minimum data. | US-CUS07-005 | CheckAnswerBuilder.genuine | ST-CUS07-005-BE-06 | AC-SEC-CUS-24-08 | New |
| A05 | The public page - when any response is read : the security header set is present and the page is not allowed to be shown inside another site's frame. | US-CUS07-005 | PublicCertificateController.check | ST-CUS07-005-BE-01 | AC-SEC-CUS-24-10 | Reuse SecurityHeadersInterceptor (LLD-EPIC-PLT-01) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no new library is added by this epic as a control; the PDF and QR libraries are chosen at the dependency review of LLD-EPIC-PLT-01 and no criterion of the stories names one |
| A07 | An unknown serial number and a changed signed code - when each is checked : the answer text and the response size are the same, so the caller cannot tell which case it was. | US-CUS07-005 | CheckAnswerBuilder.notFound | ST-CUS07-005-BE-06 | AC-SEC-CUS-24-04 | New |
| A08 | A stored certificate file whose content was changed - when it is read : the checksum fails and the file is refused. | US-CUS07-003 | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-03 | Reuse ChecksumGuard (LLD-EPIC-PLT-01) |
| A08 | A serial number whose signed code was changed after signing - when it is checked : the signature check fails and the page says Not found. | US-CUS07-005 | CertificateCheckService.check | ST-CUS07-005-BE-05 | AC-SEC-CUS-24-03 | Reuse DocumentSigner (LLD-EPIC-PLT-01) |
| A09 | A certificate is issued, shown for download or shared - when it happens : an audit entry with who, what, when and result is written; the entry holds no mobile number. | US-CUS07-001 | CertificateIssueService.issueIfEligible | ST-CUS07-001-BE-13 | AC-SEC-CUS-07-X-04 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | A download - when it succeeds : an audit entry with who, what and when is written. | US-CUS07-003 | CertificateDownloadService.addressFor | ST-CUS07-003-BE-04 | AC-SEC-CUS-17-05 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | Many failed or limited checks - when the stated threshold is passed : an alert is raised and the checks are in the log without personal data. | US-CUS07-005 | CheckAlertPolicy.note | ST-CUS07-005-BE-07 | AC-SEC-CUS-24-09 | Reuse SecurityEventEmitter (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses made on a user's behalf | none | N/A | none | none | Not applicable: no call to another address on a customer's behalf in phase 1; the later message through the tenant's channel uses OutsideCallClient (LLD-EPIC-PLT-01) and no criterion of the stories names it |

The classes of the rows above that read Reuse are those of the platform register (section 3.5). Rows that say New are listed in section 3.7 or in the slice that adds them.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Quiz submit that calls the issue | Written (EPIC-CUS-06) | Slice 1 | `CertificateIssuerPort` | Stand-in in the assessment tests |
| Stage completion and quiz status | Written port (CUS-06); source written in LLD-EPIC-CUS-03 (`StageUnlockPolicy.openStages`, ST-CUS03-002-BE-02), binding class not named | Slices 1, 2 | `StageCompletionReaderPort`, `AttemptSummaryService` | `AssessmentPortStandIns` |
| File address valid 5 minutes | Written: LLD-EPIC-CNT-01 (`SignedFileAddressAdapter`, ST-CNT01-005-BE-11) | Slices 3, 4 | `FileAddressPort` | `AssessmentPortStandIns.fileAddress` |
| Certificate design settings (name, wording, logo, design) | Reader written: `TenantSettingsReader`, LLD-EPIC-TEN-01 (ST-TEN01-001-BE-07); screens phase 2, TBD-CUS07-04 | Slices 2, 11 | `TenantSettingsReader` | Placeholder wording and layout |
| Tenant of a public route | Written: `TenantResolverPort`, LLD-EPIC-PLT-02 (ST-PLT02-003-BE-07; point P-9 of LLD-EPIC-PLT-01) | Slice 5 | `TenantResolverPort` | Test sets the tenant directly |
| Signing key | Confirmed (key service, LLD-EPIC-PLT-01) | Slice 1 | `KeyServicePort` | Local file key in development only |
| Consent and message channel | Written: LLD-EPIC-CUS-01 (`ConsentService.isGiven`, ST-CUS01-002-BE-06; `TextMessagePort`, ST-CUS01-011-BE-02) and LLD-EPIC-INT-02 (`ConnectorTextMessage`, ST-INT02-006-BE-08) | Slice 12 | ports | Stand-ins that refuse |
| Language of the public page | {blue}Open: no session, so address or tenant default (TBD-CUS07-12){/blue} | Slice 10 | query value or tenant default | Tenant default |

### 8.2 What other epics need from this one

EPIC-CUS-06 calls `CertificateIssuerPort` (this epic implements it). EPIC-TEN-03 (results) lists and revokes certificates through `CertificateStorePort` (`CertificateStoreAdapter` here) and exports without the mobile number. EPIC-CUS-02 may show the certificate in the menu (state from API-CRT-01). EPIC-RWD-01 (rewards, later) may read the issue event from the audit trail.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The serial format and what the QR holds are not agreed (TBD-CUS07-01, 02) | Rework of the check link and the pattern | Format kept in `CertificateConfig`; the check accepts serial alone and serial with signed code |
| Sequential serials can be tried one after another | Someone learns which serials exist | Rate limit, one fixed Not found answer, minimum data; {blue}suggested: serial alone shows only valid or not found, name only with the signed code (point P-2){/blue} |
| The PDF tool is not chosen | Render job cannot run for real | `PdfRenderPort` with a stub; tool chosen at the dependency review |
| A revoked certificate | Public page must not say Genuine | The check requires status ISSUED; TEN-03 owns the revoke |
| Issue fails inside the quiz submit | A pass is not stored | By design the submit is rolled back and repeated by the customer (LLD-EPIC-CUS-06, P-6) |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Tables, models, repositories, serial service, issue service, status table | 1 | LLD-EPIC-CUS-06 slice 5 ports; LLD-EPIC-PLT-01 `DocumentSigner` |
| 2 | Customer view, not-earned state, check link, design reader | 2 | step 1 |
| 3 | PDF address and share | 3, 4 | step 1; `FileAddressPort` stand-in |
| 4 | Render job | 11 | step 1; file store |
| 5 | Public check | 5 | step 1; `TenantResolverPort` stand-in |
| 6 | Screens CUS-16 to CUS-19 and CUS-24 | 6, 7, 8, 9, 10 | steps 2, 3, 5 (or a mock server) |
| 7 | Later phase message | 12 | step 1; no deadline |

## 10. Test plan summary

Counted from the stories: 12 stories, 113 acceptance criteria of which 42 are security rows (32 distinct AC-SEC criteria). The security tests (S) come one per criterion from the table of section 7a. 69 files carry logic and get a unit test file.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` / `*.test.tsx` beside the class | 69 files | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 30 (one per non-security criterion of the back-end and integration stories) | same |
| Contract (C) | contract test against `docs/openapi` | 4 (one per operation owned: request, response shape, error codes) | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 32 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 4 journeys: pass then see the certificate, download and share, not-yet-earned state, public check genuine and not found | same |
| UX | `frontend/tests/ux` | 16 (one per HF screen and state of the stories) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF-W8 (quiz and certificate) and IT-ASM-CRT (submit issues the certificate), IT-CRT-PUB (QR to check page) | same |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the criteria of section 7a; N: one per refusal row of the steps tables; F: the rate limits named in the stories{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Serial format (HF pages SR-2027-000123, epic sample SM-2026-004217) | Keep the format in `CertificateConfig`; start with the HF format until the tenant agrees |
| P-2 | What the QR link and the public check show | The QR link holds serial and signed code; a typed serial alone shows only valid or not found, and the name only with the signed code |
| P-3 | Dealer name on the certificate (FR-030.3) is not on the HF pages | Store it for the PDF only; never on the public page |
| P-4 | Certificate design settings screens are phase 2 | Placeholder wording and layout from `InMemoryTenantSettings` until the tenant approves |
| P-5 | Time limit of the PDF address | 5 minutes, in `CertificateConfig` |
| P-6 | Hazard pass is not a condition of the certificate in the MVP | Issue on the quiz pass and the three stages only (as in LLD-EPIC-CUS-06) |
| P-7 | Language of the public page without a session | Language from the address, else the tenant default |
| P-8 | Who implements `FileAddressPort` | The files epic (EPIC-CNT-01), see LLD-EPIC-CUS-06 section 3.6 |
| P-9 | A revoked certificate | Answers Not found on the public page; status table allows ISSUED to REVOKED only |
| P-10 | Address of the pages and place of the texts | `ROUTES` in `addressMap.ts` and `frontend/resources/<language>/certificate.ts`; the owner of the shell confirms |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
| 0.1 rev. DB-1 | 29 Dec 2026 | Section 5a: schema corrections after the HLD data dictionary check |
