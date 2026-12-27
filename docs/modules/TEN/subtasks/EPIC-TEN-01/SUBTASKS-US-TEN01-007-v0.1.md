# Sub-tasks · US-TEN01-007 Tenant administrator edits the branding with a live preview (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-007 Tenant administrator edits the branding with a live preview (phase 2) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 6 (1 security) |
| Contracts | API-SET-01, API-SET-02 |
| Items decided later (TBD) | TBD-TEN01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-007-01 | AC-TEN01-33-13 | Given the page opens, then it shows Tenant name and Programme name (required), Logo (file name, Replace logo, Remove), Primary colour (colour picker, code field), Certificate wording (title, text, placeholders explained), Language shown first with the switch, Discard changes and Save branding. | TC-TEN01-007-J01 | TC-TEN01-007-E01 | ST-TEN01-007-FE-02 |
| AC-US-TEN01-007-02 | AC-TEN01-33-14 | Given the administrator changes a name, colour or wording, then the live preview updates at once to show the app header, the main button and the Safety Ready certificate with a sample name. | TC-TEN01-007-J02 | TC-TEN01-007-E02 | ST-TEN01-007-FE-02 |
| {blue}AC-US-TEN01-007-03{/blue} | AC-TEN01-33-15 | {blue}Given an invalid colour code, then the code field is marked in error with the message 'Enter a six-digit colour code' and Save branding is blocked.{/blue} | TC-TEN01-007-J03 | TC-TEN01-007-E03 | ST-TEN01-007-FE-02 |
| AC-US-TEN01-007-04 | AC-TEN01-33-16 | Given a colour of low contrast, then a warning 'Hard to read' shows the measured ratio, says at least 4.5 to 1 is needed and that saving is blocked until a darker colour is chosen. | TC-TEN01-007-J04 | TC-TEN01-007-E04 | ST-TEN01-007-FE-02 |
| AC-US-TEN01-007-05 | AC-TEN01-33-17 | Given no logo, then the Logo area shows an empty box with Choose logo, a note on the accepted files, and the preview shows the header without a logo. | TC-TEN01-007-J05 | TC-TEN01-007-E05 | ST-TEN01-007-FE-02 |
| AC-US-TEN01-007-06 | AC-SEC-TEN01-33-08 | Given the preview, when it shows the logo, then the logo is fetched through a short-lived file address of the own tenant only. | TC-TEN01-007-S01 (security) | - | ST-TEN01-007-FE-06 |

| Contract | Contract check | Card |
|---|---|---|
| API-SET-01 | TC-TEN01-007-C01 | ST-TEN01-007-FE-02 |
| API-SET-02 | TC-TEN01-007-C02 | ST-TEN01-007-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN01-007-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-33-main | TEN-33 Branding (main) | HF-TEN-33-branding.html |
| UX-TEN-33-invalid-colour-code | TEN-33-invalid Branding, a field is not valid | HF-TEN-33-branding.html#invalid-colour-code |
| UX-TEN-33-low-contrast-colour | TEN-33-contrast Branding, colour too light for white text | HF-TEN-33-branding.html#low-contrast-colour |
| UX-TEN-33-no-logo | TEN-33-nologo Branding, no logo | HF-TEN-33-branding.html#no-logo |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| DownloadPermissionGuard | ST-PLT01-004-BE-08 | ST-TEN01-007-FE-06 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN01-007-FE-03, ST-TEN01-007-FE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ContrastPolicy | ST-TEN01-002-BE-06 | ST-TEN01-007-FE-12 |

## 4. Work order (test first)

