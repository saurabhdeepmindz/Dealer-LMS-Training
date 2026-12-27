"""Builds ToDo/TEAM-DECISIONS-AND-REVIEW-v0.1 (.xlsx, .md) from the curated list below and the Appendix B open points of every epic."""
import json, glob, re, os, sys
sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'ToDo', 'TEAM-DECISIONS-AND-REVIEW-v0.1')
H = ['ID', 'Area', 'Decision needed', 'Facts (where the documents differ)', 'Our recommendation', 'Who decides', 'Blocks', 'Source']
# (id, area, decision, facts, recommendation, who, blocks, source)
KEY = [
('D-01','Customer journey','How many quiz retakes?','The tenant settings screen shows 3; decision K-D21 says unlimited; FR-027.4 makes it a tenant setting.','Make it a tenant setting. Default unlimited (K-D21). Change the screen text "To be confirmed" to the setting.','Hero programme owner','CUS-06, TEN-01 stories','EPIC-CUS-06, EPIC-TEN-01 P-points'),
('D-02','Certificate','What does the certificate serial look like?','Screens show SR-2027-000123; the epic sample shows SM-2026-004217 (HFB-02).','Use <programme prefix>-<year>-<6-digit running number>, one running number per tenant and year, prefix set by the tenant.','Hero programme owner','CUS-07','EPIC-CUS-07 P-1, HFB-02'),
('D-03','Certificate','How is a certificate checked on the public page?','The page checks by serial only; FR-030.2 speaks of a signed code.','Check by serial; the QR on the certificate carries a signed token. Rate-limit the public page and show only the first name and the date.','Hero programme owner + Deepmindz security','CUS-07, INT-01','EPIC-CUS-07 P-2'),
('D-04','Certificate','Is the dealer named on the certificate?','FRD and epic say yes; the screens say the PDF shows only "Issued by".','Show the dealer name (it is the point of the dealer channel).','Hero programme owner','CUS-07','EPIC-CUS-07 P-4'),
('D-05','Quiz','How large is the question bank and how many options does a question have?','Screens show 40 questions with 4 options; the epic says 431 questions with 3 options; the contract text says 4 options.','Ask Hero content team for the real set. Until then design for 3 options as in the epic and make the option count a field of the question.','Hero content team','CUS-06, CNT-02','EPIC-CUS-06, EPIC-CNT-02 P-1/P-3'),
('D-06','Quiz','Show right or wrong after each answer?','The screen idea conflicts with "the answer key is never sent before submit"; the contract has no operation for it.','No per-answer feedback in the first release. Show the result at submit. Keep the key on the server.','Hero programme owner + Deepmindz','CUS-06','EPIC-CUS-06'),
('D-07','Registration','Pause after wrong code tries, and how many new codes?','Screens: 15 minutes pause after 5 wrong tries, "3 new codes today". Epic and contract: 5 requests an hour. No customer pause time in the HLD.','Keep the 15-minute pause; use 5 code requests an hour (baseline); put both in the central security numbers.','Deepmindz security','CUS-01','EPIC-CUS-01 P-1'),
('D-08','Consent','Where is consent recorded and how does a customer withdraw it?','No screen for withdrawal; the record holder is open (Q-009); the retention period is open.','Platform keeps the consent record per tenant. Add "Withdraw my consent" to the customer menu and an operation now; screen later.','Hero legal / data protection contact','CUS-01, CUS-02','Q-009, EPIC-CUS-01 TBD-CUS01-02'),
('D-09','Tenant lifecycle','When is a tenant\'s data deleted after offboarding?','FRD says deleted at once; HLD says after 90 days; the offboarded page says "removed".','90 days grace, then deletion; reword the FRD and the page. Show the deletion date.','Deepmindz + Hero legal','TNT-01','EPIC-TNT-01 P-1/P-2, Q-020'),
('D-10','Staff access','Password length and second step for staff','Screens say 8 characters; HLD and contract say 12. Second step (D-12) is drawn as one page.','12 characters minimum. Second step on for platform and tenant administrators; off for content owners at first.','Deepmindz security','STF-01','EPIC-STF-01 P-1/P-2'),
('D-11','Staff access','Lock-out wording and unlock','The lock message tells that the account exists; "a tenant administrator can unlock it sooner" has no operation.','Use one generic message for every sign-in failure; add an unlock operation for tenant administrators.','Deepmindz security','STF-01','EPIC-STF-01 P-3/P-4'),
('D-12','Staff access','Which staff roles exist and who creates a platform administrator?','FRD lists five roles; the screens show two. No operation creates a platform administrator.','Keep the five FRD roles. Create the first platform administrator by a controlled script, not a screen.','Deepmindz','STF-01','EPIC-STF-01'),
('D-13','Content','One status flow for lessons, answers and questions','Lessons: draft / in review / published; answers: Draft, In review, Published (screen) or Draft, In review, Approved, Retired (epic) (C-D2).','Use Draft, In review, Published, Retired everywhere; "Approved" is the step into Published.','Hero content team','CNT-01..03','EPIC-CNT-01, EPIC-CNT-03 P-8, C-D2'),
('D-14','Content','Who approves an answer created from the unanswered-questions list?','Not agreed.','The content owner approves; the tenant administrator can review and comment.','Hero programme owner','CNT-03, DLR-01','EPIC-CNT-03'),
('D-15','Content','How many approved answers at launch?','Screens say about 50 expected; the epic says 150.','Launch with at least 50 reviewed answers; plan 150 within the pilot. Show progress on the page.','Hero content team','CNT-03','EPIC-CNT-03 P-points'),
('D-16','Content','Limits for answer videos and pictures','Videos: 36 to 60 seconds and 200 MB on screen, 50 MB in the epic, 3 to 6 MB in the HLD. Pictures: 2 MB on screen, 5 MB in the epic; 150 or 400 pixels minimum.','Videos 30 to 60 seconds, 50 MB. Pictures 5 MB, 400 pixels. Update screens.','Deepmindz + Hero content team','CNT-01, CNT-04','EPIC-CNT-01, EPIC-CNT-04'),
('D-17','Limits','What happens at 100 percent of a limit and what does "0" mean?','Not stated. Screen hint "0 means none" is ambiguous.','At 100 percent: new use is refused with a clear message and the tenant can send a limit request (API-SET-09). "0" means the feature is switched off, never unlimited.','Deepmindz','TNT-02','EPIC-TNT-02 P-6'),
('D-18','Reports','Which reports are in the first release?','FR-043 reports, trends, pilot-against-control comparison and WhatsApp summaries have no screen or operation.','First release: dashboard, customer list and certificates register. Pilot-against-control in phase 2. WhatsApp summaries later phase.','Hero programme owner','TEN-03','EPIC-TEN-03'),
('D-19','Rewards','Where can a coupon be redeemed, and may dealers define coupons?','Q-002 open; the setting "dealers may define coupons" is missing from the settings contract.','Tenant coupons: any dealer of the tenant. Dealer coupons: that dealer only. Add the setting to API-SET-03/04.','Hero programme owner','RWD-01','EPIC-RWD-01 P-2/P-8, Q-002'),
('D-20','Rewards','How does the platform reach the loyalty system (Q-005)?','Service or file not decided; the signed callback in a story is a suggestion.','Service call (signed) first, file import as fallback.','Hero IT + Deepmindz','RWD-01, INT-02','Q-005'),
('D-21','Dealer','Dealer score: formula and recognition (Q-017)','Open.','Tenant-set weights that add up to 100, computed after month end; recognition decided by the programme owner.','Hero programme owner','DLR-01','Q-017'),
('D-22','Import','Customer ID file: how rows match customers, format, limits','FRD matches by Customer ID, but the platform creates that ID at registration; no format or size given.','Match on phone number plus dealer code; CSV, 5 MB, 50,000 rows; refuse only bad rows; allow a repeated file; keep the file 30 days and the history 12 months.','Hero IT + Deepmindz','INT-02','EPIC-INT-02 P-6..P-10'),
('D-23','Public API','Keys, limits, versions and reference page','FR-049.5 wants an interactive page; the baseline says production serves no documentation page. Numbers are our suggestions.','Offline reference page plus the contract file. 60 calls a minute per key; each version supported 12 months with 6 months notice; webhooks 5 tries over about 24 hours.','Deepmindz + Hero IT','INT-01','EPIC-INT-01 P-3/P-4/P-7'),
('D-24','Release','First release has no administration screens','Go-live is 4 January 2027; administration screens are built after 10 January (owner decision).','Confirm with Hero that the first release is customer-only; Deepmindz loads content and settings through the import and the API.','Hero programme owner','PLT-02, all admin epics','EPIC-PLT-02 P-7'),
('D-25','Wording','Programme and assistant names in documents ("Suraksha Mitra", "Mitra")','They come from the screens and appear in the story text.','Keep them; they are the tenant\'s own names. Documents say "the tenant" elsewhere.','Hero programme owner','all stories','stories'),
('D-26','Assistant','Languages: is Hinglish a language?','Contract languages do not include Hinglish; a tenant setting mentions it.','Add Hinglish to the contract; text and voice follow the customer\'s language choice.','Hero programme owner','CUS-04, CUS-05, TEN-01','EPIC-CUS-05 P-2'),
('D-27','Assistant','Prompt-injection control for the chat (G9)','The chat is a separate code base.','Write it into the chat interface requirements and test it at the interface; do not build it here.','Deepmindz security','CUS-05','G9'),
('D-28','Scope','Front-end stories in the chat window epic and the guide card owner','CUS-04 makes the Ask button, window and card part of this project; the guide card is also claimed by the chat.','Keep the 7 front-end stories (platform side). Give the guide card to CUS-04; the chat only fills its text.','Deepmindz','CUS-04','US-CUS04'),
('E-01','Contract','Approve a contract change request for missing operations','Missing: rewards, dealer dashboard, API keys and webhooks, connectors, file import, staff sign-in set, audit read, vehicle models, lesson reorder, kiosk registration, and more (about 150 assumed interfaces marked TBD-Future).','Approve one change batch for the OpenAPI contract v1.1; build the phase 1 customer and staff operations first.','Deepmindz architect','all','TBD-Future list in the stories'),
('E-02','Contract','Fix fields in existing operations','Password min length 12 against 8; answer id and fallback flag missing from the chat answer; API-ACC-02 has no name; API-SET-09 has no requested value; quiz option ids string against position; limit and period fields.','Fix them in contract v1.1 together with E-01.','Deepmindz architect','CUS-01, CUS-05, STF-01, TNT-02','stories gap lists'),
('E-03','Structure','Add folders for guards, pipes, filters, decorators to the project structure (v0.7)','Rule B2 lists no such folders; the platform security classes need them.','Yes, add as structure v0.7 and update the scaffold check.','Deepmindz architect','all LLDs','LLD-EPIC-PLT-01 P-1'),
('E-04','Dependencies','Wrap the scaffold\'s first-party packages (throttler, resilience, idempotency, outbox, locks)?','They overlap with the platform classes.','Wrap them behind the platform class names; decide at dependency review.','Deepmindz architect','all LLDs','LLD-EPIC-PLT-01 P-2'),
('E-05','Platform','Tenant on a public route (before sign-in)','Needs a resolver; no owner.','PLT-02 provides a TenantResolverPort from the host name; tests set it directly.','Deepmindz architect','CUS-01, INT-01','LLD-EPIC-PLT-01 P-9'),
('E-06','Ownership','Who owns the progress operations (API-PRG-02, 04)?','CUS-02 and CUS-03 both list them.','CUS-02 owns them; CUS-03 adds the skip and unlock rules.','Deepmindz architect','CUS-02, CUS-03','stories CUS-02/03'),
('E-07','Hosting','FR-008.2 says "serverless"; the HLD chose containers','Words differ.','Reword the FRD: "managed cloud services without servers to patch".','Deepmindz + Hero IT','PLT-02','EPIC-PLT-02 P-1'),
('E-08','Estimate','Run the estimate (S07) after the LLDs','Story hours use a placeholder rate.','Run the estimate once sub-tasks exist; switch the stories to "workbook" mode then.','Deepmindz delivery lead','S07','sizing note'),
('E-09','Skill','Allow contracts owned by another epic in the stories checker; add a phase field','The checker rejects `uses` of external contracts; the renderer ignores `phase`.','Yes, make both a v1.5 change of create-user-stories.','Deepmindz delivery lead','S17 upkeep','pilot notes'),
]

