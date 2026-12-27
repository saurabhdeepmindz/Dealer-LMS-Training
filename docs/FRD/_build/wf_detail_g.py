# batch g: platform administrator wireframes WF-41..46 (IA 01, V05), added 26 Dec 2026. No questions to Hero: this console is Deepmindz's own.
spec('WF-41', [
    {'n': 1, 'label': 'User name', 'ref': 'FR-014', 'control': 'Text field, required', 'description': 'The work email of a Deepmindz staff member. Shows an error when empty or not an email.'},
    {'n': 2, 'label': 'Password', 'ref': 'FR-014', 'control': 'Password field, required', 'description': 'At least 8 characters in this mock-up.'},
    {'n': 3, 'label': 'One-time code', 'ref': 'FR-014', 'control': 'Six-digit field, required', 'tone': 'open', 'description': 'The platform console asks for a second step because it controls every tenant. Proposal.'},
    {'n': 4, 'label': 'Sign in', 'ref': 'FR-014', 'control': 'Primary button', 'description': 'Checks the three fields, then opens the tenant list.'}],
    [{'action': 'Sign in', 'to': 'WF-42'}],
    {'states': ['Wrong password or code', 'Locked account'], 'detail': ['Forgot password', 'Lock-out rule'], 'most': 'Forgot password and lock-out are not drawn.'},
    intro='Deepmindz staff sign in to the platform console. It is separate from the tenant administration sign-in.')

spec('WF-42', [
    {'n': 1, 'label': 'Tenant table', 'ref': 'FR-002', 'control': 'Table, searchable and sortable', 'description': 'Every tenant with its code, programme, dealers, customers and state. The name opens the tenant page.'},
    {'n': 2, 'label': 'Create a tenant', 'ref': 'FR-001', 'control': 'Primary button', 'description': 'Opens the four-step onboarding.'},
    {'n': 3, 'label': 'State and row actions', 'ref': 'FR-002', 'control': 'Badge and row menu', 'description': 'Suspend asks for a reason and a confirmation; Reactivate asks for a confirmation. Both are recorded in the tenant history.'},
    {'n': 4, 'label': 'Offboarding', 'ref': 'FR-002', 'control': 'Rule', 'description': 'Offboarding removes customer data, so it is done only on the tenant page, after a reason and the typing of the tenant code.'}],
    [{'action': 'Create a tenant', 'to': 'WF-43'}, {'action': 'Tenant name or Open', 'to': 'WF-44'}, {'action': 'Models and avatar', 'to': 'WF-45'}, {'action': 'Limits and usage', 'to': 'WF-46'}],
    {'states': ['No tenants yet', 'Loading'], 'detail': ['Pagination for many tenants'], 'most': 'Filters by region and by date created are not drawn.'},
    intro='The first page the platform administrator sees. Suspend and Reactivate really change the sample list.')

spec('WF-43', [
    {'n': 1, 'label': 'Steps', 'ref': 'FR-001', 'control': 'Step indicator', 'description': 'Company, Programme, First administrator, Review. Next checks the step before moving on.'},
    {'n': 2, 'label': 'Company name', 'ref': 'FR-001', 'control': 'Text field, required', 'description': 'Trading name of the manufacturer.'},
    {'n': 3, 'label': 'Short code', 'ref': 'FR-001', 'control': 'Text field, required', 'description': '3 to 6 letters, unique. Used in reports and links. HERO is already taken in this mock-up.'},
    {'n': 4, 'label': 'Programme name', 'ref': 'FR-001', 'control': 'Text field, required', 'description': 'The name customers see. Logo and colours are set later by the tenant.'},
    {'n': 5, 'label': 'First administrator', 'ref': 'FR-001', 'control': 'Name and email', 'description': 'This person receives the invitation to set a password.'},
    {'n': 6, 'label': 'Review', 'ref': 'FR-001', 'control': 'Summary', 'description': 'Everything entered, before the tenant is created. The tenant starts Active.'},
    {'n': 7, 'label': 'Invitation sent', 'ref': 'FR-001', 'control': 'Confirmation page', 'description': 'Says what happens next. The new tenant appears in the tenant list.'}],
    [{'action': 'Cancel', 'to': 'WF-42'}, {'action': 'Open the tenant', 'to': 'WF-44'}, {'action': 'Back to tenants', 'to': 'WF-42'}],
    {'states': ['Invitation email could not be sent', 'Duplicate short code'], 'detail': ['Region list beyond India', 'Branding upload at creation'], 'most': 'Region is fixed to India for now.'},
    intro='Creates a tenant in four steps. The new tenant really appears in the sample tenant list.')

