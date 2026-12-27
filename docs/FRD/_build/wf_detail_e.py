# executed inside wf.py (after wf_detail.py): admin screens WF-32, 34..39; customer queries CQ-50 to CQ-57
def _q(wf, area, question, assumption, cid):
    return m.add_query({'id': cid, 'wf': wf, 'area': area, 'question': question, 'assumption': assumption})

spec('WF-32', [
    {'n': 1, 'label': 'Unanswered tab', 'ref': 'FR-026', 'control': 'Tab with count', 'description': 'Questions the assistant could not answer from the approved answers: the question, how many times it was asked, the last date and the dealer.'},
    {'n': 2, 'label': 'Language-model answers tab', 'ref': 'FR-026', 'control': 'Tab with count', 'description': 'Answers the language model gave when no approved answer matched. Customers see them labelled "Agent response".'},
    {'n': 3, 'label': 'Add as approved answer', 'ref': 'FR-048', 'control': 'Button, opens a side panel', 'description': 'Opens a panel with the answer text in English and Hindi. It is saved as a draft and goes live only after review. "Not relevant" removes the question from the list.'},
    {'n': 4, 'label': 'Actions on a language-model answer', 'ref': 'FR-026', 'control': 'Buttons', 'description': 'Turn a good answer into an approved answer, mark it not relevant, or flag it for the safety team.'},
    {'n': 5, 'label': 'Flag for the safety team', 'ref': 'FR-026', 'control': 'Status label and button', 'tone': 'open', 'description': 'A flagged answer is marked in red and sent to the safety team. Who the safety team is and how it is told is not defined.', 'query': {'text': 'Who is the safety team and how should flagged answers reach them?', 'ref': 'CQ-51'}},
    {'n': 6, 'label': 'Approval of added answers', 'ref': 'FR-048', 'control': 'Rule', 'tone': 'open', 'description': 'The FRD says answers are published only after approval by named people. Who approves answers that come from this list is not agreed.', 'query': {'text': 'Who approves an answer added from the unanswered list?', 'ref': 'CQ-50'}}],
    [{'action': 'Assistant settings link', 'to': 'WF-31'}, {'action': 'Menu: Dashboard', 'to': 'WF-26', 'note': 'Through the left menu'}],
    {'states': ['Nothing waiting', 'Hindi answer missing', 'Filter returns nothing'], 'detail': ['Sorting by times asked', 'Reviewer name and date on a draft'], 'most': 'The review step that publishes a draft is on the content screens, not here.'},
    intro='The tenant reviews what the assistant could not answer and what the language model answered, and turns good ones into approved answers. Sample content.')
_q('WF-32', 'Approval of added answers', 'Who approves an answer that is added from the unanswered list, and how quickly?', 'The content owner approves it; it stays a draft until then.', 'CQ-50')
_q('WF-32', 'Flagged answers', 'Who is the safety team, and how should flagged language-model answers reach them (list, email, report)?', 'Flagged answers appear in a list for the content owner; no email in the first release.', 'CQ-51')

spec('WF-34', [
    {'n': 1, 'label': 'Pass mark', 'ref': 'FR-027', 'control': 'Number field, 1 to 10', 'tone': 'open', 'description': 'Correct answers needed out of 10 to pass the quiz. Skipping a question is allowed and counts as not correct. The sample value is 7.', 'query': {'text': 'What is the pass mark of the quiz?', 'ref': 'CQ-52'}},
    {'n': 2, 'label': 'Idle time and notice', 'ref': 'FR-012', 'control': 'Two number fields', 'description': 'After 90 seconds without a touch, a 20 second "Are you still there?" notice shows, then the session ends. Both are tenant settings.'},
    {'n': 3, 'label': 'Languages', 'ref': 'FR-004', 'control': 'Two switches', 'description': 'English and Hindi. At least one must stay on.'},
    {'n': 4, 'label': 'Unlock order and certificate', 'ref': 'FR-022', 'control': 'Dropdown and switch', 'tone': 'open', 'description': 'Stages open in sequence, or all are open. The "Safety Ready" certificate can be switched off.', 'query': {'text': 'Must stages be taken in order?', 'ref': 'CQ-08'}},
    {'n': 5, 'label': 'Save', 'ref': 'FR-004', 'control': 'Primary button', 'description': 'Checks every field, then saves and says so. Discard puts the saved values back.'}],
    [{'action': 'Branding link', 'to': 'WF-33'}, {'action': 'Menu: Assistant settings', 'to': 'WF-31', 'note': 'Through the left menu'}],
    {'states': ['Unsaved changes', 'A field in error', 'Saved'], 'detail': ['Change history of settings'], 'most': 'Who changed a setting and when is not shown.'},
    intro='The settings that decide how the programme runs. They apply to new sessions after saving.')
_q('WF-34', 'Pass mark', 'What is the pass mark of the quiz, and may a customer retake it?', 'Seven correct out of ten; unlimited retakes.', 'CQ-52')