LLDK = [
('L-01','Structure','Add folders guards, pipes, filters, interceptors, decorators, plus libs for reports, loyalty and integrations (structure v0.7)','Rule B2 lists no such folders; stories name libraries that do not exist (libs/platform, apps/jobs, libs/api-keys, libs/connectors and others). The LLDs map them to existing libraries.','Approve structure v0.7 with these folders and libs/integrations, libs/reports, libs/loyalty; keep the mapping table in each LLD.','Deepmindz architect','all LLDs','LLD PLT-01 P-1, INT, RWD, DLR'),
('L-02','Platform classes','Add missing classes to the platform register','FieldCipher, CsvCellEncoder, FreeTextMasker, DealerScopeFilter, SecretsStorePort.read, FileStore.adopt, ArchiveReader, VideoProbePort/VideoTranscodePort, TransactionHelper that joins an open transaction, SessionEnd for a whole tenant, platform scope for TenantContext, SecondStepCheck window rule, SessionCookieWriter.writeNamed.','Add all to the PLT-01 register as one change; each was written once by one epic.','Deepmindz architect','all LLDs','"platform class missing" lists'),
('L-03','Platform','Order of guards at start-up','TenantOpenGuard (PLT-02) must run after SessionGuard and before RouteGuard in SecureBootstrap.apply.','Add it in that place.','Deepmindz architect','PLT-01, PLT-02','LLD PLT-02'),
('L-04','Tenant','Tenant status values','PLT-02 uses created, configured, open, suspended, offboarded; the TNT-01 stories use Active, Suspended, Offboarded.','Use the five PLT-02 values; TNT-01 owns the enum; CreateTenantService calls TenantReadiness.assertCanOpen before opening.','Deepmindz architect','PLT-02, TNT-01','LLD TNT-01 P-10/P-11'),
('L-05','Layering','Ports implemented in higher libraries','Content cannot implement ports of assistant, learning, assessment and reports libraries (rule B3): QuestionReaderPort, GoLiveContentReaderPort, AuditedVerdictReaderPort, ApprovedQuestionSourcePort, AnswerVideoSourcePort, VehicleModelSourcePort.','Content gives read services; the adapters live in the higher library.','Deepmindz architect','CNT-01..04','LLD CNT-01..04'),
('L-06','Front end','Who owns the console shell set (ConsoleShell, SideMenu, TopBar, Pill, ConfirmDialog, StateMessage)?','Nine admin LLDs use local copies; nobody owns it.','STF-01 owns the shared console components; epics cite them.','Deepmindz architect','all phase 2 screens','LLD STF-01 P-2'),
('L-07','Chat','Provider key reading and who owns the chat adapters','KeyServicePort.getKey (CUS-04) against SecretsStorePort (INT-02); CUS-05 owns the four adapter classes CUS-04 also names; INT-02 has a speech adapter and an answer adapter with no port.','getKey delegates to the secrets store; CUS-05 keeps SpeechAdapter as the port wrapper; drop AnswerProviderAdapter (the chat code base owns it).','Deepmindz architect','CUS-04, CUS-05, INT-02','LLD CUS-05 P-11, INT-02'),
('L-08','Events','Events other epics need','stage.completed and certificate-issued events are called by RWD-01 and INT-01 webhooks; CUS-03 StageCompletionService writes only an audit entry; assistant-settings.changed is not published by TEN-01.','Add an outbox event in StageCompletionService.complete, CertificateIssueService.issueIfEligible and AssistantSettingsService.save; one publisher class for webhooks.','Deepmindz architect','RWD-01, INT-01, CNT-03','LLD RWD-01, INT-01, CNT-03'),
('L-09','Missing methods','Small additions to other epics','TEN-02 dealer count by size; CUS-01 customer count by tenant and by dealer; TNT-01 list-active tenants and imports-enabled setting and base address; INT-01 revokeAllForTenant; TEN-01 default-programme port, "dealers may define coupons" field, content readiness merger; CNT-01 file address for a customer; CNT-03 pass-on mark.','Add them to the owner LLDs when the sub-tasks are written (S19).','Deepmindz architect','S19','alignment conflicts'),
('L-10','Certificates','Status names and public-check answer after revocation','TEN-03: Valid/Revoked and "not valid"; CUS-07: issued/revoked and "not found".','Use issued and revoked; the public page shows "not valid" for a revoked certificate.','Hero programme owner + Deepmindz','TEN-03, CUS-07','alignment conflicts'),
('L-11','Reports','One export job table','DLR-01 export_job and TEN-03 report_export_job.','Merge into one table with a kind column.','Deepmindz architect','DLR-01, TEN-03','LLD TEN-03'),
('L-12','Progress rules','"Later save wins" against the tip transition rule (seen to skipped refused)','CUS-02 and CUS-03 overlap.','Keep the tip rule for tips; "later wins" only for lesson position.','Deepmindz architect','CUS-02, CUS-03','LLD CUS-02 P-11'),
('L-13','Rewards','Coupon issue limit reached','The tier grant stays, a shortfall is recorded and the administrator told; conflicts with "no grant without a coupon".','Keep the grant and record the shortfall (the customer should not lose a reward).','Hero programme owner','RWD-01','LLD RWD-01'),
('L-14','Dependencies','Notification service (e-mail to staff) has no owner','Used by TNT-01, STF-01 (invitations, resets).','Name it as a platform epic in PLT-02 with a stand-in; pick the provider at dependency review.','Deepmindz architect','STF-01, TNT-01','TBD-STF01-01'),
]
REVIEW = [
('R-01','Epics (all 23)','Business analyst of the customer team','Read section 12 criteria and Appendix B of each epic; confirm or change the suggested answer of each open point (sheet "Epic open points").','Site: Epics, user stories and modules'),
('R-02','Screens against epics','Design / UX reviewer','Look at the mismatch lists in the story sets (screen wording, missing states, fields). Decide: change the screen or the epic.','Stories pages, section "gaps"'),
('R-03','User stories (23 sets)','Test lead and developers','Check slicing (Frontend / Backend / Integration), contracts and sizes; check each story\'s test plan is testable.','Stories pages'),
('R-04','Security criteria','Deepmindz security reviewer','Confirm the 213+ security criteria and the numbers (lock-out, retries, limits, retention).','Epic Appendix B, EPIC-PLT-01'),
('R-05','Epic LLDs','Architects','Confirm class names, folders, build order and the platform class register; answer the "platform class missing" requests.','LLD pages (when finished)'),
('R-06','API contract changes','Deepmindz architect','Review the change batch (E-01, E-02) before contract v1.1.','OpenAPI section'),
('R-07','Hero decisions','Hero programme owner','Answer D-01 to D-28; mark each Accepted / Changed.','This file, sheet "Key decisions"'),
]
rows = []
for f in sorted(glob.glob(os.path.join(ROOT, 'docs/modules/*/epics/EPIC-*/epic.json'))):
    d = json.load(open(f, encoding='utf-8')); b = d['blocks']; eid = re.search(r'(EPIC-[A-Z]+-\d\d)', f).group(1)
    for i, x in enumerate(b):
        if x.get('t') == 'h4' and 'Appendix B' in x.get('text', ''):
            for r in b[i+1]['rows']:
                cl = lambda s: re.sub(r'\{/?blue\}', '', str(s)).strip()
                rows.append((f'{eid}/{r[0]}', eid, cl(r[1]), cl(r[2])))