Start with card ST-TEN01-007-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-007-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-007-FE-12 | supporting unit test | ContrastMeter: ratio |
| 2 | ST-TEN01-007-FE-13 | supporting unit test | AddressMap: settingsBranding, settingsProgramme |
| 3 | ST-TEN01-007-FE-11 | supporting unit test | brandingSchema: parse |
| 4 | ST-TEN01-007-FE-10 | supporting unit test | TenantSettingsService: branding, saveBranding, programme, saveProgramme, messages, saveMessages |
| 5 | ST-TEN01-007-FE-08 | supporting unit test | useBranding: query |
| 6 | ST-TEN01-007-FE-09 | supporting unit test | useSaveBranding: mutate |
| 7 | ST-TEN01-007-FE-02 | TC-TEN01-007-E01, TC-TEN01-007-J01, TC-TEN01-007-E02, TC-TEN01-007-J02, TC-TEN01-007-E03, TC-TEN01-007-J03, TC-TEN01-007-E04, TC-TEN01-007-J04, TC-TEN01-007-E05, TC-TEN01-007-J05, TC-TEN01-007-C01, TC-TEN01-007-C02 | BrandingPage: render |
| 8 | ST-TEN01-007-FE-03 | supporting unit test | BrandingForm: render |
| 9 | ST-TEN01-007-FE-04 | supporting unit test | LogoUploader: render |
| 10 | ST-TEN01-007-FE-05 | supporting unit test | ColourPicker: render |
| 11 | ST-TEN01-007-FE-06 | TC-TEN01-007-S01 | BrandingPreview: render |
| 12 | ST-TEN01-007-FE-07 | supporting unit test | DiscardChangesDialog: render |
| 13 | ST-TEN01-007-FE-01 | supporting unit test | BrandingRoute: render |

## 5. The sub-tasks

