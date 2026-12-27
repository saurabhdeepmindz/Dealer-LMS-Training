import json, re, subprocess, collections
D = 'D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/'
base = open(D + 'foundation/SECURITY-BASELINE-v0.1.md', encoding='utf-8').read()
rows = []
for ln in base.split('\n'):
    if ln.startswith('| SC-'):
        c = [x.strip() for x in ln.strip().strip('|').split('|')]
        rows.append(c)
yes = [r for r in rows if r[2] == 'Yes']
na = [r for r in rows if r[2] != 'Yes']
assert len(yes) == 62 and len(na) == 1, (len(yes), len(na))
# columns: control, code, applies, behaviour, component, criterion, test, evidence, scope
G = collections.OrderedDict((k, []) for k in ['Access control', 'Input handling and data integrity', 'Session and credentials', 'Audit and logging', 'Configuration and delivery', 'Error handling and output'])
over = {'SC-A02-03': 2, 'SC-A02-07': 2, 'SC-A02-05': 5, 'SC-A02-06': 5, 'SC-A05-04': 5, 'SC-A04-05': 5, 'SC-A02-01': 4, 'SC-A02-02': 4, 'SC-A02-04': 4, 'SC-A03-07': 4, 'SC-A04-03': 4}
names = list(G)
def grp(c):
    if c in over: return names[over[c]]
    p = c.split('-')[1]
    return names[{'A01': 0, 'A03': 1, 'A04': 1, 'A07': 2, 'A08': 1, 'A09': 3}.get(p, 4)]
for r in yes:
    if r[0] in ('SC-A08-01', 'SC-A08-05'): G[names[4]].append(r)
    elif r[0] == 'SC-A08-03': G[names[3]].append(r)
    else: G[grp(r[0])].append(r)
assert sum(len(v) for v in G.values()) == 62
def frd(code, c):
    return {'A01': 'FR-009.2', 'A02': 'FR-009.3', 'A07': 'FR-009.2', 'A09': 'FR-009.4'}.get(code, 'HLD v3 section 11')
def phase(r):
    c = r[0]
    if c in ('SC-A08-07',): return 'Later (outside systems, FR-050)'
    if c == 'SC-A07-08': return 'API in phase 1; sign-in screen in phase 2'
    return 'Phase 1'
B = []
H = lambda t, s: B.append({'t': t, 'text': s})
P = lambda s: B.append({'t': 'p', 'text': s})
T = lambda h, rws, w=None: B.append({'t': 'table', 'headers': h, 'rows': rws, **({'widths': w} if w else {})})
H('h3', 'FRD features in this EPIC')
T(['FRD ID', 'Requirement (summary)', 'Status'], [
 ['FR-009.1', 'No Aadhaar number, no stored face or voice recording, nothing about children; ready for the DPDP rules.', 'Stated'],
 ['FR-009.2', 'Tenant data isolated from other tenants; access by role, with sign-in tokens and role-based access control.', 'Stated'],
 ['{blue}FR-009.3', '{blue}Secrets in a secrets store; data encrypted in transit and at rest.', 'Suggested (to confirm)'],
 ['{blue}FR-009.4', '{blue}Actions by administrators and platform staff on tenant data go to an audit log the tenant administrator can read.', 'Suggested (to confirm)']], [14, 66, 20])