spec('WF-35', [
    {'n': 1, 'label': 'Dealer list', 'ref': 'FR-003', 'control': 'Table with search and city filter', 'description': 'Each dealer with city, dealer code, customers registered and status.'},
    {'n': 2, 'label': 'Add dealer', 'ref': 'FR-003', 'control': 'Button, opens a side panel', 'description': 'Name, city and dealer code. The code must be new. On saving, the QR code shows at once.'},
    {'n': 3, 'label': 'QR code', 'ref': 'FR-007', 'control': 'Button, opens a side panel', 'description': 'Shows the dealer\'s QR code with Download and Print. A customer who scans it lands in the programme with this dealer already chosen.'},
    {'n': 4, 'label': 'Bulk upload', 'ref': 'FR-003', 'control': 'Button, placeholder', 'description': 'Upload many dealers from one file. Drawn as a placeholder; not in the first release.'},
    {'n': 5, 'label': 'Dealer list and code format', 'ref': 'FR-003', 'control': 'Data', 'tone': 'open', 'description': 'The dealer list and the code format come from Hero.', 'query': {'text': 'Please send the dealer list and the format of the dealer code.', 'ref': 'CQ-53'}}],
    [{'action': 'Customers of this dealer', 'to': 'WF-36'}, {'action': 'Menu: Dashboard', 'to': 'WF-26', 'note': 'Through the left menu'}],
    {'states': ['No dealer found', 'Inactive dealer scanned by a customer'], 'detail': ['Edit dealer', 'Move a dealer to another city', 'Real QR picture'], 'most': 'The QR in this mock-up is a sample picture, not a working code.'},
    intro='The tenant keeps its dealers here and prints each dealer\'s QR code for the showroom.')
_q('WF-35', 'Dealer list', 'Can Hero send the dealer list and the dealer code format, and should dealers be added one by one or in bulk?', 'One by one for the first release; bulk upload later.', 'CQ-53')

spec('WF-36', [
    {'n': 1, 'label': 'Customer list', 'ref': 'FR-043', 'control': 'Table, search, dealer and stage filters', 'description': 'Name, customer ID, dealer, stage and progress. A row opens the customer record.'},
    {'n': 2, 'label': 'Masked mobile number', 'ref': 'FR-015', 'control': 'Text', 'tone': 'open', 'description': 'Only the last four digits show. The platform keeps only the data it needs.', 'query': {'text': 'May staff ever see the full mobile number of a customer?', 'ref': 'CQ-54'}},
    {'n': 3, 'label': 'Stage', 'ref': 'FR-022', 'control': 'State label', 'description': 'Awareness, Education, Assessment or Completed.'},
    {'n': 4, 'label': 'Customer record', 'ref': 'FR-029', 'control': 'Side panel', 'description': 'Name, masked mobile, dealer, status of each stage, quiz score out of 10 and certificate serial number.'},
    {'n': 5, 'label': 'Privacy rule for staff', 'ref': 'FR-015', 'control': 'Rule', 'tone': 'open', 'description': 'What staff may see and export is not yet agreed.', 'query': {'text': 'May staff ever see the full mobile number of a customer?', 'ref': 'CQ-54'}}],
    [{'action': 'See in certificates register', 'to': 'WF-37'}, {'action': 'Public check page', 'to': 'WF-24'}, {'action': 'Menu: Dashboard', 'to': 'WF-26', 'note': 'Through the left menu'}],
    {'states': ['No customer matches', 'Customer who skipped questions'], 'detail': ['Delete customer data on request', 'Awareness check results'], 'most': 'Hazard check results are not part of the first release.'},
    intro='Who registered and how far each one has come. Sample customers; the customer who registered in the customer app appears at the top.')
_q('WF-36', 'Customer data for staff', 'May staff ever see the full mobile number of a customer, and may they export the list?', 'No. The number is masked; the export has no mobile number.', 'CQ-54')

spec('WF-37', [
    {'n': 1, 'label': 'Certificate list', 'ref': 'FR-030', 'control': 'Table, search and status filter', 'description': 'Serial number, name, dealer, date issued and status. The tiles above show how many are valid or revoked.'},
    {'n': 2, 'label': 'Status', 'ref': 'FR-030', 'control': 'State label', 'description': 'Valid or Revoked. A revoked certificate shows the reason.'},
    {'n': 3, 'label': 'Verify', 'ref': 'FR-030', 'control': 'Button', 'description': 'Opens the public check page that anyone can reach by scanning the certificate\'s QR code.'},
    {'n': 4, 'label': 'Revoke', 'ref': 'FR-030', 'control': 'Menu item with confirmation and reason', 'tone': 'open', 'description': 'Asks the administrator to confirm and to give a reason. The FRD does not mention revoking; this is our proposal.', 'query': {'text': 'Can a certificate be revoked, who may do it, and for which reasons?', 'ref': 'CQ-55'}},
    {'n': 5, 'label': 'Revoke rule', 'ref': 'FR-030', 'control': 'Rule', 'tone': 'open', 'description': 'The public page would show a revoked certificate as not valid.', 'query': {'text': 'Can a certificate be revoked, who may do it, and for which reasons?', 'ref': 'CQ-55'}}],
    [{'action': 'Verify', 'to': 'WF-24'}, {'action': 'View customer', 'to': 'WF-36'}, {'action': 'Menu: Dashboard', 'to': 'WF-26', 'note': 'Through the left menu'}],
    {'states': ['No certificate yet', 'No match'], 'detail': ['Re-issue after a name correction', 'Certificate preview'], 'most': 'Re-issuing a certificate is not drawn.'},
    intro='Every "Safety Ready" certificate the tenant has issued. Sample content.')