### ST-TEN01-007-FE-01 BrandingRoute (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/settings/branding/page.tsx` (new). |
| Classes and methods | BrandingRoute: render |
| What to do | `render`: Return BrandingPage; no logic and no data call here. The console shell is owned by nobody yet (LLD open point L-06): use the local copy named in the LLD. |
| Depends on | BrandingPage (ST-TEN01-007-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/app/(console)/settings/branding/page.tsx` |
| HF reference | HF-TEN-33-branding.html; states main, invalid-colour-code, low-contrast-colour, no-logo; blocks the whole screen; UX cases UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-02 BrandingPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/tenant-settings/components/BrandingPage/` (new). Test file: `frontend/src/features/tenant-settings/components/BrandingPage/.test.ts`. |
| Classes and methods | BrandingPage: render |
| What to do | `render`: Read the branding (useBranding), keep the draft in the form (react-hook-form with brandingSchema); show the form and the live preview; Save calls useSaveBranding with the version read; a conflict or any server error is shown and nothing is marked saved; Discard asks first (DiscardChangesDialog)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useBranding (ST-TEN01-007-FE-08); useSaveBranding (ST-TEN01-007-FE-09); BrandingForm (ST-TEN01-007-FE-03); BrandingPreview (ST-TEN01-007-FE-06); DiscardChangesDialog (ST-TEN01-007-FE-07) |
| Test first | Cases TC-TEN01-007-C01, TC-TEN01-007-C02, TC-TEN01-007-E01, TC-TEN01-007-E02, TC-TEN01-007-E03, TC-TEN01-007-E04, TC-TEN01-007-E05, TC-TEN01-007-J01, TC-TEN01-007-J02, TC-TEN01-007-J03, TC-TEN01-007-J04, TC-TEN01-007-J05. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/BrandingPage/` |
| HF reference | HF-TEN-33-branding.html; states main, invalid-colour-code, low-contrast-colour, no-logo; blocks the whole screen; UX cases UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-007-C01, TC-TEN01-007-C02, TC-TEN01-007-E01, TC-TEN01-007-E02, TC-TEN01-007-E03, TC-TEN01-007-E04, TC-TEN01-007-E05, TC-TEN01-007-J01, TC-TEN01-007-J02, TC-TEN01-007-J03, TC-TEN01-007-J04, TC-TEN01-007-J05). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-03 BrandingForm (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/BrandingForm/` (new). Test file: `frontend/src/features/tenant-settings/components/BrandingForm/.test.ts`. |
| Classes and methods | BrandingForm: render |
| What to do | `render`:<br>1. Show tenant name, programme name, certificate title and wording with its placeholders, and the language order; fields are bound to the form with brandingSchema.<br>2. Every value is shown as text through OutputEncoder.render; a field error from the server is shown beside its field (state: a field is not valid). |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/BrandingForm/` |
| HF reference | HF-TEN-33-branding.html; states main, invalid-colour-code, low-contrast-colour, no-logo; blocks Names and logo (tenant name, programme name, replace and remove logo); Certificate wording (title, wording with placeholders); Language (shown first, customers can switch); UX cases UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-04 LogoUploader (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/LogoUploader/` (new). Test file: `frontend/src/features/tenant-settings/components/LogoUploader/.test.ts`. |
| Classes and methods | LogoUploader: render |
| What to do | `render`: Choose, replace or remove the logo through the file operations of the files epic (API-FIL-01 and 02); the page keeps only the file id |
| Depends on | FileUploadService (EPIC-CNT-01) (owner epic or framework; use the stand-in port until it exists) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/LogoUploader/` |
| HF reference | HF-TEN-33-branding.html; states main, invalid-colour-code, low-contrast-colour, no-logo; blocks Names and logo (tenant name, programme name, replace and remove logo); UX cases UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-05 ColourPicker (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/ColourPicker/` (new). Test file: `frontend/src/features/tenant-settings/components/ColourPicker/.test.ts`. |
| Classes and methods | ColourPicker: render |
| What to do | `render`: Measure the contrast on the page for comfort; the server measures again and refuses below 4.5 to 1 |
| Depends on | ContrastMeter.ratio (ST-TEN01-007-FE-12) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/ColourPicker/` |
| HF reference | HF-TEN-33-branding.html; states main, invalid-colour-code, low-contrast-colour, no-logo; blocks Primary colour (pick, colour code); UX cases UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-06 BrandingPreview (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/tenant-settings/components/BrandingPreview/` (new). Test file: `frontend/src/features/tenant-settings/components/BrandingPreview/.test.ts`. |
| Classes and methods | BrandingPreview: render |
| What to do | **Call DownloadPermissionGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08) for control A01; do not rebuild it.<br>`render`: Show the customer header, welcome and certificate as they will look; the logo is fetched only through the short-lived file address of the own tenant (the address of API-FIL-03, guarded by DownloadPermissionGuard; the page never builds a file address); names and wording go through OutputEncoder.render |
| Depends on | DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); LogoUploader (ST-TEN01-007-FE-04) |
| Test first | Cases TC-TEN01-007-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/BrandingPreview/` |
| OWASP | A01 · AC-SEC-TEN01-33-08 · The preview shows the logo only through a short-lived file address of the own tenant |
| HF reference | HF-TEN-33-branding.html; states main, invalid-colour-code, low-contrast-colour, no-logo; blocks Live preview (customer app and certificate); UX cases UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-007-S01). The security test TC-TEN01-007-S01 of AC-SEC-TEN01-33-08 passes, and `@owasp A01 AC-SEC-TEN01-33-08` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-07 DiscardChangesDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/DiscardChangesDialog/` (new). Test file: `frontend/src/features/tenant-settings/components/DiscardChangesDialog/.test.ts`. |
| Classes and methods | DiscardChangesDialog: render |
| What to do | `render`:<br>1. Use the shared ConfirmDialog when it exists (owned by nobody yet, L-06); otherwise the local copy named in the LLD.<br>2. Keep editing leaves the draft as it is; Discard resets the form to the values read from the server. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/DiscardChangesDialog/` |
| HF reference | HF-TEN-33-branding.html; states main, invalid-colour-code, low-contrast-colour, no-logo; blocks Discard changes? dialog; UX cases UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-08 useBranding (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/hooks/useBranding.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useBranding.test.ts`. |
| Classes and methods | useBranding: query |
| What to do | `query`: Call TenantSettingsService.branding; key = branding; keep the version for the save. |
| Depends on | TenantSettingsService.branding (ST-TEN01-007-FE-10) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/hooks/useBranding.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-33-branding.html; UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-09 useSaveBranding (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/hooks/useSaveBranding.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useSaveBranding.test.ts`. |
| Classes and methods | useSaveBranding: mutate |
| What to do | `mutate`:<br>1. Call TenantSettingsService.saveBranding with the version read and an Idempotency-Key.<br>2. On success refresh the branding key; on a conflict or field errors return them and mark nothing saved. |
| Depends on | TenantSettingsService.saveBranding (ST-TEN01-007-FE-10) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/hooks/useSaveBranding.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-33-branding.html; UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-10 TenantSettingsService (phase 2)

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/tenant-settings/services/tenant-settings.service.ts` (new). Test file: `frontend/src/features/tenant-settings/services/tenant-settings.service.test.ts`. |
| Classes and methods | TenantSettingsService: branding, saveBranding, programme, saveProgramme, messages, saveMessages |
| What to do | `branding`: GET the branding route (API-SET-01) through the shared api client; return typed values and the version.<br>`saveBranding`: PUT the branding route (API-SET-02) with the values, the version and an Idempotency-Key; return the saved values.<br>`programme`: GET the programme route (API-SET-03); return values, question counts, translation status and version.<br>`saveProgramme`: PUT the programme route (API-SET-04) with the values, the version and an Idempotency-Key.<br>`messages`: GET the messages route (API-SET-07); return the messages with the changed flag and version.<br>`saveMessages`: PUT the messages route (API-SET-08) with the texts or the restore request, the version and an Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/services/tenant-settings.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-33-branding.html; UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-11 brandingSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/schemas/brandingSchema.ts` (new). Test file: `frontend/src/features/tenant-settings/schemas/brandingSchema.test.ts`. |
| Classes and methods | brandingSchema: parse |
| What to do | `parse`:<br>1. Names and wording are plain text within length limits; the colour is six hexadecimal digits; the wording holds only the placeholders name, programme and tenant.<br>2. The server checks again, including the contrast. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/schemas/brandingSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-33-branding.html; UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-12 ContrastMeter (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/utils/contrast.util.ts` (new). Test file: `frontend/src/features/tenant-settings/utils/contrast.util.test.ts`. |
| Classes and methods | ContrastMeter: ratio |
| What to do | `ratio`:<br>1. Same formula as ContrastPolicy.ratio on the server; the page shows the figure and a warning below 4.5 to 1.<br>2. The server measures again and decides (AC-SEC-TEN01-33-03). |
| Depends on | ContrastPolicy.ratio (ST-TEN01-002-BE-06) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/utils/contrast.util.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-33-branding.html; UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-007-FE-13 AddressMap (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap: settingsBranding, settingsProgramme |
| What to do | `settingsBranding`: Return /settings/branding; every link to the page is built from this value.<br>`settingsProgramme`: Return /settings/programme; every link to the page is built from this value. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN01-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-33-branding.html; UX-TEN-33-main, UX-TEN-33-invalid-colour-code, UX-TEN-33-low-contrast-colour, UX-TEN-33-no-logo) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-007-FE-01 | - | - | `frontend/src/app/(console)/settings/branding/page.tsx` | section 6, slice 7 |
| ST-TEN01-007-FE-02 | AC-US-TEN01-007-01, AC-US-TEN01-007-02, {blue}AC-US-TEN01-007-03, AC-US-TEN01-007-04, AC-US-TEN01-007-05 | TC-TEN01-007-E01, TC-TEN01-007-J01, TC-TEN01-007-E02, TC-TEN01-007-J02, TC-TEN01-007-E03, TC-TEN01-007-J03, TC-TEN01-007-E04, TC-TEN01-007-J04, TC-TEN01-007-E05, TC-TEN01-007-J05, TC-TEN01-007-C01, TC-TEN01-007-C02 | `frontend/src/features/tenant-settings/components/BrandingPage/` | section 6, slice 7 |
| ST-TEN01-007-FE-03 | - | - | `frontend/src/features/tenant-settings/components/BrandingForm/` | section 6, slice 7 |
| ST-TEN01-007-FE-04 | - | - | `frontend/src/features/tenant-settings/components/LogoUploader/` | section 6, slice 7 |
| ST-TEN01-007-FE-05 | - | - | `frontend/src/features/tenant-settings/components/ColourPicker/` | section 6, slice 7 |
| ST-TEN01-007-FE-06 | AC-US-TEN01-007-06 | TC-TEN01-007-S01 | `frontend/src/features/tenant-settings/components/BrandingPreview/` | section 6, slice 7 |
| ST-TEN01-007-FE-07 | - | - | `frontend/src/features/tenant-settings/components/DiscardChangesDialog/` | section 6, slice 7 |
| ST-TEN01-007-FE-08 | - | - | `frontend/src/features/tenant-settings/hooks/useBranding.ts` | section 6, slice 7 |
| ST-TEN01-007-FE-09 | - | - | `frontend/src/features/tenant-settings/hooks/useSaveBranding.ts` | section 6, slice 7 |
| ST-TEN01-007-FE-10 | - | - | `frontend/src/features/tenant-settings/services/tenant-settings.service.ts` | section 6, slice 7 |
| ST-TEN01-007-FE-11 | - | - | `frontend/src/features/tenant-settings/schemas/brandingSchema.ts` | section 6, slice 7 |
| ST-TEN01-007-FE-12 | - | - | `frontend/src/features/tenant-settings/utils/contrast.util.ts` | section 6, slice 7 |
| ST-TEN01-007-FE-13 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 7 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| TBD-TEN01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, the story and the pseudo-code. |