P('Requirements in this EPIC: 4 of 4 for FR-009 (Security, Privacy and Tenant Isolation). The shared controls of the secure coding baseline (HLD v3 section 11) are also built here, so the count of controls is 62 (one control, SC-A07-05 single sign-on, does not apply).')
H('h3', 'Screens in this EPIC')
P('None. This is a platform EPIC: it builds shared controls that every screen and every API call use. Its checks run on the API and the build, not on a screen.')
H('h4', 'Section 1 - EPIC Name'); P('Security Baseline (shared secure-coding controls)')
H('h4', 'Section 2 - Initiative Reference'); P('Dealer-LMS-Training (programme Suraksha Mitra). FRD feature FR-009. Secure coding baseline v0.1 (docs/foundation/SECURITY-BASELINE-v0.1.md). HLD v3 section 11. API rules (docs/openapi/API-RULES-v1.md).')
H('h4', 'Section 3 - Summary')
P('Build once, and early, the controls that every module reuses: who may call what, what the server accepts, how people sign in and stay signed in, what is written to the audit log, how the system is configured and delivered, and how a failure looks to the caller. After this EPIC, a module writes only its own security criteria and reuses these components.')
H('h4', 'Section 4 - Business Context')
P('The tenant (the manufacturer) shares customer data with the platform and expects other tenants never to see it. Customers give a name and a mobile number and expect it to stay private. FR-009.2 and the HLD make isolation, role checks and audit part of every request, not a later add-on. The scope decision of 26 Dec 2026 (baseline section 2): the controls are built in development; role-based access is tested with negative tests; independent testing, penetration testing and certification are out of scope and nothing is claimed.')
H('h4', 'Section 5 - Key Actors')
T(['Actor', 'Role in this EPIC'], [['Deepmindz developers', 'Build the shared components and reuse them'], ['Deepmindz delivery lead', 'Owns the alert contact, the tool choices and the open points G1 to G9'], ['Platform administrator, Tenant administrator, Content owner, Customer', 'Are protected by the controls; the two administrator roles also use the second step (D-12)'], ['Hero MotoCorp (first tenant)', 'Confirms the suggested numbers and decides on independent testing (HQ-09)']], [30, 70])
H('h4', 'Section 6 - High-Level Flow')
P('Every request: edge rules (WAF, rate limit, secure headers) -> sign-in check -> role, tenant and dealer check -> input check (type, length, format, lists) -> action (inside one database transaction, with an outbox for side effects) -> audit entry -> response through one mapper that masks sensitive fields and one error filter that hides internal detail.')
H('h4', 'Section 7 - Pre-requisites')
P('Project scaffold (S14, done) with libs/security, libs/identity, libs/audit, libs/core, libs/database, libs/messaging and apps/file-services present. API contract and rules (S40, done). Secure coding baseline (S13, done). Test data and environments (S15 and the infrastructure).')
H('h4', 'Section 8 - Trigger')
P('Written first and built in the first sprint, before any module that handles a customer or an administrator.')
H('h4', 'Section 9 - Scope')
H('h5', '9a Module'); P('PLT (platform). Reuse by every other module.')
H('h5', '9b Features'); P('FR-009 (all four requirements) and the 62 controls of the baseline, grouped in six areas below.')
H('h5', '9c Class and component inventory')
comp = [l for l in base.split('\n') if l.startswith('| ') and 'Controls it carries' not in l]
i = base.index('## 6. Shared platform components'); j = base.index('## 7. Public routes')
cr = [[x.strip() for x in l.strip().strip('|').split('|')] for l in base[i:j].split('\n') if l.startswith('| ') and not l.startswith('| Component') and not l.startswith('|---')]
T(['Component [security]', 'Where (HLD project structure)', 'Controls it carries', 'State'], [[a, b, c, 'New'] for a, b, c in cr], [30, 28, 32, 10])
P('Names are suggestions; the LLD fixes them. Every class traces to a sub-task later.')
H('h5', '9d Edge cases')
for s in ['An error inside a security check never allows the request (fail closed, SC-A04-05).', 'A role change takes effect at the next request.', 'A refresh value used twice at once: one wins, the other is refused as reuse (SC-A07-09).', 'A side effect (cache clear, mail, session revoke) never happens when its database step is rolled back (SC-A04-07).']:
    B.append({'t': 'ul', 'items': [s]})
