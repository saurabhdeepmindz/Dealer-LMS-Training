# Sub-tasks · US-TEN01-008 Tenant administrator sets how the programme runs (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN01-008 Tenant administrator sets how the programme runs (phase 2) |
| Epic | EPIC-TEN-01 (Branding and programme settings) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 8 (1 security) |
| Contracts | API-SET-03, API-SET-04, API-SET-07, API-SET-08 |
| Items decided later (TBD) | TBD-TEN01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN01-008-01 | AC-TEN01-34-18 | Given the page opens, then it shows the sections Assessment (pass mark, skip rule, question types with counts), Avatar window, Questions the window accepts, Messages, Idle session, Languages, and Order and certificate, with Discard changes and Save settings at the top and bottom. | TC-TEN01-008-J01 | TC-TEN01-008-E01 | ST-TEN01-008-FE-02 |
| AC-US-TEN01-008-02 | AC-TEN01-34-19 | Given the administrator changes a field, then the page shows the unsaved-changes state and enables Save settings and Discard changes. | TC-TEN01-008-J02 | TC-TEN01-008-E02 | ST-TEN01-008-FE-02 |
| AC-US-TEN01-008-03 | AC-TEN01-34-20 | Given a changed message, then it shows a 'Changed' label and a Restore button; a message that is cleared shows the error 'A message cannot be empty'. | TC-TEN01-008-J03 | TC-TEN01-008-E03 | ST-TEN01-008-FE-02 |
| AC-US-TEN01-008-04 | AC-TEN01-34-21 | Given a field is invalid when Save settings is selected, then the page marks every invalid field with its message, scrolls to the first one and saves nothing. | TC-TEN01-008-J04 | TC-TEN01-008-E04 | ST-TEN01-008-FE-02 |
| AC-US-TEN01-008-05 | AC-TEN01-34-22 | Given a successful save, then the page shows 'Saved' with the saved time and the values stay on the screen. | TC-TEN01-008-J05 | TC-TEN01-008-E05 | ST-TEN01-008-FE-02 |
| AC-US-TEN01-008-06 | AC-TEN01-34-23 | Given Discard changes, then the saved values are put back and nothing is sent. | TC-TEN01-008-J06 | TC-TEN01-008-E06 | ST-TEN01-008-FE-02 |
| AC-US-TEN01-008-07 | AC-TEN01-34-24 | Given the page, then each field shows its default beside it (for example 'Platform default 300.'), and a link opens Branding. | TC-TEN01-008-J07 | TC-TEN01-008-E07 | ST-TEN01-008-FE-02 |
| AC-US-TEN01-008-08 | AC-SEC-TEN01-34-10 | Given a message shown on the page, when it holds markup or script, then it is shown as plain text. | TC-TEN01-008-S01 (security) | - | ST-TEN01-008-FE-06 |

| Contract | Contract check | Card |
|---|---|---|
| API-SET-03 | TC-TEN01-008-C03 | ST-TEN01-008-FE-02 |
| API-SET-04 | TC-TEN01-008-C04 | ST-TEN01-008-FE-02 |
| API-SET-07 | TC-TEN01-008-C07 | ST-TEN01-008-FE-02 |
| API-SET-08 | TC-TEN01-008-C08 | ST-TEN01-008-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN01-008-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-34-main | TEN-34 Programme settings (main) | HF-TEN-34-programme-settings.html |
| UX-TEN-34-unsaved-changes | TEN-34-unsaved Programme settings, unsaved changes | HF-TEN-34-programme-settings.html#unsaved-changes |
| UX-TEN-34-a-field-in-error | TEN-34-error Programme settings, wrong values | HF-TEN-34-programme-settings.html#a-field-in-error |
| UX-TEN-34-saved | TEN-34-saved Programme settings, saved | HF-TEN-34-programme-settings.html#saved |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN01-008-FE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ProgrammeSettingsPolicy | ST-TEN01-003-BE-07 | ST-TEN01-008-FE-07 |
| ProgrammeSettingsResponseDto | ST-TEN01-003-BE-10 | ST-TEN01-008-FE-04 |
| TenantSettingsService | ST-TEN01-007-FE-10 | ST-TEN01-008-FE-11, ST-TEN01-008-FE-12, ST-TEN01-008-FE-13 |

