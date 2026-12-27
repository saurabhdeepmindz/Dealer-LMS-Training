# Sub-tasks · US-STF01-010 Invitation and reset e-mails are handed to the e-mail service (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-010 Invitation and reset e-mails are handed to the e-mail service (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Integration (back-end classes) |
| Story size | Low |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 2 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-STF01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-010-01 | AC-STF01-39-05 | Given a valid invitation that was saved, when the hand-off runs, then an e-mail with a link to set a password is handed to the e-mail service and the result is returned to the caller. | - | TC-STF01-010-P01 | ST-STF01-010-BE-01 |
| {blue}AC-US-STF01-010-02{/blue} | AC-STF01-25-11 | {blue}Given a reset request for a known e-mail, when the hand-off runs, then the single-use link is handed to the e-mail service; for an unknown e-mail nothing is handed over.{/blue} | - | TC-STF01-010-P02 | ST-STF01-010-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-STF01-010-BE-05 |
| OutboxDispatcher | ST-PLT01-006-BE-05 | ST-STF01-010-BE-02 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-STF01-010-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-STF01-010-BE-02, ST-STF01-010-BE-07 |
| SafeHeaderValue | ST-PLT01-002-BE-03 | ST-STF01-010-BE-02, ST-STF01-010-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-STF01-010-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| InvitationTicket | ST-STF01-005-BE-09 | ST-STF01-010-BE-01 |

## 4. Work order (test first)

Start with card ST-STF01-010-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-010-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-010-BE-07 | supporting unit test | OutsideAddresses: list |
| 2 | ST-STF01-010-BE-06 | supporting unit test | CreateStaffMailRecordMigration: up, down |
| 3 | ST-STF01-010-BE-05 | supporting unit test | StaffMailRecord: (model, extends BaseModel) |
| 4 | ST-STF01-010-BE-04 | supporting unit test | StaffMailRecordRepository: save |
| 5 | ST-STF01-010-BE-01 | TC-STF01-010-E01, TC-STF01-010-P01, TC-STF01-010-E02, TC-STF01-010-P02 | StaffMailSender: sendInvitation, sendReset |
| 6 | ST-STF01-010-BE-02 | supporting unit test | StaffMailEffectHandler: handle |
| 7 | ST-STF01-010-BE-03 | supporting unit test | MailTemplateRenderer: render |
| 8 | ST-STF01-010-IN-01 | supporting unit test | StaffInvitationTemplate: (text: who invited, programme, link, 7 days, what to do if expired) |
| 9 | ST-STF01-010-IN-02 | supporting unit test | StaffResetTemplate: (text: link, 24 hours, ignore if not asked) |

## 5. The sub-tasks