H('h4', 'Section 10 - Module / Package Name'); P('PLT, in libs/security, libs/identity, libs/audit, libs/core, libs/database, libs/messaging, apps/file-services, config/, and the pipeline and Terraform settings.')
H('h4', 'Section 11 - Integration Domains')
T(['Integration', 'Status', 'Note'], [['AWS edge (WAF, CloudFront, load balancer)', 'EXTERNAL-CONFIRMED', 'HLD v3 section 7'], ['Key service and Secrets Manager', 'EXTERNAL-CONFIRMED', 'Keys and secrets'], ['CloudWatch logs and alarms', 'EXTERNAL-CONFIRMED', 'Retention and alert owner are open (G3)'], ['Jenkins pipeline and scanners', 'INTERNAL-CONFIRMED', 'Tools suggested, to confirm (G7)'], ['Text-message and e-mail providers', 'EXTERNAL-CONFIRMED', 'Through the outside-call client (SC-A10)'], ['Conversation chat (separate code base)', 'INTERNAL-TBD-Future', 'Assumed interface: signed-in context and tenant settings in, answers out; assistant controls (G9) wait until its code base arrives. Never blocks this EPIC']], [34, 22, 44])
H('h4', 'Section 12 - Acceptance Criteria')
P('One criterion per control, ID `AC-SEC-PLT-nn` (the same numbers as the baseline table). OWASP code is an internal tag. All criteria state behaviour a test can check. Phase 1 unless stated.')
n = 0
for g, lst in G.items():
    H('h5', f'{g} ({len(lst)} controls)')
    rr = []
    for r in lst:
        n += 1
        rr.append([r[5], r[3], r[1], frd(r[1], r[0]), r[6] + '; ' + r[7], phase(r)])
    T(['ID', 'Given / When / Then', 'OWASP', 'Serves', 'Test and evidence', 'Phase'], rr, [9, 44, 6, 11, 22, 8])
assert n == 62
H('h5', 'Not applicable')
P(f'{na[0][0]}: {na[0][2]}.')
H('h4', 'Section 13 - NFRs')
T(['NFR', 'Value', 'Source'], [
 ['Access token life', '{blue}15 minutes, signed token in a secure, http-only, SameSite cookie', 'HLD v3 section 11 [S]'],
 ['Refresh value', '{blue}Used once; reuse ends the whole session family; signing key rotated every 90 days', 'HLD v3 section 11 [S]'],
 ['Customer idle time', '{blue}90 seconds with a 20-second notice; longest session 8 hours', 'HLD v3 section 11 [S]'],
 ['One-time code', '{blue}6 digits, valid 5 minutes, single use, 5 tries, 30 seconds before resend, 5 requests an hour per number', 'HLD v3 section 11 [S]'],
 ['Staff lock-out', '{blue}5 failed attempts lock the account for 15 minutes', 'HLD v3 section 11 [S]'],
 ['Staff password', '{blue}At least 12 characters, not on the common list, argon2id; reset link single use, valid 24 hours', 'HLD v3 section 11 [S]'],
 ['Second step for administrators', '{blue}Authenticator app, Platform and Tenant Administrators (D-12)', 'HLD v3 [S]; G1'],
 ['Log retention', '{blue}90 days', 'Suggested; G3'],
 ['Security rows: access control, sign-in and session, input validation, protection of sensitive data, audit log, secure configuration and dependency checks', '{blue}Built as in section 12; the CR-baseline mark is not used because the contract position is "in scope" (baseline section 2)', 'Secure coding baseline v0.1; no contract security clause in the project folder - Requires Customer Input to confirm'],
 ['Independent security test, certification', 'Out of scope; nothing is claimed', 'Baseline section 2; HQ-09']], [28, 46, 26])
H('h4', 'Section 14 - Business Value'); P('Tenant data stays separate; one set of tested controls instead of one per module; the same evidence (tests, scans, configuration) is available for any later security review that Hero asks for.')
H('h4', 'Section 15 - Integration with Other EPICs')
P('Every other EPIC lists this EPIC here as INTERNAL-CONFIRMED once it exists (INTERNAL-TBD-Future before). It never blocks an EPIC. Dependencies in the other direction: none.')
T(['EPIC', 'What it reuses'], [['All customer EPICs (CUS-01 to 07)', 'Guards, validation, session, audit, error body, rate limits, headers'], ['STF-01 (staff sign-in and roles)', 'Identity, lock-out, password rules, second step, session end'], ['TNT, TEN, CNT EPICs (APIs first)', 'Tenant filter and row-level security, role guard, file checks, audit'], ['INT-01 and INT-02 (later)', 'Signed webhooks, API-key scope, outside-call client']], [36, 64])
H('h4', 'Section 16 - Out of Scope')
for s in ['Independent verification, OWASP testing, penetration testing and certification (HQ-09).', 'Single sign-on (HQ-05; SC-A07-05 not applicable).', 'Security controls for the conversation chat itself, including the prompt-injection check (G9): it comes from a separate code base.', 'Administration screens (phase 2); the controls are built and tested on the APIs first.']:
    B.append({'t': 'ul', 'items': [s]})