spec('WF-44', [
    {'n': 1, 'label': 'Details', 'ref': 'FR-001', 'control': 'Key and value list', 'description': 'Company, code, programme, region, language, contact, dealers and customers.'},
    {'n': 2, 'label': 'Suspend, Reactivate, Offboard', 'ref': 'FR-002', 'control': 'Buttons with confirmation', 'description': 'Suspend needs a reason. Offboard needs a reason and then the tenant code typed again, because it removes customer data for good.'},
    {'n': 3, 'label': 'Models and avatar', 'ref': 'FR-005', 'control': 'Summary and link', 'description': 'Which set the tenant uses. Opens the mapping page.'},
    {'n': 4, 'label': 'Limits and usage', 'ref': 'FR-006', 'control': 'Summary and link', 'description': 'This month\'s assistant questions against the limit.'},
    {'n': 5, 'label': 'History', 'ref': 'FR-002', 'control': 'Table', 'description': 'Every change of state with when, who and why. Kept after offboarding.'}],
    [{'action': 'Tenants (breadcrumb)', 'to': 'WF-42'}, {'action': 'Change mapping', 'to': 'WF-45'}, {'action': 'See limits and usage', 'to': 'WF-46'}],
    {'states': ['Active', 'Suspended', 'Offboarded'], 'detail': ['Impersonate the tenant administrator'], 'most': 'How long the offboarding record is kept is not decided (see Q-020 in the FRD).'},
    intro='One tenant. The buttons really change the state and add a line to the history.')

spec('WF-45', [
    {'n': 1, 'label': 'Platform default set', 'ref': 'FR-005', 'control': 'Four pick lists', 'description': 'Answer engine, speech to text, text to speech and avatar, chosen from the catalogue. The catalogue and its costs are still to be fixed (OI-002).'},
    {'n': 2, 'label': 'Voice conversation length', 'ref': 'FR-025', 'control': 'Number, seconds', 'description': 'The default length of one live voice conversation: 300 seconds (5 minutes). Each tenant can set its own on the limits page.'},
    {'n': 3, 'label': 'Save defaults', 'ref': 'FR-005', 'control': 'Primary button', 'description': 'Applies from each tenant\'s next session. Checks the voice length is 30 to 1800 seconds.'},
    {'n': 4, 'label': 'Tenant mapping', 'ref': 'FR-005', 'control': 'Table with Change button', 'description': 'Each tenant uses the default set or its own, without a new release.'},
    {'n': 5, 'label': 'Own set', 'ref': 'FR-005', 'control': 'Side panel', 'tone': 'open', 'description': 'The pick list for a tenant\'s own engines and its keys is not drawn.'}],
    [{'action': 'Limits and usage (menu)', 'to': 'WF-46'}, {'action': 'Tenants (menu)', 'to': 'WF-42'}],
    {'states': ['Unsaved changes', 'Voice length out of range'], 'detail': ['Catalogue of engines and costs', 'Own-set pick list'], 'most': 'The catalogue is not drawn because it is not yet agreed.'},
    intro='Sets the default models and avatar for every tenant and maps a tenant to its own set.')

spec('WF-46', [
    {'n': 1, 'label': 'Usage table', 'ref': 'FR-006', 'control': 'Table with bars', 'description': 'Per tenant: assistant questions, language-model calls and speech minutes against the limit. Bars turn amber at 80% and red at 100%.'},
    {'n': 2, 'label': '80% warning', 'ref': 'FR-006', 'control': 'Note', 'description': 'Names the tenants that passed 80% of a limit. Their administrators are warned too.'},
    {'n': 3, 'label': 'Set limits', 'ref': 'FR-006', 'control': 'Side panel', 'description': 'Monthly limits, the tenant\'s voice conversation length, and switches for the language-model fallback, WhatsApp sharing and public API access.'},
    {'n': 4, 'label': 'Month and Export', 'ref': 'FR-006', 'control': 'Dropdown and button', 'description': 'Switches the period and exports the figures. Invoicing is outside the platform.'},
    {'n': 5, 'label': 'At the limit', 'ref': 'FR-006', 'control': 'Rule', 'description': 'The capability stops with a clear message; the assistant keeps answering from approved content only.'}],
    [{'action': 'Tenants (menu)', 'to': 'WF-42'}, {'action': 'Models and avatar (menu)', 'to': 'WF-45'}],
    {'states': ['Over 100%', 'No limit set', 'Loading'], 'detail': ['Trend over several months'], 'most': 'Usage over time is not drawn.'},
    intro='The platform administrator sets the limits that tenants see on their own Usage and limits page (WF-38). Figures are sample data.')