### ST-STF01-010-BE-01 StaffMailSender

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/staff-mail-sender.service.ts` (new). Test file: `backend/libs/staff/src/services/staff-mail-sender.service.spec.ts`. |
| Classes and methods | StaffMailSender: sendInvitation, sendReset |
| What to do | `sendInvitation`:<br>1. Take the InvitationTicket (user id, link value in memory); OutboxWriter.add the effect 'staff-mail' of type invitation after the commit; return the hand-off result so EPIC-TNT-01 can show it.<br>2. Never store or log the link value.<br>`sendReset`: OutboxWriter.add the effect 'staff-mail' of type reset with the user id and the link held in memory; the call does not tell the caller whether the address exists.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | InvitationTicket (ST-STF01-005-BE-09); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02) |
| Test first | Cases TC-STF01-010-E01, TC-STF01-010-E02, TC-STF01-010-P01, TC-STF01-010-P02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-mail-sender.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-010-E01, TC-STF01-010-E02, TC-STF01-010-P01, TC-STF01-010-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-BE-02 StaffMailEffectHandler

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/staff-mail-effect.handler.ts` (new). Test file: `backend/libs/staff/src/services/staff-mail-effect.handler.spec.ts`. |
| Classes and methods | StaffMailEffectHandler: handle |
| What to do | `handle`:<br>1. Called once per outbox entry by OutboxDispatcher.<br>2. MailTemplateRenderer.render (all inserted values pass SafeHeaderValue.clean).<br>3. OutsideCallClient.call('email', request) with time-out, retry and breaker (platform).<br>4. StaffMailRecordRepository.save(type, user, result); no link and no body kept.<br>5. On failure the user stays Invited so that a resend works. |
| Depends on | MailTemplateRenderer.render (ST-STF01-010-BE-03); SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); StaffMailRecordRepository.save (ST-STF01-010-BE-04); OutboxDispatcher (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-mail-effect.handler.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-BE-03 MailTemplateRenderer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/services/mail-template-renderer.service.ts` (new). Test file: `backend/libs/staff/src/services/mail-template-renderer.service.spec.ts`. |
| Classes and methods | MailTemplateRenderer: render |
| What to do | `render`:<br>1. Read the text template of the mail type (staff-invitation or staff-reset); insert who invited, programme name, link, days; every inserted value passes SafeHeaderValue.clean.<br>2. Return subject and body; the link value exists only in memory and is not logged. |
| Depends on | SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/mail-template-renderer.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-BE-04 StaffMailRecordRepository

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/repositories/staff-mail-record/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/staff/src/repositories/staff-mail-record/contract.spec.ts`. |
| Classes and methods | StaffMailRecordRepository: save |
| What to do | `save`:<br>1. Query table staff_mail_record through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, user_id, type, sent_at, result |
| Depends on | StaffMailRecord (ST-STF01-010-BE-05) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/repositories/staff-mail-record/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-BE-05 StaffMailRecord

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/models/staff-mail-record.model.ts` (new). Test file: `backend/libs/staff/src/models/staff-mail-record.model.spec.ts`. |
| Classes and methods | StaffMailRecord: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Table staff_mail_record: id, tenant_id, user_id, type, sent_at, result<br>3. Rule: No link and no body kept |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/staff-mail-record.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-BE-06 CreateStaffMailRecordMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_staff_mail_record.ts` (new). |
| Classes and methods | CreateStaffMailRecordMigration: up, down |
| What to do | `up`:<br>1. Create table staff_mail_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of staff_mail_record: id, tenant_id, user_id, type, sent_at, result<br>`down`: Drop staff_mail_record in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_mail_record.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-BE-07 OutsideAddresses

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/outside-addresses.ts` (extend). Test file: `backend/config/outside-addresses.spec.ts`. |
| Classes and methods | OutsideAddresses: list |
| What to do | `list`:<br>1. Add the target name 'email' with its address read from configuration (the provider is chosen in the HLD, TBD-STF01-01); no address is ever taken from a request or a user (A10).<br>2. OutsideCallClient.call accepts only names on this list. |
| Depends on | OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/config/outside-addresses.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-IN-01 StaffInvitationTemplate

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/resources/email/staff-invitation.txt` (new). Test file: `backend/resources/email/staff-invitation.spec.ts`. |
| Classes and methods | StaffInvitationTemplate: (text: who invited, programme, link, 7 days, what to do if expired) |
| What to do | 1. LLD says: (text: who invited, programme, link, 7 days, what to do if expired)<br>2. Per the LLD slice 10: (text: who invited, programme, link, 7 days, what to do if expired) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/resources/email/staff-invitation.txt` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-010-IN-02 StaffResetTemplate

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/resources/email/staff-reset.txt` (new). Test file: `backend/resources/email/staff-reset.spec.ts`. |
| Classes and methods | StaffResetTemplate: (text: link, 24 hours, ignore if not asked) |
| What to do | 1. LLD says: (text: link, 24 hours, ignore if not asked)<br>2. Per the LLD slice 10: (text: link, 24 hours, ignore if not asked) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-STF01-010. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/resources/email/staff-reset.txt` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-010-BE-01 | AC-US-STF01-010-01, {blue}AC-US-STF01-010-02 | TC-STF01-010-E01, TC-STF01-010-P01, TC-STF01-010-E02, TC-STF01-010-P02 | `backend/libs/staff/src/services/staff-mail-sender.service.ts` | section 6, slice 10 |
| ST-STF01-010-BE-02 | - | - | `backend/libs/staff/src/services/staff-mail-effect.handler.ts` | section 6, slice 10 |
| ST-STF01-010-BE-03 | - | - | `backend/libs/staff/src/services/mail-template-renderer.service.ts` | section 6, slice 10 |
| ST-STF01-010-BE-04 | - | - | `backend/libs/staff/src/repositories/staff-mail-record/contract.ts` | section 6, slice 10 |
| ST-STF01-010-BE-05 | - | - | `backend/libs/staff/src/models/staff-mail-record.model.ts` | section 6, slice 10 |
| ST-STF01-010-BE-06 | - | - | `backend/migrations/YYYYMMDDHHmm_create_staff_mail_record.ts` | section 6, slice 10 |
| ST-STF01-010-BE-07 | - | - | `backend/config/outside-addresses.ts` | section 6, slice 10 |
| ST-STF01-010-IN-01 | - | - | `backend/resources/email/staff-invitation.txt` | section 6, slice 10 |
| ST-STF01-010-IN-02 | - | - | `backend/resources/email/staff-reset.txt` | section 6, slice 10 |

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
| TBD-STF01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