if '--md' in sys.argv or True:
    from openpyxl import Workbook
    from openpyxl.styles import Font, Alignment, PatternFill
    wb = Workbook(); ws = wb.active; ws.title = 'Key decisions'
    def sheet(ws, head, data, widths):
        ws.append(head)
        for c in ws[1]: c.font = Font(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor='00646B'); c.alignment = Alignment(wrap_text=True, vertical='top')
        for r in data: ws.append(list(r))
        for i, w in enumerate(widths): ws.column_dimensions[chr(65+i)].width = w
        for row in ws.iter_rows(min_row=2):
            for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
        ws.freeze_panes = 'A2'
    sheet(ws, H + ['Team decision (Accepted / Changed)', 'Team comment'], [k + ('', '') for k in KEY + LLDK], [7, 16, 36, 50, 50, 22, 18, 24, 20, 30])
    ws2 = wb.create_sheet('Review points'); sheet(ws2, ['ID', 'What to review', 'Who', 'What to check', 'Where', 'Done (date)', 'Feedback'], [r + ('', '') for r in REVIEW], [7, 24, 30, 70, 30, 12, 40])
    ws3 = wb.create_sheet('Epic open points'); sheet(ws3, ['ID', 'Epic', 'Gap or conflict', 'Our recommendation (from the epic)', 'Team decision (Accepted / Changed)', 'Team comment'], [r + ('', '') for r in rows], [18, 14, 70, 60, 22, 30])
    lrows = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'docs/modules/*/lld/EPIC-*/LLD-*.md'))):
        t = open(f, encoding='utf-8').read(); e = re.search(r'(EPIC-[A-Z]+-\d\d)', f).group(1)
        m = re.search(r'^## 11\. Open points.*?(?=^## 12)', t, re.S | re.M)
        if not m: continue
        for ln in m.group(0).splitlines():
            c = [x.strip() for x in ln.strip().strip('|').split('|')]
            if len(c) >= 3 and re.match(r'P-\d+', c[0]): lrows.append((f'{e}/{c[0]}', e, re.sub(r'\{/?blue\}', '', c[1]), re.sub(r'\{/?blue\}', '', c[2]), '', ''))
    ws4 = wb.create_sheet('LLD open points'); sheet(ws4, ['ID', 'Epic', 'Point', 'Our recommendation (from the LLD)', 'Team decision (Accepted / Changed)', 'Team comment'], lrows, [18, 14, 70, 60, 22, 30])
    wb.save(OUT + '.xlsx')
