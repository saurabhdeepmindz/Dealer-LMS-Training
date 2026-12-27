"""Stage 2 (Session 05): landscape, System Overview, Information Architecture per role, workflows with swimlanes, dashboards.
apply(m, SEC) is called by build.py before the master is saved. Section numbers in specs are the pre-renumber ones (SEC[fr])."""
import os
S5 = 'Tue, 15 Dec 2026, 14:00 IST'


def apply(m, SEC):
    st = m.structure()
    sec = lambda fr: f'Section {SEC[fr]}'
    m.add_session({'id': '05', 'kind': 'document', 'date': S5, 'meeting_date': S5, 'span': 'Information architecture, System Overview and workflows drawn',
                   'source': 'Drawn from the feature list (Sessions 01 to 04) by Deepmindz presales', 'speakers': 'Deepmindz presales'})
    m.meta['client_queries_file'] = 'downloads/DealerLMSTraining_Queries_for_Hero.xlsx'
    st['visual_pages']['base_url'] = 'visuals'
    st['visual_pages']['frd_url'] = '../DealerLMS_FRD-' + os.environ.get('FRD_VER', 'v1') + '.html'
    st['workflow_pages'] = {'base_url': 'workflows', 'pages': {}}
    st['codes'] = [
        {'code': 'M1', 'kind': 'Master', 'meaning': 'Tenant record, hierarchy and state'}, {'code': 'M2', 'kind': 'Master', 'meaning': 'Tenant settings, limits and model and avatar mapping'},
        {'code': 'M3', 'kind': 'Master', 'meaning': 'Dealers and groups'}, {'code': 'M4', 'kind': 'Master', 'meaning': 'Customers (from the customer file) and their consent'},
        {'code': 'M5', 'kind': 'Master', 'meaning': 'Learning content, approved answers and vehicle data'}, {'code': 'M6', 'kind': 'Master', 'meaning': 'Reward tiers and coupon definitions'},
        {'code': 'M7', 'kind': 'Master', 'meaning': 'Users, API keys and connector settings'},
        {'code': 'T1', 'kind': 'Transaction', 'meaning': 'Customer sessions, progress and scores'}, {'code': 'T2', 'kind': 'Transaction', 'meaning': 'Coupons issued and redeemed'},
        {'code': 'T3', 'kind': 'Transaction', 'meaning': 'Usage counts'}, {'code': 'T4', 'kind': 'Transaction', 'meaning': 'Audit log and unanswered questions'},
        {'code': 'X1', 'kind': 'External', 'meaning': 'Text message service'}, {'code': 'X2', 'kind': 'External', 'meaning': 'WhatsApp channel'},
        {'code': 'X3', 'kind': 'External', 'meaning': 'Loyalty programme (Hero GoodLife)'}, {'code': 'X4', 'kind': 'External', 'meaning': 'Speech and answer services'},
        {'code': 'X5', 'kind': 'External', 'meaning': 'Third-party learning system'}, {'code': 'X6', 'kind': 'External', 'meaning': 'Tenant daily customer file'}]
    st['external_systems'] = [
        {'system': 'Text message service', 'direction': 'Out (one-time codes)', 'workflows': ['W5'], 'integrated': ['IBW2'], 'dependency': 'Tenant provides the provider (Q-003)'},
        {'system': 'WhatsApp channel', 'direction': 'Out (certificate, summaries)', 'workflows': ['W8', 'W16'], 'integrated': ['IBW2'], 'dependency': 'Tenant provides the channel (Q-004)'},
        {'system': 'Loyalty programme (Hero GoodLife)', 'direction': 'Out (points credit)', 'workflows': ['W9'], 'integrated': ['IBW2'], 'dependency': 'Access to be agreed (Q-005)'},
        {'system': 'Tenant daily customer file', 'direction': 'In (daily)', 'workflows': ['W14'], 'integrated': ['IBW1'], 'dependency': 'Default layout (Q-006)'},
        {'system': 'Third-party learning system', 'direction': 'Both ways (public API, later)', 'workflows': ['W15'], 'integrated': [], 'dependency': 'Opened later (OI-003)'}]

    # ------------------------------------------------------------ visuals
    m.add_item('visuals', {'id': 'V01', 'kind': 'landscape', 'title': 'Functional landscape',
        'purpose': 'The modules of Dealer-LMS-Training in their bands, with their scope.',
        'spec': {'taglines': {'M001': 'tenants, dealers, settings, avatar mapping, rollout', 'M002': 'sign-in, kiosk logout, progress, roles', 'M003': 'tips, helmet, vehicle, hazards',
                              'M004': 'avatar, ask anything, speech', 'M005': 'quiz, hazard check, certificate', 'M006': 'tiers, coupons, redeem, points',
                              'M007': 'funnel, coupons, safety score', 'M008': 'all dealers, reports', 'M009': 'content, answers, approval', 'M010': 'API, webhooks, connectors, file'},
                 'tags': {'M010': 'PUBLIC LATER'},
                 'caption': 'The platform and tenancy band sets up the manufacturer and its dealers; the customer journey is what the rider sees; dealer and tenant operations is how dealers and the manufacturer follow results and manage content; integration is how other systems and services plug in.'}}, status='analyst')

    m.add_item('visuals', {'id': 'V02', 'kind': 'concept', 'title': 'How a customer visit becomes progress, a certificate and a coupon',
        'purpose': 'What goes in, what the platform works out from it, and where the results go.', 'fr_ids': ['FR-011.1', 'FR-022.1', 'FR-029.1', 'FR-030.1', 'FR-035.1'],
        'spec': {'columns': [
            {'title': 'What comes in', 'items': [
                {'id': 'cid', 'title': 'Mobile number and one-time code', 'lines': ['the customer signs in']},
                {'id': 'file', 'title': 'Dealer QR code', 'lines': ['links the customer to the dealer']},
                {'id': 'cfg', 'title': 'Manufacturer settings', 'lines': ['modules, pass marks, rewards']}]},
            {'title': 'What the customer does', 'tone': 'warn', 'items': [
                {'id': 'learn', 'title': 'Learn', 'style': 'key', 'lines': ['Awareness and Education modules']},
                {'id': 'ask', 'title': 'Ask the assistant', 'lines': ['approved answers, then the fallback']},
                {'id': 'asm', 'title': 'Assess', 'style': 'key', 'lines': ['quiz']}]},
            {'title': 'What the platform works out', 'tone': 'formula', 'items': [
                {'id': 'prog', 'title': 'Progress and scores', 'style': 'formula', 'lines': ['kept against the Customer ID']},
                {'id': 'tier', 'title': 'Reward tier earned (later)', 'style': 'formula', 'lines': ['once per customer per tier']},
                {'id': 'cert', 'title': 'Certificate (coupon later)', 'style': 'formula', 'lines': ['signed code']}]},
            {'title': 'Where it goes', 'tone': 'good', 'items': [
                {'id': 'wa', 'title': 'Customer share and download', 'lines': ['certificate, summaries']},
                {'id': 'loy', 'title': 'Loyalty programme', 'lines': ['points credited']},
                {'id': 'dash', 'title': 'Dealer and tenant dashboards', 'lines': ['funnel, scores, redemptions']}]}],
            'flows': [{'from': 'cid', 'to': 'learn'}, {'from': 'file', 'to': 'learn'}, {'from': 'cfg', 'to': 'asm'}, {'from': 'learn', 'to': 'prog'}, {'from': 'ask', 'to': 'prog', 'dashed': True},
                      {'from': 'asm', 'to': 'prog'}, {'from': 'prog', 'to': 'tier'}, {'from': 'tier', 'to': 'cert'}, {'from': 'cert', 'to': 'wa'}, {'from': 'tier', 'to': 'loy'}, {'from': 'prog', 'to': 'dash'}],
            'notes': [{'n': 1, 'on': 'prog', 'title': 'Progress follows the customer', 'text': 'Progress belongs to the Customer ID, so it is the same on the kiosk and on the phone (FR-013.1).'},
                      {'n': 2, 'on': 'tier', 'title': 'Rewards are defined by the manufacturer', 'text': 'What each tier gives is set by the tenant (FR-033.2).'},
                      {'n': 3, 'on': 'cert', 'title': 'Issued by the platform only', 'text': 'The certificate and coupon carry a signed code (FR-030.2, FR-035.2).'}]}}, status='analyst')

    m.add_item('visuals', {'id': 'V03', 'kind': 'ecosystem', 'title': 'Dealer-LMS-Training ecosystem - who takes part and how they interact',
        'purpose': 'A logical view, not a workflow: each numbered arrow is an interaction between two parties.', 'fr_ids': ['FR-001.1', 'FR-011.1', 'FR-036.1', 'FR-049.1'],
        'spec': {'zones': [
            {'id': 'zc', 'slot': 'left', 'tone': 'demand', 'title': 'Customers', 'parties': [{'id': 'cust', 'title': 'Customer (A6)', 'lines': ['kiosk at a large dealer, phone by poster']}]},
            {'id': 'zs', 'slot': 'top', 'tone': 'operator', 'title': 'Manufacturer and dealers (sign in)', 'layout': 'row', 'parties': [
                {'id': 'tad', 'title': 'Tenant Administrator (A2)', 'lines': ['dealers, settings, rewards, reports']}, {'id': 'cow', 'title': 'Content Owner (A3)', 'lines': ['approves content']},
                {'id': 'dea', 'title': 'Dealer Administrator and Staff (A4, A5)', 'lines': ['redeem coupons, see figures']}]},
            {'id': 'zp', 'slot': 'center', 'tone': 'platform', 'title': 'Dealer-LMS-Training (platform owner: Deepmindz)', 'parties': [
                {'id': 'plat', 'title': 'Platform Administrator (A1)', 'lines': ['tenants, limits, model and avatar mapping']},
                {'id': 'core', 'title': 'Learning, assistant, assessment, rewards', 'lines': ['one installation, many tenants, data kept apart']},
                {'id': 'api', 'title': 'Public API', 'lines': ['documented, versioned, per tenant'], 'dashed': True}]},
            {'id': 'zx', 'slot': 'right', 'tone': 'external', 'title': 'Connected services', 'parties': [
                {'id': 'sms', 'title': 'Text message service', 'lines': ['one-time codes']}, {'id': 'wa', 'title': 'WhatsApp channel', 'lines': ['certificate, summaries']},
                {'id': 'loy', 'title': 'Loyalty programme', 'lines': ['points']}, {'id': 'tp', 'title': 'Third-party learning systems (A7)', 'lines': ['later'], 'dashed': True}]}],
            'interactions': [
                {'n': 1, 'from': 'plat', 'to': 'tad', 'label': 'sets up tenant', 'text': 'The platform administrator creates the tenant and invites its first administrator (FR-001.2).'},
                {'n': 2, 'from': 'tad', 'to': 'core', 'label': 'configures', 'text': 'The tenant administrator adds dealers and sets names, modules, pass marks and rewards (FR-003, FR-004, FR-033).'},
                {'n': 3, 'from': 'cow', 'to': 'core', 'label': 'approves content', 'text': 'The content owner approves learning content and answers before customers see them (FR-048.1).'},
                {'n': 4, 'from': 'cust', 'to': 'core', 'label': 'learns and is assessed', 'text': 'The customer signs in and uses the modules, the assistant and the assessment (FR-011, FR-022).'},
                {'n': 5, 'from': 'core', 'to': 'sms', 'label': 'one-time code', 'text': 'A code is sent by text message at sign-in (FR-011.1).'},
                {'n': 6, 'from': 'core', 'to': 'wa', 'label': 'certificate', 'text': 'The certificate and summaries go to the customer through WhatsApp (FR-031.1).'},
                {'n': 7, 'from': 'core', 'to': 'loy', 'label': 'credits points', 'text': 'Points rewards are credited to the loyalty programme (FR-037.1).'},
                {'n': 8, 'from': 'dea', 'to': 'core', 'label': 'redeems coupons', 'text': 'Dealer staff redeem the customer\'s coupon once (FR-036.1).'},
                {'n': 9, 'from': 'tp', 'to': 'api', 'label': 'calls API', 'dashed': True, 'text': 'Other learning systems use the platform through the API, opened later (FR-049.2).'}]}}, status='analyst')

    m.add_item('visuals', {'id': 'V04', 'kind': 'statechart', 'title': 'State machine of a coupon (UML)',
        'purpose': 'The states a coupon passes through from earning to use or expiry.', 'fr_ids': ['FR-035.1', 'FR-035.3', 'FR-036.2'],
        'spec': {'object': 'Coupon', 'context': 'one coupon of one customer', 'grid': {'col_w': 400, 'row_h': 220},
            'pseudo': [{'id': 'i0', 'type': 'initial', 'col': 0, 'row': 0, 'dx': 60}, {'id': 'f0', 'type': 'final', 'col': 4, 'row': 0, 'dx': -40}],
            'states': [
                {'id': 'issued', 'name': 'Valid', 'col': 1, 'row': 0, 'tone': 'good', 'acts': ['entry / signed code issued by the platform']},
                {'id': 'used', 'name': 'Redeemed', 'col': 3, 'row': 0, 'tone': 'good', 'acts': ['entry / recorded with dealer and staff member']},
                {'id': 'exp', 'name': 'Expired', 'col': 2, 'row': 1, 'tone': 'bad', 'acts': ['entry / refused at redemption']}],
            'transitions': [
                {'from': 'i0', 'to': 'issued', 'label': 'tier earned'},
                {'from': 'issued', 'to': 'used', 'label': 'redeem [code genuine, valid at this dealer]'},
                {'from': 'issued', 'to': 'exp', 'label': 'validity period ends', 'sides': ['b', 'l']},
                {'from': 'used', 'to': 'f0'}, {'from': 'exp', 'to': 'f0', 'sides': ['r', 'b']}],
            'notes': [{'n': 1, 'on': 'issued', 'text': 'Issued once per customer per tier, with a signed code (FR-035.1, FR-035.2).'},
                      {'n': 2, 'on': 'used', 'text': 'A coupon can be redeemed only once, even if two dealers try at once (FR-036.3).'}],
            'plain': [{'state': 'Valid', 'text': 'The customer holds a coupon that can be used before it expires.'}, {'state': 'Redeemed', 'text': 'The dealer has used it; it cannot be used again.'},
                      {'state': 'Expired', 'text': 'The validity period ended before it was used.'}]}}, status='analyst')

    # ------------------------------------------------------------ information architecture per role
    def scr(name, funcs, frs, sid, status='Assumed - confirm'):
        return {'name': name, 'status': status, 'functions': funcs, 'frd': [f'{sec(frs[0])}' + (' - ' + ', '.join(frs[1:]) if len(frs) > 1 else '')],
                'screen': [f'{sid} {name}', 'Screen - not shown (to be designed)']}
    IA = {
        'A1': dict(vid='V05', label='IA 01 - Platform Administrator', landing='Tenant List and Create Tenant', ov='Deepmindz staff set up and run the tenants.', n='3 screens: S01-S03',
                   spec={'login': 'Staff Login (user name and password)', 'dashboard': {'title': 'Tenant List', 'status': 'Assumed - confirm', 'items': ['Tenants by state - FR-002.1', 'Usage against limits - FR-006.1']},
                         'groups': [{'name': 'Tenants', 'tag': 'M001', 'screens': [
                             scr('Tenant List and Create Tenant', ['See tenants and their state', 'Create a tenant and invite its first administrator', 'Suspend, reactivate or offboard with a reason'], ['FR-001', '001.2', '002.1', '002.2'], 'S01'),
                             scr('Model and Avatar Mapping', ['Map a tenant to the platform default or to its own models and avatar'], ['FR-005', '005.2'], 'S02'),
                             scr('Tenant Limits and Usage', ['Set limits and switches', 'See usage per capability and export'], ['FR-006', '006.2', '006.4'], 'S03')]}]}),
        'A2': dict(vid='V06', label='IA 02 - Tenant Administrator', landing='Tenant Dashboard', ov='The manufacturer\'s administrator manages dealers, settings, rewards, users and reports.', n='7 screens: S04-S06, S13, S16, S17, S19 (wireframes WF-25 to WF-39 cover the MVP admin; see each screen)',
                   spec={'login': 'Staff Login (user name and password)', 'dashboard': {'title': 'Tenant Dashboard', 'status': 'Assumed - confirm', 'items': ['Participation across dealers - FR-042.1', 'Dealer ranking - FR-042.1', 'Pilot against control - FR-042.3']},
                         'groups': [{'name': 'Network', 'tag': 'M001', 'screens': [
                                        scr('Dealers', ['Add, edit and bulk-load dealers', 'Group dealers (pilot, control, region)', 'Print each dealer\'s QR code'], ['FR-003', '003.1', '003.2'], 'S04'),
                                        scr('Tenant Settings', ['Set programme name, languages, modules, pass marks and idle time', 'Programme settings: pass mark, idle time, languages and unlock order', 'Branding: logo, name, primary colour and certificate wording', 'Assistant settings: name, picture, labels, standard answers, suggested questions, waiting messages and the language-model switch'], ['FR-004', '004.1', '004.2', '004.3'], 'S05'),
                                        scr('Users and Roles', ['Invite staff and set roles'], ['FR-014', '014.1', '014.3'], 'S06')]},
                                   {'name': 'Rewards', 'tag': 'M006', 'screens': [scr('Coupon Definition', ['Define reward tiers and coupons'], ['FR-033', '033.2', '034.1'], 'S13')]},
                                   {'name': 'Results', 'tag': 'M008', 'screens': [
                                        scr('Tenant Dashboard', ['See participation, dealer ranking and pilot against control'], ['FR-042', '042.1', '042.3'], 'S16'),
                                        scr('Reports and Summaries', ['Run and export reports', 'Customers and their progress', 'Certificates register with serial numbers', 'Usage and limits of the assistant and speech', 'Send progress summaries by WhatsApp'], ['FR-043', '043.1', '044.1'], 'S17')]},
                                   {'name': 'Integration', 'tag': 'M010', 'screens': [scr('API Keys, Webhooks and Connectors', ['Create and revoke API keys', 'Register event addresses', 'Set connectors', 'Import the customer file'], ['FR-050', '050.1', '051.1', '052.2', '053.1'], 'S19')]}]}),
        'A3': dict(vid='V07', label='IA 03 - Content Owner', landing='Content Library and Review Queue', ov='The content owner prepares, reviews and publishes learning content and approved answers.', n='1 screen: S18 (wireframes WF-27 to WF-30 and WF-32)',
                   spec={'login': 'Staff Login (user name and password)', 'dashboard': {'title': 'Review Queue', 'status': 'Assumed - confirm', 'items': ['Items waiting for review - FR-048.1', 'Unanswered questions - FR-046.3']},
                         'groups': [{'name': 'Content', 'tag': 'M009', 'screens': [scr('Content Library and Review Queue', ['Stages and lessons list, and the lesson editor (text, image, English and Hindi)', 'Quiz question bank and the question editor', 'Manage approved answers and vehicle models', 'Review unanswered questions and language-model answers', 'Answer videos: upload one by one or in bulk, link each to an approved answer, choose the suggested questions', 'Review, approve, publish and retire'], ['FR-045', '045.1', '046.1', '047.1', '048.1'], 'S18')]}]}),
        'A4': dict(vid='V08', label='IA 04 - Dealer Administrator and Staff', landing='Dealer Dashboard', ov='The dealer sees its customers\' results and redeems coupons (staff).', n='2 screens: S14, S15',
                   spec={'login': 'Staff Login (user name and password)', 'dashboard': {'title': 'Dealer Dashboard', 'status': 'Assumed - confirm', 'items': ['Funnel - FR-038.1', 'Coupons waiting - FR-039.1', 'Unanswered questions - FR-040.1', 'Safety score - FR-041.1']},
                         'groups': [{'name': 'Dealership', 'tag': 'M007', 'screens': [scr('Dealer Dashboard', ['See funnel, coupons, unanswered questions and safety score'], ['FR-038', '038.1', '039.1', '040.1', '041.1'], 'S15')]},
                                    {'name': 'Coupons', 'tag': 'M006', 'screens': [scr('Redeem Coupon', ['Enter or scan a code and redeem it once'], ['FR-036', '036.1', '036.2', '036.3'], 'S14')]}]}),
        'A6': dict(vid='V09', label='IA 05 - Customer', landing='Programme Map', ov='The customer signs in, learns, asks, is assessed and earns rewards, on the kiosk or the phone.', n='11 screens: S07-S12, S20-S24 (wireframes WF-01 to WF-24, WF-47)',
                   spec={'login': 'Welcome and Sign-in (mobile number and one-time code)', 'dashboard': {'title': 'Programme Map', 'status': 'Assumed - confirm', 'items': ['Three stages with the nine modules inside - FR-022.1', 'Next step - FR-022.4']},
                         'groups': [{'name': 'Start', 'tag': 'M002', 'screens': [scr('Welcome and Sign-in', ['Be greeted by the avatar', 'Register or sign in with mobile number and code', 'Agree to the consent'], ['FR-011', '011.1', '012.1', '023.1'], 'S07'),
                                         scr('Menu', ['Choose language', 'See my profile and progress', 'Exit the session'], ['FR-023', '023.1'], 'S20'),
                                         scr('Session Timeout', ['Notice before the session ends', 'Session-ended screen back to the start'], ['FR-012', '012.1'], 'S21'),
                                         scr('Messages and States', ['Error, offline, empty and slow-network messages'], ['FR-022', '022.1'], 'S22')]},
                                    {'name': 'Learn', 'tag': 'M003', 'screens': [scr('Programme Map', ['See modules, progress and next step'], ['FR-022', '022.1', '022.4'], 'S08'),
                                         scr('Learning Module Pages', ['Safety tips', 'Helmet tips', 'My vehicle\'s safety', 'Family story', 'Hazard scenarios', 'Reaction and stopping distance'], ['FR-016', '017.1', '018.1', '019.1', '020.1', '021.1'], 'S09')]},
                                    {'name': 'Ask', 'tag': 'M004', 'screens': [scr('Ask Me Anything', ['Ask by voice or text'], ['FR-024', '024.1', '025.1'], 'S10'),
                                         scr('Avatar Conversation Window', ['Open the window from the assistant icon', 'Tap a suggested question or ask with the microphone or text', 'Watch the avatar answer in a video, with the answer kept in the transcript', 'Hear the avatar say what is happening while it waits', 'Start a new chat, switch the sound, replay or close'], ['FR-054', '054.1', '055.1', '056.1'], 'S24')]},
                                    {'name': 'Assess and reward', 'tag': 'M005', 'screens': [scr('Quiz and Results', ['Take the quiz and see the result'], ['FR-027', '027.1', '028.1', '029.2'], 'S11'),
                                         scr('Certificate', ['See, download and share the certificate'], ['FR-030', '030.1', '031.1', '035.1'], 'S12'),
                                         scr('Certificate Check Page', ['Anyone scans the code and sees whether the certificate is genuine'], ['FR-030', '030.1'], 'S23')]}]}),
    }
    for role, d in IA.items():
        m.add_item('visuals', {'id': d['vid'], 'kind': 'ia', 'role': role, 'title': 'Information architecture - ' + d['label'].split(' - ', 1)[1], 'ia_label': d['label'],
                               'overview': d['ov'], 'landing': d['landing'], 'screens_text': d['n'], 'purpose': 'Menus and screens of this role, with the FRD section behind each.',
                               'fr_ids': ['FR-001.1'], 'spec': d['spec']}, status='analyst')
    m.set_empty('A5', 'ia', 'na', reason='Dealer staff use the same screens as the Dealer Administrator (IA 04), limited by their role.')

    # ------------------------------------------------------------ workflows
    ADM1 = [('a', 'Platform Administrator', 'actor'), ('s', 'Platform', 'engine'), ('d', 'Data and systems', 'data')]
    ADM2 = [('a', 'Tenant Administrator', 'actor'), ('s', 'Platform', 'engine'), ('d', 'Data and systems', 'data')]
    CUS = [('c', 'Customer (A6)', 'actor'), ('s', 'Platform', 'engine'), ('d', 'Data and systems', 'data')]

    def wf(wid, kind, mod, title, actors, frs, desc, trig, pre, out, main, alts, lanes, rows, status='analyst', oi=None, uses=None, scenario=None):
        o = {'id': wid, 'kind': kind, 'title': title, 'actors': actors, 'fr_ids': frs, 'description': desc, 'trigger': trig, 'preconditions': pre, 'outcome': out,
             'main_path': main, 'alternatives': [{'text': a} for a in alts]}
        if mod: o['module'] = mod
        if uses: o['uses'] = uses
        if scenario: o['scenario'] = scenario
        if oi: o['oi'] = oi
        m.add_item('workflows', o, status=status)
        m.set_swimlane(wid, lanes, rows, session='05', ts=S5, reason='Drawn after the Information Architecture: human steps name the IA screen.')

    wf('W1', 'module', 'M001', 'Onboard a new tenant', ['A1', 'A2'], ['FR-001.1', 'FR-001.2'],
       'The platform administrator creates the manufacturer\'s account and invites its first administrator.', 'A manufacturer signs an agreement.', 'Platform administrator is signed in.', 'Tenant created; first administrator invited.',
       ['Platform administrator enters the company details', 'Platform creates the tenant', 'Platform invites the first administrator'], ['The short code is already used - another is asked for.'], ADM1, [
        ('a', 'start', 'A manufacturer signs an agreement', ''), ('a', 'human', 'Enters company, region, language and contact', 'Tenant List and Create Tenant · FR-001.2'),
        ('s', 'auto', 'Creates the tenant and its first administrator invitation', 'FR-001.2', 'writes M1 tenant'), ('s', 'end', 'First administrator can sign in and set up dealers', 'FR-003.1')])
    wf('W2', 'module', 'M001', 'Suspend or offboard a tenant', ['A1'], ['FR-002.2', 'FR-002.3', 'FR-002.4'],
       'The platform administrator pauses an account, or closes it with confirmation; the reason is recorded.', 'A contract pauses or ends.', 'Tenant exists.', 'Tenant suspended (data kept) or offboarded.',
       ['Platform administrator chooses the action and gives a reason', 'Platform applies it', 'Platform records who, when and why'], ['Offboarding is not confirmed - nothing is deleted.'], ADM1, [
        ('a', 'start', 'A contract pauses or ends', ''), ('a', 'human', 'Chooses Suspend or Offboard and gives the reason', 'Tenant List and Create Tenant · FR-002.2'),
        ('s', 'decision', 'Offboard (final)?', 'FR-002.3', None, 5), ('s', 'auto', 'Removes the customer data and keys after confirmation', 'FR-002.3', 'writes M1 · M4 · M7', None, 6),
        ('s', 'auto', 'Suspends: access refused, data kept', 'FR-002.2', 'writes M1 state'), ('s', 'end', 'Change recorded with who, when and why', 'FR-002.4', 'writes T4')])
    wf('W3', 'module', 'M001', 'Map a tenant to models and avatar', ['A1'], ['FR-005.1', 'FR-005.2', 'FR-005.5'],
       'The platform administrator chooses whether a tenant uses the platform default set or its own set of answer engine, speech services and avatar.', 'A tenant asks for a different quality or cost level.', 'Tenant exists.', 'Mapping saved and used from the next session.',
       ['Platform administrator opens the mapping', 'Chooses default or tenant set', 'Platform saves it and counts use per engine'], ['The chosen engine is not available - the change is refused.'], ADM1, [
        ('a', 'start', 'A tenant asks for a better or cheaper avatar and voice', ''), ('a', 'human', 'Chooses platform default or a set for this tenant', 'Model and Avatar Mapping · FR-005.2'),
        ('s', 'decision', 'Engines available in the catalogue?', 'FR-005.1', 'reads M2 catalogue', 5), ('s', 'auto', 'Saves the mapping', 'FR-005.2', 'writes M2 mapping', None, 6),
        ('s', 'auto', 'Refuses the change and shows why', 'FR-005.1'), ('s', 'end', 'Next sessions use the mapped set; use is counted', 'FR-005.5', 'writes T3')])
    wf('W4', 'module', 'M001', 'Set up dealers and programme settings', ['A2'], ['FR-003.1', 'FR-003.2', 'FR-004.1', 'FR-004.2'],
       'The tenant administrator loads its dealers, groups them and sets the programme name, languages, modules and pass marks.', 'A tenant is onboarded.', 'Administrator has signed in.', 'Dealers and settings ready.',
       ['Administrator uploads the dealer list', 'Groups dealers (pilot, control)', 'Sets programme name, languages, modules and pass marks'], ['A row of the dealer list is refused - it is listed for correction.'], ADM2, [
        ('a', 'start', 'Tenant is onboarded', ''), ('a', 'human', 'Uploads the dealer list and groups the dealers', 'Dealers · FR-003.1'), ('s', 'auto', 'Adds the dealers and issues their QR codes', 'FR-003.3', 'writes M3 dealers'),
        ('a', 'human', 'Sets programme name, languages, modules, pass marks', 'Tenant Settings · FR-004.2', 'writes M2 settings'), ('s', 'end', 'Programme ready for customers', 'FR-004.1')])
    wf('W5', 'module', 'M002', 'Customer registers or signs in on the kiosk or phone', ['A6', 'A8'], ['FR-011.1', 'FR-011.2', 'FR-012.1', 'FR-013.2'],
       'The customer scans the dealer\'s QR code, enters a mobile number and name, accepts the consent notice and enters the one-time code sent by text message; the platform creates the customer and the Customer ID if new. The kiosk asks "Are you still there?" after 90 seconds idle and closes the session 20 seconds later.', 'A customer walks up to the kiosk or scans the dealer\'s QR code.', 'The dealer has a QR code; the text message service is connected.', 'Customer signed in with progress shown.',
       ['Customer enters mobile number and name and accepts the notice', 'Platform sends a code by text message', 'Customer enters the code', 'Platform creates or finds the customer and shows progress'], ['The code is wrong or expired - the customer is told and may ask for a new code after a short wait.', 'Too many wrong codes - sign-in is locked for a time.'],
       [('c', 'Customer (A6)', 'actor'), ('s', 'Platform', 'engine'), ('x', 'Text message service', 'external'), ('d', 'Data and systems', 'data')], [
        ('c', 'start', 'Customer walks up or scans the dealer QR code', ''), ('c', 'human', 'Enters mobile number and name and accepts the consent notice', 'Welcome and Sign-in · FR-011.1'), ('x', 'auto', 'Sends the one-time code', 'FR-011.3'),
        ('c', 'human', 'Enters the code', 'Welcome and Sign-in · FR-011.1'), ('s', 'decision', 'Code correct and in time?', 'FR-011.2', None, 8),
        ('s', 'auto', 'Creates the customer and Customer ID if new, and links the dealer', 'FR-011.4', 'writes M4'), ('s', 'auto', 'Opens the session and shows saved progress', 'FR-013.2', 'reads T1', None, 9),
        ('s', 'auto', 'Shows the error and offers a new code', 'FR-011.2'), ('s', 'end', 'Idle notice after 90 seconds, session closes 20 seconds later (kiosk)', 'FR-012.1', 'writes T1')])
    wf('W6', 'module', 'M003', 'Customer learns a module and progress is saved', ['A6'], ['FR-022.1', 'FR-022.2', 'FR-013.2'],
       'The customer picks a module from the programme map, completes it and sees the next step.', 'The customer is signed in.', 'The module is switched on for the tenant.', 'Module complete and progress saved.',
       ['Customer opens the programme map', 'Chooses a module', 'Completes it', 'Platform saves progress and shows the next step'], ['The customer leaves midway - progress so far is kept.'], CUS, [
        ('c', 'start', 'Customer is signed in', ''), ('c', 'human', 'Chooses a module on the programme map', 'Programme Map · FR-022.1'), ('c', 'human', 'Works through the module', 'Learning Module Pages · FR-016.1'),
        ('s', 'auto', 'Marks the module complete when its requirement is met', 'FR-022.2', 'writes T1'), ('c', 'end', 'Sees the next step and the reward waiting', 'Programme Map · FR-022.4')])
    wf('W7', 'module', 'M004', 'Customer asks a question', ['A6', 'A8'], ['FR-024.1', 'FR-024.2', 'FR-026.1', 'FR-026.2'],
       'The customer asks by voice or text; the platform gives the approved answer, or, if the tenant has switched the fallback on and the limit is not reached, a language model answers only from approved content and the answer is marked "Agent response"; every question without an approved answer is recorded.', 'The customer is on the assistant panel.', 'Approved answers are published.', 'An answer is given, or the customer is told the assistant cannot help; the question is recorded if it had no approved answer.',
       ['Customer asks', 'Platform turns speech into text', 'Platform looks for an approved answer', 'If none, the fallback answers from approved content, marked "Agent response"', 'Platform records the question as unanswered'], ['Fallback switched off or limit reached - the assistant says it cannot help with that.', 'A question outside road safety and the vehicle is declined.'],
       [('c', 'Customer (A6)', 'actor'), ('s', 'Platform', 'engine'), ('x', 'Speech and answer services', 'external'), ('d', 'Data and systems', 'data')], [
        ('c', 'start', 'Customer has a road-safety question', ''), ('c', 'human', 'Asks by voice or text', 'Ask Me Anything · FR-024.1'), ('x', 'auto', 'Turns speech into text', 'FR-025.1'),
        ('s', 'decision', 'Approved answer found?', 'FR-024.2', 'reads M5 answers', 6), ('x', 'auto', 'Gives the approved answer in the customer\'s language', 'FR-024.2', 'writes T4 answer log', None, 9),
        ('s', 'decision', 'Fallback on and limit not reached?', 'FR-026.7', 'reads M2 settings', 8), ('x', 'auto', 'Language model answers only from approved content; answer marked "Agent response"', 'FR-026.5', 'writes T4 answer log'),
        ('s', 'auto', 'Records the question as unanswered, without personal details', 'FR-026.2', 'writes T4 unanswered'), ('s', 'end', 'Customer sees or hears the result', 'Ask Me Anything · FR-024.3')])
    wf('W8', 'module', 'M005', 'Customer takes the quiz and gets the certificate', ['A6', 'A8'], ['FR-027.1', 'FR-028.1', 'FR-029.1', 'FR-030.1', 'FR-031.1'],
       'The customer takes the quiz (skip allowed, no timer); if all stages are done and the quiz is passed, the platform issues the certificate with a serial number and QR code, and the customer can view, download and share it.', 'The customer has finished Awareness and Education.', 'Assessment content is published.', 'Certificate issued and shared.',
       ['Customer takes the quiz', 'Platform works out the result', 'Platform issues the signed certificate', 'Customer views, downloads or shares it'], ['The customer does not pass - a new try is offered.'],
       [('c', 'Customer (A6)', 'actor'), ('s', 'Platform', 'engine'), ('x', 'WhatsApp channel', 'external'), ('d', 'Data and systems', 'data')], [
        ('c', 'start', 'Customer is ready for the assessment', ''), ('c', 'human', 'Takes the quiz', 'Quiz and Results · FR-027.1'), ('s', 'auto', 'Works out the scores on the platform', 'FR-029.1', 'writes T1'),
        ('s', 'decision', 'All stages done and quiz passed?', 'FR-030.1', None, 8), ('s', 'auto', 'Issues the certificate with a signed code', 'FR-030.2', 'writes T2', None, 6),
        ('c', 'human', 'Views, downloads or shares the certificate', 'Certificate · FR-031.1'), ('x', 'auto', 'Later: delivers it from the tenant\'s WhatsApp channel', 'FR-031.2', 'reads M4 consent', None, 9), ('s', 'auto', 'Offers another try', 'FR-027.4'),
        ('c', 'end', 'Customer holds the certificate', 'Certificate · FR-030.1')])
    wf('W9', 'module', 'M006', 'Customer earns a reward and receives a coupon (later phase)', ['A6', 'A8'], ['FR-033.4', 'FR-035.1', 'FR-037.1'],
       'When a stage is finished the platform grants the reward tier once, issues a signed coupon and credits points to the loyalty programme.', 'The customer finishes a stage.', 'Reward tiers are defined by the tenant.', 'Coupon issued and points credited.',
       ['Platform sees a stage finished', 'Grants the tier once', 'Issues the signed coupon', 'Credits loyalty points'], ['The loyalty programme is down - the credit is retried and applied once.'],
       [('c', 'Customer (A6)', 'actor'), ('s', 'Platform', 'engine'), ('x', 'Loyalty programme', 'external'), ('d', 'Data and systems', 'data')], [
        ('s', 'start', 'A customer finishes a stage', 'FR-022.2'), ('s', 'decision', 'Tier not yet granted?', 'FR-033.4', 'reads T2', 7), ('s', 'auto', 'Issues the coupon with a signed code and validity', 'FR-035.1', 'writes T2 · reads M6'),
        ('x', 'auto', 'Credits points to the loyalty programme, once', 'FR-037.1', 'writes X3 credit'), ('c', 'human', 'Sees the coupon and the points', 'Certificate · FR-035.1'), ('c', 'end', 'Holds a coupon for redemption', 'Certificate · FR-035.1'), ('s', 'end', 'Nothing new is issued', '')])
    wf('W10', 'module', 'M006', 'Dealer redeems a coupon (later phase)', ['A5'], ['FR-036.1', 'FR-036.2', 'FR-036.3'],
       'The dealer staff member enters or scans the coupon code at billing; the platform checks it and marks it used once.', 'A customer presents a coupon.', 'Dealer staff signed in.', 'Coupon redeemed once, or refused with a reason.',
       ['Staff enters or scans the code', 'Platform checks it', 'Platform marks it used', 'Staff gives the value'], ['The coupon is forged, expired, used or not valid here - refused with the reason.'],
       [('a', 'Dealer Staff (A5)', 'actor'), ('s', 'Platform', 'engine'), ('d', 'Data and systems', 'data')], [
        ('a', 'start', 'Customer presents a coupon at billing', ''), ('a', 'human', 'Enters or scans the code', 'Redeem Coupon · FR-036.1'), ('s', 'decision', 'Genuine, valid here, unexpired and unused?', 'FR-036.2', 'reads T2', 5),
        ('s', 'auto', 'Marks it redeemed with dealer, staff and time', 'FR-036.3', 'writes T2', None, 6), ('s', 'auto', 'Refuses it and says why', 'FR-036.2'), ('a', 'end', 'Gives the value at billing', 'Redeem Coupon · FR-036.1')])
    wf('W11', 'module', 'M007', 'Dealer reviews its dashboard (later phase)', ['A4'], ['FR-038.1', 'FR-039.1', 'FR-040.1', 'FR-041.1'],
       'The dealer administrator looks at the funnel, coupons, unanswered questions and the safety score.', 'Weekly or monthly review.', 'Dealer administrator signed in.', 'The dealer knows what to improve.',
       ['Administrator opens the dashboard', 'Reads the funnel and the score', 'Handles unanswered questions'], ['No data yet for the period - an empty state is shown.'], [('a', 'Dealer Administrator (A4)', 'actor'), ('s', 'Platform', 'engine'), ('d', 'Data and systems', 'data')], [
        ('a', 'start', 'Weekly review is due', ''), ('a', 'human', 'Opens the dashboard and chooses the period', 'Dealer Dashboard · FR-038.1', 'reads T1'), ('a', 'human', 'Reads the funnel, coupons and safety score', 'Dealer Dashboard · FR-041.1', 'reads T2 · T3'),
        ('a', 'human', 'Marks unanswered questions handled or sends them on', 'Dealer Dashboard · FR-040.2', 'reads T4'), ('a', 'end', 'Plans what to improve', '')])
    wf('W12', 'module', 'M008', 'Tenant reviews the network and reports', ['A2'], ['FR-042.1', 'FR-042.3', 'FR-043.1', 'FR-044.1'],
       'The tenant administrator sees all dealers, compares pilot with control, runs reports and sends progress summaries.', 'Monthly review.', 'Administrator signed in.', 'Results understood; summaries sent.',
       ['Administrator opens the dashboard', 'Compares pilot and control dealers', 'Runs and exports reports', 'Sends progress summaries by WhatsApp'], ['A dealer has no data - it is shown as empty.'], ADM2, [
        ('a', 'start', 'Monthly review is due', ''), ('a', 'human', 'Opens the tenant dashboard and compares pilot with control', 'Tenant Dashboard · FR-042.3', 'reads T1 · T2'), ('a', 'human', 'Runs the reports and exports them', 'Reports and Summaries · FR-043.1', 'reads T1 · T2'),
        ('a', 'human', 'Sends a progress summary to chosen customers', 'Reports and Summaries · FR-044.1', 'reads M4 consent'), ('a', 'end', 'Results shared with management', '')])
    wf('W13', 'module', 'M009', 'Review and publish content', ['A3'], ['FR-045.1', 'FR-046.1', 'FR-048.1', 'FR-048.3'],
       'The content owner reviews new or changed content and approved answers and publishes them to the tenant\'s customers.', 'New content or a new approved answer is prepared.', 'Content owner signed in.', 'Content published or sent back.',
       ['Owner opens the review queue', 'Checks the item', 'Approves and publishes it, or sends it back', 'Platform records the step'], ['The item is sent back with a note.'], [('a', 'Content Owner (A3)', 'actor'), ('s', 'Platform', 'engine'), ('d', 'Data and systems', 'data')], [
        ('a', 'start', 'New or changed content is ready', ''), ('a', 'human', 'Opens the review queue and checks the item', 'Content Library and Review Queue · FR-048.1', 'reads M5'), ('a', 'decision', 'Approve?', 'FR-048.1', None, 5),
        ('s', 'auto', 'Publishes to this tenant\'s customers and keeps the old version', 'FR-048.3', 'writes M5 · T4', None, 6), ('a', 'human', 'Sends it back with a note', 'Content Library and Review Queue · FR-048.1'), ('s', 'end', 'Step recorded with who and when', 'FR-048.3', 'writes T4')])
    wf('W14', 'integration', 'M010', 'Import the daily customer file (later phase)', ['A8', 'A2'], ['FR-053.1', 'FR-053.2', 'FR-053.3'],
       'The tenant\'s daily customer file is read, checked and loaded; rows with problems are listed.', 'The tenant sends the file.', 'The tenant has chosen a layout.', 'Customers added or updated.',
       ['Tenant file arrives', 'Platform checks each row', 'Platform adds or updates customers', 'Platform lists refused rows'], ['A row has a bad phone number - it is listed and not loaded.'],
       [('x', 'Tenant customer file', 'external'), ('s', 'Platform', 'engine'), ('a', 'Tenant Administrator', 'actor'), ('d', 'Data and systems', 'data')], [
        ('x', 'start', 'Daily file is sent', 'FR-053.1'), ('s', 'auto', 'Checks every row against the layout', 'FR-053.2', 'reads M2 layout'), ('s', 'auto', 'Adds or updates customers; progress is never overwritten', 'FR-053.3', 'writes M4'),
        ('a', 'human', 'Reads the list of refused rows', 'API Keys, Webhooks and Connectors · FR-053.3'), ('a', 'end', 'Corrections sent with the next file', '')], status='depends', oi='OI-004')
    wf('W15', 'integration', 'M010', 'A third-party system uses the API', ['A7', 'A2'], ['FR-049.1', 'FR-049.3', 'FR-050.1', 'FR-051.1'],
       'An outside learning system, with a key made by the tenant, reads progress or starts an assessment and receives events.', 'The tenant allows a system to connect.', 'The API is opened to outside parties (later).', 'The outside system works with the tenant\'s data only.',
       ['Tenant creates a key', 'Outside system calls the API', 'Platform checks the key and the tenant', 'Platform replies and sends events'], ['The key is revoked - the call is refused.'],
       [('a', 'Tenant Administrator', 'actor'), ('t', 'Third-party system (A7)', 'external'), ('s', 'Platform', 'engine'), ('d', 'Data and systems', 'data')], [
        ('a', 'start', 'The tenant allows a system to connect', ''), ('a', 'human', 'Creates an API key with chosen actions', 'API Keys, Webhooks and Connectors · FR-050.1', 'writes M7 key'), ('t', 'auto', 'Calls the API with the key', 'FR-049.1'),
        ('s', 'decision', 'Key valid and action allowed for this tenant?', 'FR-049.3', 'reads M7', 6), ('s', 'auto', 'Replies with the tenant\'s data only', 'FR-049.3', 'reads M4 · T1', None, 7), ('s', 'auto', 'Refuses the call', 'FR-050.1'),
        ('t', 'end', 'Receives events by signed message', 'FR-051.1', 'writes T3')], status='depends', oi='OI-003')
    wf('IBW1', 'integrated', None, 'A new manufacturer goes live', ['A1', 'A2', 'A3', 'A8'], ['FR-001.2', 'FR-003.1', 'FR-048.1', 'FR-053.1'],
       'From signing a new manufacturer to its first customers signing in.', 'A manufacturer signs an agreement.', 'Platform ready.', 'The manufacturer\'s customers can sign in.',
       ['Platform administrator onboards the tenant (W1)', 'Platform administrator maps models and avatar (W3)', 'Tenant administrator sets up dealers and settings (W4)', 'Content owner publishes content (W13)', 'The daily customer file is imported (W14)'], ['A step is not complete - go-live waits.'],
       [('a', 'Platform Administrator', 'actor'), ('b', 'Tenant Administrator', 'actor'), ('o', 'Content Owner', 'actor'), ('s', 'Platform', 'engine')], [
        ('a', 'start', 'Manufacturer signs an agreement', ''), ('a', 'human', 'Onboards the tenant', 'W1'), ('a', 'human', 'Maps models and avatar', 'W3'), ('b', 'human', 'Sets up dealers and settings', 'W4'),
        ('o', 'human', 'Publishes the content', 'W13'), ('s', 'auto', 'Imports the daily customer file', 'W14'), ('s', 'end', 'Customers can sign in', 'W5')],
       uses=['W1', 'W3', 'W4', 'W13', 'W14'], scenario='A new manufacturer signs on Monday; by the following Monday its first dealers have the programme and customers are signing in.')
    wf('IBW2', 'integrated', None, 'A customer\'s visit from sign-in to a redeemed coupon', ['A6', 'A5', 'A8'], ['FR-011.1', 'FR-022.1', 'FR-030.1', 'FR-036.1'],
       'A buyer signs in, learns, asks a question, is assessed, gets a certificate and a coupon, and redeems it at billing.', 'A customer is delivered a vehicle.', 'The customer is on the file; content is published.', 'Certificate held; coupon redeemed once.',
       ['Customer signs in (W5)', 'Customer learns (W6) and asks (W7)', 'Customer is assessed and gets the certificate (W8)', 'Reward and coupon are issued (W9)', 'Dealer redeems the coupon (W10)'], ['The customer continues later on the phone with the same progress.'],
       [('c', 'Customer (A6)', 'actor'), ('s', 'Platform', 'engine'), ('x', 'Connected services', 'external'), ('a', 'Dealer Staff (A5)', 'actor')], [
        ('c', 'start', 'Vehicle delivered; customer tries the programme', ''), ('c', 'human', 'Signs in', 'W5'), ('c', 'human', 'Learns and asks', 'W6'), ('s', 'auto', 'Works out scores and issues the certificate', 'W8'),
        ('x', 'auto', 'Sends certificate and credits points', 'W9'), ('a', 'human', 'Redeems the coupon at billing', 'W10'), ('a', 'end', 'Customer returns for gear or service', '')],
       uses=['W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W16'], scenario='Anil collects his scooter on Saturday, finishes the programme while the papers are prepared, and redeems a gear coupon at the counter the same day.')
    wf('W16', 'integration', 'M005', 'Send the certificate or a summary by WhatsApp (later phase)', ['A8', 'A6'], ['FR-031.1', 'FR-031.2', 'FR-044.1'],
       'The platform sends a certificate or progress summary through the tenant\'s WhatsApp channel to a customer who agreed.', 'A customer shares the certificate, or a summary is due.', 'The customer consented; the channel is connected.', 'The message is delivered, or a download is offered.',
       ['Platform checks consent', 'Platform sends the message through the channel', 'Platform records the result'], ['The message fails - a download is offered.'],
       [('s', 'Platform', 'engine'), ('x', 'WhatsApp channel', 'external'), ('c', 'Customer (A6)', 'actor'), ('d', 'Data and systems', 'data')], [
        ('s', 'start', 'A customer shares the certificate', 'FR-031.1'), ('s', 'decision', 'Customer agreed to messages?', 'FR-031.2', 'reads M4 consent', 4), ('x', 'auto', 'Later: delivers it from the tenant\'s WhatsApp channel', 'FR-031.2', 'writes T3 count', None, 5),
        ('s', 'auto', 'Offers a download instead', 'FR-031.3'), ('c', 'end', 'Receives the certificate', '')])

    wf('IBW3', 'integrated', None, 'Month-end review and a content fix', ['A2', 'A3', 'A4'], ['FR-042.1', 'FR-040.1', 'FR-046.1', 'FR-048.1'],
       'The dealer and the manufacturer review results, notice a question the assistant could not answer, and the content owner adds an approved answer.', 'Month end.', 'The programme has been running.', 'A new approved answer is published; results are reviewed.',
       ['Dealer reviews its dashboard (W11)', 'The assistant records a question it could not answer (W7)', 'Tenant administrator reviews the network (W12)', 'Content owner publishes a new answer (W13)'], ['The content owner sends the answer back for changes.'],
       [('a', 'Dealer Administrator (A4)', 'actor'), ('b', 'Tenant Administrator', 'actor'), ('o', 'Content Owner', 'actor'), ('s', 'Platform', 'engine')], [
        ('a', 'start', 'Month end', ''), ('a', 'human', 'Reviews the dealer dashboard and unanswered questions', 'W11'), ('b', 'human', 'Reviews the network and the reports', 'W12'),
        ('o', 'human', 'Writes, reviews and publishes a new approved answer', 'W13'), ('s', 'end', 'The assistant can now answer it', 'W7')],
       uses=['W7', 'W11', 'W12', 'W13'], scenario='Three dealers see riders asking about carrying luggage; the safety team publishes an approved answer and the assistant uses it from the next morning.')
    wf('IBW4', 'integrated', None, 'A manufacturer pauses and later ends', ['A1', 'A2'], ['FR-002.2', 'FR-002.3', 'FR-043.1'],
       'A manufacturer account is suspended for a pause, the manufacturer exports its reports, and the account is closed when the agreement ends.', 'The agreement is paused, then ends.', 'Tenant exists.', 'The tenant is offboarded.',
       ['Platform administrator suspends the tenant (W2)', 'Tenant administrator exports the reports (W12)', 'Platform administrator offboards the tenant (W2)'], ['The agreement resumes - the tenant is reactivated.'],
       [('a', 'Platform Administrator', 'actor'), ('b', 'Tenant Administrator', 'actor'), ('s', 'Platform', 'engine')], [
        ('a', 'start', 'Agreement is paused', ''), ('a', 'human', 'Suspends the tenant', 'W2'), ('b', 'human', 'Exports the reports before the end', 'W12'), ('a', 'human', 'Offboards the tenant after confirmation', 'W2'), ('s', 'end', 'Customer data and keys removed', 'W2')],
       uses=['W2', 'W12'], scenario='A manufacturer pauses in March, exports its reports in April, and the agreement ends in May with its data removed.')
    wf('IBW5', 'integrated', None, 'Another learning system connects (later)', ['A2', 'A7'], ['FR-049.2', 'FR-050.1', 'FR-051.1'],
       'A manufacturer lets its own training portal read progress and receive events through the public API.', 'The API is opened to outside parties.', 'The tenant is live.', 'The portal shows progress from the platform.',
       ['Tenant administrator sets up dealers and settings (W4)', 'Tenant creates a key and the portal calls the API (W15)'], ['The key is revoked - the portal loses access.'],
       [('b', 'Tenant Administrator', 'actor'), ('t', 'Third-party system (A7)', 'external'), ('s', 'Platform', 'engine')], [
        ('b', 'start', 'The manufacturer wants its own portal to show progress', ''), ('b', 'human', 'Makes sure dealers and settings are in place', 'W4'), ('b', 'human', 'Creates a key for the portal', 'W15'),
        ('t', 'auto', 'Reads progress and receives events', 'W15'), ('s', 'end', 'Portal shows the platform\'s results', 'W15')],
       uses=['W4', 'W15'], scenario='A manufacturer\'s existing training portal shows each customer\'s Suraksha-style progress without any new screens being built.')

    # ------------------------------------------------------------ dashboards register (v2.3)
    def _p(name, fr, item, source, target='-'):
        return {'name': name, 'fr': fr, 'screen_item': item, 'source': source, 'target': target}
    m.add_item('dashboards', {'id': 'D01', 'title': 'Dealer Dashboard', 'roles': ['A4'], 'screens': ['S15'], 'fr_ids': ['FR-038', 'FR-039', 'FR-040', 'FR-041'],
        'purpose': 'How many customers used the programme at one dealership, where they stop, the coupons, unanswered questions and the safety score.',
        'panels': [_p('Sign-ins and funnel', 'FR-038.1', 'S15 funnel', 'live'), _p('Coupons by state', 'FR-039.1', 'S15 coupons', 'live'),
                   _p('Unanswered questions', 'FR-040.1', 'S15 questions', 'live'), _p('Safety score and tenant average', 'FR-041.1', 'S15 score', 'live', 'set by the tenant (Q-017)')]}, status='analyst', session='05')
    m.add_item('dashboards', {'id': 'D02', 'title': 'Tenant Dashboard', 'roles': ['A2'], 'screens': ['S16'], 'fr_ids': ['FR-042', 'FR-043'],
        'purpose': 'Participation across all dealers, the ranking and the pilot compared with control dealers.',
        'panels': [_p('Participation over time', 'FR-042.1', 'S16 trend', 'live'), _p('Dealer ranking', 'FR-042.1', 'S16 table', 'live'),
                   _p('Pilot against control', 'FR-042.3', 'S16 comparison', 'measured', 'targets in the deck, to be agreed (Q-021)')]}, status='analyst', session='05')
    m.add_item('dashboards', {'id': 'D03', 'title': 'Tenant Limits and Usage', 'roles': ['A1'], 'screens': ['S03'], 'fr_ids': ['FR-006'],
        'purpose': 'What each tenant uses against its limits, including each engine, for the platform owner.',
        'panels': [_p('Usage per capability', 'FR-006.1', 'S03 usage', 'live'), _p('Use per engine', 'FR-005.5', 'S03 usage', 'live'), _p('Warnings at 80 percent', 'FR-006.3', 'S03 usage', 'live', '80 percent')]}, status='analyst', session='05')

    # ------------------------------------------------------------ fixed template decisions
    m.set_empty('document', 'overall_ia', 'na', reason='each workflow names the screens of its role; workflows are not grouped per information architecture in this version.')
    for mod in st['modules']:
        if not [x for x in st['screens'] if x['module'] == mod['id']]:
            m.set_empty(mod['id'], 'screens', 'na', reason='this module works behind the screens and through the API.')
        if mod['id'] != 'M010':
            m.set_empty(mod['id'], 'integrations', 'na', reason='no integration other than those listed in M010.')
    m.resolve_issue('OI-007', session='05', resolution='Information architectures V05 to V09, System Overview V02 to V04 and workflows W1 to W16, IBW1 and IBW2 are drawn. The wireframes of 39 screens (24 customer, 15 tenant administrator) are drawn in step S02 and the information architectures V06 and V09 were updated to match; platform owner, dealer console, rewards and API key screens are later phase.')
    m.add_issue({'id': 'OI-008', 'priority': 'Low', 'description': 'Wireframes and clickable screens are not yet drawn; they are step S02 of the pipeline.', 'owner': 'Deepmindz presales', 'session': '05'})
    m.close_action_item('AI-004', session='05', outcome='Information architecture, workflows and System Overview drawn; wireframes follow in step S02.') if False else None
    m.bump_version('05', 'Added the functional landscape, System Overview (concept, ecosystem, coupon state machine), five information architectures, workflows W1 to W16 with swimlanes, integrated workflows IBW1 and IBW2, and the dashboards register.', date=S5)