## 4. Work order (test first)

Start with card ST-TEN01-008-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN01-008-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN01-008-FE-15 | supporting unit test | ProgrammeSettingsConstants: (constants) |
| 2 | ST-TEN01-008-FE-14 | supporting unit test | programmeSettingsSchema: parse |
| 3 | ST-TEN01-008-FE-11 | supporting unit test | useProgrammeSettings: query |
| 4 | ST-TEN01-008-FE-12 | supporting unit test | useSaveProgrammeSettings: mutate |
| 5 | ST-TEN01-008-FE-13 | supporting unit test | useAvatarMessages: query, mutate |
| 6 | ST-TEN01-008-FE-02 | TC-TEN01-008-E01, TC-TEN01-008-J01, TC-TEN01-008-E02, TC-TEN01-008-J02, TC-TEN01-008-E03, TC-TEN01-008-J03, TC-TEN01-008-E04, TC-TEN01-008-J04, TC-TEN01-008-E05, TC-TEN01-008-J05, TC-TEN01-008-E06, TC-TEN01-008-J06, TC-TEN01-008-E07, TC-TEN01-008-J07, TC-TEN01-008-C03, TC-TEN01-008-C04, TC-TEN01-008-C07, TC-TEN01-008-C08 | ProgrammeSettingsPage: render |
| 7 | ST-TEN01-008-FE-03 | supporting unit test | AssessmentSection: render |
| 8 | ST-TEN01-008-FE-04 | supporting unit test | AvatarWindowSection: render |
| 9 | ST-TEN01-008-FE-05 | supporting unit test | AcceptedQuestionsSection: render |
| 10 | ST-TEN01-008-FE-06 | TC-TEN01-008-S01 | MessagesSection: render |
| 11 | ST-TEN01-008-FE-07 | supporting unit test | IdleSessionSection: render |
| 12 | ST-TEN01-008-FE-08 | supporting unit test | LanguagesSection: render |
| 13 | ST-TEN01-008-FE-09 | supporting unit test | OrderCertificateSection: render |
| 14 | ST-TEN01-008-FE-10 | supporting unit test | SaveBar: render |
| 15 | ST-TEN01-008-FE-01 | supporting unit test | ProgrammeSettingsRoute: render |

## 5. The sub-tasks