md = ['# Decisions and review points for the team - v0.1 (28 Dec 2026)', '',
      'Written for: the Deepmindz delivery lead and the customer\'s programme owner. Each decision has our recommendation; the team marks Accepted or Changed. The same list, with columns for the answer, is in `TEAM-DECISIONS-AND-REVIEW-v0.1.xlsx`; all open points of the 23 epics are in its third sheet.', '',
      f'Counts: {len(KEY)} + {len(LLDK)} key decisions, {len(REVIEW)} review points, {len(rows)} epic open points.', '', '## Key decisions', '',
      '| ID | Area | Decision needed | Facts | Our recommendation | Who decides | Blocks |', '|---|---|---|---|---|---|---|']
for k in KEY + LLDK: md.append('| ' + ' | '.join(x.replace('|', '/') for x in k[:7]) + ' |')
md += ['', '## Review points', '', '| ID | What to review | Who | What to check | Where |', '|---|---|---|---|---|']
for r in REVIEW: md.append('| ' + ' | '.join(r) + ' |')
md += ['', '## Epic open points', '', f'All {len(rows)} open points of the 23 epics (Appendix B of each epic), with the recommendation written in the epic, are in the third sheet of the workbook.', '',
       'The open points of the 23 epic LLDs (section 11 of each) are in the fourth sheet, "LLD open points". Key decisions L-01 to L-14 come from them.']
open(OUT + '.md', 'w', encoding='utf-8').write('\n'.join(md) + '\n')
print(len(KEY), len(REVIEW), len(rows))