_q('WF-37', 'Revoking a certificate', 'Can a certificate be revoked, who may do it, and for which reasons?', 'The tenant administrator may revoke with a written reason; the public page then says it is not valid.', 'CQ-55')

spec('WF-38', [
    {'n': 1, 'label': 'Usage against the limit', 'ref': 'FR-006', 'control': 'Cards with progress bars', 'description': 'Assistant questions, language-model calls and speech minutes used, against the limits set for the tenant, with what is left.'},
    {'n': 2, 'label': 'Warning at 80%', 'ref': 'FR-006', 'control': 'Warning message and state label', 'description': 'A message and an amber label show once a figure passes 80% of its limit.'},
    {'n': 3, 'label': 'Request a change', 'ref': 'FR-006', 'control': 'Button, opens a side panel', 'description': 'Limits are set by the platform owner. The tenant sends a request with the new number and the reason.'},
    {'n': 4, 'label': 'Period', 'ref': 'FR-006', 'control': 'Dropdown', 'description': 'This month or last month.'},
    {'n': 5, 'label': 'What happens at the limit', 'ref': 'FR-006', 'control': 'Rule', 'tone': 'open', 'description': 'Our proposal is that at 100% the assistant answers from approved content only.', 'query': {'text': 'What should happen when a limit is reached, and what are the limits for Hero?', 'ref': 'CQ-56'}}],
    [{'action': 'Menu: Dashboard', 'to': 'WF-26', 'note': 'Through the left menu'}, {'action': 'Menu: Assistant settings', 'to': 'WF-31', 'note': 'Through the left menu'}],
    {'states': ['Limit reached', 'No usage yet'], 'detail': ['Daily chart', 'Cost view'], 'most': 'The customer pays for cloud and providers, so a cost view may be wanted later.'},
    intro='Read-only view of usage against the limits. Only the platform owner can change a limit.')
_q('WF-38', 'Limits', 'What are the monthly limits for Hero, and what should happen when one is reached?', 'Limits of 5,000 assistant questions, 1,000 language-model calls and 3,000 speech minutes; at the limit the assistant uses approved answers only.', 'CQ-56')

spec('WF-39', [
    {'n': 1, 'label': 'User list', 'ref': 'FR-014', 'control': 'Table', 'description': 'Name, email, role and status (Active or Invited).'},
    {'n': 2, 'label': 'Invite user', 'ref': 'FR-014', 'control': 'Button, opens a side panel', 'description': 'Name, email and role. The email must be valid and new. The person gets an email to set a password.'},
    {'n': 3, 'label': 'Role', 'ref': 'FR-014', 'control': 'Dropdown in the panel', 'description': 'Tenant administrator or Content owner. The sign-in carries the role and decides what the person sees.'},
    {'n': 4, 'label': 'Remove and resend', 'ref': 'FR-014', 'control': 'Row menu with confirmation', 'description': 'Removing asks for confirmation. You cannot remove yourself or the last tenant administrator. An invitation can be sent again.'},
    {'n': 5, 'label': 'Roles in the first release', 'ref': 'FR-014', 'control': 'Rule', 'tone': 'open', 'description': 'Two roles are drawn. More may be needed.', 'query': {'text': 'Are two roles enough for Hero, and who will be the first tenant administrator?', 'ref': 'CQ-57'}}],
    [{'action': 'Menu: Dashboard', 'to': 'WF-26', 'note': 'Through the left menu'}, {'action': 'Menu: Programme settings', 'to': 'WF-34', 'note': 'Through the left menu'}],
    {'states': ['Invitation expired', 'Only one administrator left'], 'detail': ['Change role', 'Sign-in history'], 'most': 'Change role is shown as a message only.'},
    intro='The tenant invites its own staff and sets their roles. Sample users.')
_q('WF-39', 'Roles', 'Are two roles (Tenant administrator, Content owner) enough for Hero, and who will be the first tenant administrator?', 'Two roles for the first release; Hero names the first administrator.', 'CQ-57')