### ST-TEN01-008-FE-01 ProgrammeSettingsRoute (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/settings/programme/page.tsx` (new). |
| Classes and methods | ProgrammeSettingsRoute: render |
| What to do | `render`: Return ProgrammeSettingsPage; no logic and no data call here. |
| Depends on | ProgrammeSettingsPage (ST-TEN01-008-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/app/(console)/settings/programme/page.tsx` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks the whole screen; UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-02 ProgrammeSettingsPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/tenant-settings/components/ProgrammeSettingsPage/` (new). Test file: `frontend/src/features/tenant-settings/components/ProgrammeSettingsPage/.test.ts`. |
| Classes and methods | ProgrammeSettingsPage: render |
| What to do | `render`: Read both resources (useProgrammeSettings, useAvatarMessages); keep the draft in the form; on Save send API-SET-04 and then API-SET-08 with the versions read; if either refuses, show every wrong field and mark nothing as saved; show the saved notice only when both succeeded (point P-6: the two calls are not one transaction)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useProgrammeSettings (ST-TEN01-008-FE-11); useSaveProgrammeSettings (ST-TEN01-008-FE-12); useAvatarMessages (ST-TEN01-008-FE-13); SaveBar (ST-TEN01-008-FE-10) |
| Test first | Cases TC-TEN01-008-C03, TC-TEN01-008-C04, TC-TEN01-008-C07, TC-TEN01-008-C08, TC-TEN01-008-E01, TC-TEN01-008-E02, TC-TEN01-008-E03, TC-TEN01-008-E04, TC-TEN01-008-E05, TC-TEN01-008-E06, TC-TEN01-008-E07, TC-TEN01-008-J01, TC-TEN01-008-J02, TC-TEN01-008-J03, TC-TEN01-008-J04, TC-TEN01-008-J05, TC-TEN01-008-J06, TC-TEN01-008-J07. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/ProgrammeSettingsPage/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks the whole screen; UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-008-C03, TC-TEN01-008-C04, TC-TEN01-008-C07, TC-TEN01-008-C08, TC-TEN01-008-E01, TC-TEN01-008-E02, TC-TEN01-008-E03, TC-TEN01-008-E04, TC-TEN01-008-E05, TC-TEN01-008-E06, TC-TEN01-008-E07, TC-TEN01-008-J01, TC-TEN01-008-J02, TC-TEN01-008-J03, TC-TEN01-008-J04, TC-TEN01-008-J05, TC-TEN01-008-J06, TC-TEN01-008-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-03 AssessmentSection (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/AssessmentSection/` (new). Test file: `frontend/src/features/tenant-settings/components/AssessmentSection/.test.ts`. |
| Classes and methods | AssessmentSection: render |
| What to do | `render`: Pass mark, question types and their counts read from the server at run time (never fixed numbers on the page), skip rule shown as fixed |
| Depends on | useProgrammeSettings (ST-TEN01-008-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/AssessmentSection/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Assessment (pass mark, skip, quiz types); UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-04 AvatarWindowSection (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/AvatarWindowSection/` (new). Test file: `frontend/src/features/tenant-settings/components/AvatarWindowSection/.test.ts`. |
| Classes and methods | AvatarWindowSection: render |
| What to do | `render`:<br>1. Fields from ProgrammeSettingsResponseDto; limits come from the server, never fixed on the page.<br>2. Wrong values are shown beside the field and nothing is marked saved. |
| Depends on | ProgrammeSettingsResponseDto (ST-TEN01-003-BE-10) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/AvatarWindowSection/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Avatar window (suggested questions shown, voice length); UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-05 AcceptedQuestionsSection (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/AcceptedQuestionsSection/` (new). Test file: `frontend/src/features/tenant-settings/components/AcceptedQuestionsSection/.test.ts`. |
| Classes and methods | AcceptedQuestionsSection: render |
| What to do | `render`: Show each limit with its allowed range as sent by the server; a value outside the range is a field error and nothing is marked saved. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/AcceptedQuestionsSection/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Questions the window accepts (four limits); UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-06 MessagesSection (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/tenant-settings/components/MessagesSection/` (new). Test file: `frontend/src/features/tenant-settings/components/MessagesSection/.test.ts`. |
| Classes and methods | MessagesSection: render |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Show the fourteen messages in English and Hindi with Restore for each; a message that holds markup or script is shown as plain text (OutputEncoder.render) |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-TEN01-008-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/MessagesSection/` |
| OWASP | A03 · AC-SEC-TEN01-34-10 · A message shown on the page is shown as plain text even if it holds markup or script |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Messages (fourteen, English and Hindi, Restore); UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN01-008-S01). The security test TC-TEN01-008-S01 of AC-SEC-TEN01-34-10 passes, and `@owasp A03 AC-SEC-TEN01-34-10` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-07 IdleSessionSection (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/IdleSessionSection/` (new). Test file: `frontend/src/features/tenant-settings/components/IdleSessionSection/.test.ts`. |
| Classes and methods | IdleSessionSection: render |
| What to do | `render`: Two number fields with the range of the HF page; the server checks again (ProgrammeSettingsPolicy.assertValid). |
| Depends on | ProgrammeSettingsPolicy.assertValid (ST-TEN01-003-BE-07) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/IdleSessionSection/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Idle session; UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-08 LanguagesSection (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/LanguagesSection/` (new). Test file: `frontend/src/features/tenant-settings/components/LanguagesSection/.test.ts`. |
| Classes and methods | LanguagesSection: render |
| What to do | `render`: Show English and Hindi; the language shown first is a choice; Hinglish is saved when sent but not drawn (point P-7). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/LanguagesSection/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Languages; UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-09 OrderCertificateSection (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/OrderCertificateSection/` (new). Test file: `frontend/src/features/tenant-settings/components/OrderCertificateSection/.test.ts`. |
| Classes and methods | OrderCertificateSection: render |
| What to do | `render`:<br>1. The unlock order is a permutation of the three stages (Awareness, Education, Assessment); the server refuses anything else.<br>2. Skipping counts as not correct: shown as a fixed rule, not a setting. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/OrderCertificateSection/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Order and certificate; UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-10 SaveBar (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/SaveBar/` (new). Test file: `frontend/src/features/tenant-settings/components/SaveBar/.test.ts`. |
| Classes and methods | SaveBar: render |
| What to do | `render`:<br>1. Show the bar only while the form differs from the saved values (state: unsaved changes); Save is disabled while saving.<br>2. The saved notice appears only after both calls succeeded (point P-6). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/components/SaveBar/` |
| HF reference | HF-TEN-34-programme-settings.html; states main, unsaved-changes, a-field-in-error, saved; blocks Discard changes and Save settings bar; UX cases UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-11 useProgrammeSettings (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/hooks/useProgrammeSettings.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useProgrammeSettings.test.ts`. |
| Classes and methods | useProgrammeSettings: query |
| What to do | `query`: Call TenantSettingsService.programme; key = programme settings; keep the version and the question counts. |
| Depends on | TenantSettingsService.programme (ST-TEN01-007-FE-10) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/hooks/useProgrammeSettings.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-34-programme-settings.html; UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-12 useSaveProgrammeSettings (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/hooks/useSaveProgrammeSettings.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useSaveProgrammeSettings.test.ts`. |
| Classes and methods | useSaveProgrammeSettings: mutate |
| What to do | `mutate`:<br>1. Call TenantSettingsService.saveProgramme with the version read and an Idempotency-Key; the messages are sent first (point P-6).<br>2. Return every wrong field of the server answer; mark nothing saved when any call fails. |
| Depends on | TenantSettingsService.saveProgramme (ST-TEN01-007-FE-10) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/hooks/useSaveProgrammeSettings.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-34-programme-settings.html; UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-13 useAvatarMessages (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/tenant-settings/hooks/useAvatarMessages.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useAvatarMessages.test.ts`. |
| Classes and methods | useAvatarMessages: query, mutate |
| What to do | `query`: Call TenantSettingsService.messages; key = messages; keep the version for the save.<br>`mutate`:<br>1. Call TenantSettingsService.saveMessages with the version read and an Idempotency-Key; a restore sends the key and language only.<br>2. A conflict (409) or field errors are returned to the page; nothing is marked saved. |
| Depends on | TenantSettingsService.messages (ST-TEN01-007-FE-10) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/hooks/useAvatarMessages.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-34-programme-settings.html; UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-14 programmeSettingsSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/schemas/programmeSettingsSchema.ts` (new). Test file: `frontend/src/features/tenant-settings/schemas/programmeSettingsSchema.test.ts`. |
| Classes and methods | programmeSettingsSchema: parse |
| What to do | `parse`:<br>1. Pass mark 1 to 10, idle and notice seconds in the range of the HF page, limits in their ranges, unlock order a permutation of the three stages; collect every wrong field, not only the first.<br>2. The server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/schemas/programmeSettingsSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-34-programme-settings.html; UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN01-008-FE-15 ProgrammeSettingsConstants (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/constants/programme-settings.constants.ts` (new). Test file: `frontend/src/features/tenant-settings/constants/programme-settings.constants.test.ts`. |
| Classes and methods | ProgrammeSettingsConstants: (constants) |
| What to do | 1. LLD says: (constants)<br>2. Per the LLD slice 8: (constants) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN01-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/frontend/src/features/tenant-settings/constants/programme-settings.constants.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-34-programme-settings.html; UX-TEN-34-main, UX-TEN-34-unsaved-changes, UX-TEN-34-a-field-in-error, UX-TEN-34-saved) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN01-008-FE-01 | - | - | `frontend/src/app/(console)/settings/programme/page.tsx` | section 6, slice 8 |
| ST-TEN01-008-FE-02 | AC-US-TEN01-008-01, AC-US-TEN01-008-02, AC-US-TEN01-008-03, AC-US-TEN01-008-04, AC-US-TEN01-008-05, AC-US-TEN01-008-06, AC-US-TEN01-008-07 | TC-TEN01-008-E01, TC-TEN01-008-J01, TC-TEN01-008-E02, TC-TEN01-008-J02, TC-TEN01-008-E03, TC-TEN01-008-J03, TC-TEN01-008-E04, TC-TEN01-008-J04, TC-TEN01-008-E05, TC-TEN01-008-J05, TC-TEN01-008-E06, TC-TEN01-008-J06, TC-TEN01-008-E07, TC-TEN01-008-J07, TC-TEN01-008-C03, TC-TEN01-008-C04, TC-TEN01-008-C07, TC-TEN01-008-C08 | `frontend/src/features/tenant-settings/components/ProgrammeSettingsPage/` | section 6, slice 8 |
| ST-TEN01-008-FE-03 | - | - | `frontend/src/features/tenant-settings/components/AssessmentSection/` | section 6, slice 8 |
| ST-TEN01-008-FE-04 | - | - | `frontend/src/features/tenant-settings/components/AvatarWindowSection/` | section 6, slice 8 |
| ST-TEN01-008-FE-05 | - | - | `frontend/src/features/tenant-settings/components/AcceptedQuestionsSection/` | section 6, slice 8 |
| ST-TEN01-008-FE-06 | AC-US-TEN01-008-08 | TC-TEN01-008-S01 | `frontend/src/features/tenant-settings/components/MessagesSection/` | section 6, slice 8 |
| ST-TEN01-008-FE-07 | - | - | `frontend/src/features/tenant-settings/components/IdleSessionSection/` | section 6, slice 8 |
| ST-TEN01-008-FE-08 | - | - | `frontend/src/features/tenant-settings/components/LanguagesSection/` | section 6, slice 8 |
| ST-TEN01-008-FE-09 | - | - | `frontend/src/features/tenant-settings/components/OrderCertificateSection/` | section 6, slice 8 |
| ST-TEN01-008-FE-10 | - | - | `frontend/src/features/tenant-settings/components/SaveBar/` | section 6, slice 8 |
| ST-TEN01-008-FE-11 | - | - | `frontend/src/features/tenant-settings/hooks/useProgrammeSettings.ts` | section 6, slice 8 |
| ST-TEN01-008-FE-12 | - | - | `frontend/src/features/tenant-settings/hooks/useSaveProgrammeSettings.ts` | section 6, slice 8 |
| ST-TEN01-008-FE-13 | - | - | `frontend/src/features/tenant-settings/hooks/useAvatarMessages.ts` | section 6, slice 8 |
| ST-TEN01-008-FE-14 | - | - | `frontend/src/features/tenant-settings/schemas/programmeSettingsSchema.ts` | section 6, slice 8 |
| ST-TEN01-008-FE-15 | - | - | `frontend/src/features/tenant-settings/constants/programme-settings.constants.ts` | section 6, slice 8 |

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
| TBD-TEN01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md, the story and the pseudo-code. |