H('h4', 'Section 17 - Risks')
T(['Risk', 'Effect', 'Answer'], [['Suggested numbers (times, limits) change after Hero confirms', 'Tests change', 'All numbers read from typed central configuration (SC-A05-07)'], ['Controls built late in a module', 'Rework in every module', 'Built first; module criteria reference these'], ['Tools not yet confirmed (G7)', 'Pipeline gate differs', 'Confirm with the delivery team before the first pipeline run'], ['Contract security clause not seen', 'Scope position may differ', 'Appendix B point P-1; confirm with the contract owner']], [34, 26, 40])
H('h4', 'Appendix A - Traceability (RTM rows)')
T(['FRD ID', 'Source', 'IA workflow', 'Screen', 'EPIC', 'HLD ref', 'Acceptance criteria', 'OWASP', 'User story', 'LLD file', 'Sub-task', 'Test case', 'Sprint'], [
 ['FR-009.1', 'FRD v0.8', '-', '-', 'EPIC-PLT-01', 'HLD v3 s11', 'AC-SEC-PLT-10, 56 (no sensitive data in responses or logs); data minimisation checked in the data model', 'A02', '', '', '', '', ''],
 ['FR-009.2', 'FRD v0.8', '-', '-', 'EPIC-PLT-01', 'HLD v3 s11', 'AC-SEC-PLT-01 to 05, 24, 39 to 46', 'A01, A07', '', '', '', '', ''],
 ['FR-009.3', 'FRD v0.8', '-', '-', 'EPIC-PLT-01', 'HLD v3 s11', 'AC-SEC-PLT-06 to 09, 11, 12, 31', 'A02, A05', '', '', '', '', ''],
 ['FR-009.4', 'FRD v0.8', '-', '-', 'EPIC-PLT-01', 'HLD v3 s11', 'AC-SEC-PLT-47, 50, 55, 58', 'A09, A08', '', '', '', '', '']], None)
H('h4', 'Appendix B - Open Points')
T(['#', 'Point', 'Suggested decision'], [
 ['P-1', 'No contract document with security clauses is in the project folder; the scope position rests on HLD v3 section 11 and the owner answer of 26 Dec 2026.', '{blue}Confirm with the contract owner before the estimate (S07) is written.'],
 ['P-2', 'Baseline G1 to G8 (second step, independent test, log retention and alert owner, record retention, SSO, password validity, tools, threat notes).', '{blue}As suggested in the baseline section 8.'],
 ['P-3', 'G9: no control yet for assistant prompt-injection and output checks. The chat comes from a separate code base.', '{blue}Add a project control when that code base is taken in.'],
 ['P-4', 'The criteria are tagged for phases: administration sign-in second step needs a screen in phase 2.', '{blue}Build and test on the API in phase 1.']
 ], [8, 56, 36])

meta = {"file_stem": "EPIC-PLT-01-security-baseline", "title": "EPIC-PLT-01 Security Baseline", "subtitle": "Dealer-LMS-Training (Suraksha Mitra) - platform EPIC", "colour_note": "Blue text is a suggestion to confirm."}
header = [["EPIC ID", "EPIC-PLT-01"], ["Name", "Security Baseline (shared secure-coding controls)"], ["Module", "PLT (platform)"], ["Version", "0.1 - 27 Dec 2026"], ["Phase", "Phase 1 (first sprint); administration-screen parts in phase 2"], ["Status", "Draft for approval"], ["Screens", "None (platform EPIC)"], ["Criteria", "62 (AC-SEC-PLT-01 to 62); 1 control not applicable"]]
out = D + 'modules/PLT/epics/EPIC-PLT-01-security-baseline/'
json.dump({"meta": meta, "header": header, "blocks": B}, open(out + 'epic.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('blocks', len(B))
