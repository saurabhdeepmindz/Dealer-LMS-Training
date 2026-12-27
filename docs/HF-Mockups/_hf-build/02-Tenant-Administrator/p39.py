from hfkit import *
from tenhelp import *

# WF-39 Users and roles. T-D13: two roles (Tenant administrator, Content owner); Hero names the first administrator (Rohit Sharma).
# Sample users: Rohit Sharma (signed in), Meera Nair (Content owner) from SAMPLE-DATA; Neha Kapoor and Arjun Iyer are extra sample names.
U = [
    ('Rohit Sharma', 'rohit.sharma@hero.example', 'Tenant administrator', 'Active', True),
    ('Neha Kapoor', 'neha.kapoor@hero.example', 'Tenant administrator', 'Active', False),
    ('Meera Nair', 'meera.nair@hero.example', 'Content owner', 'Active', False),
    ('Arjun Iyer', 'arjun.iyer@hero.example', 'Content owner', 'Invited', False),
]
TONE = {'Active': 'b-success', 'Invited': 'b-warning', 'Invitation expired': 'b-danger'}


def view(users, expired=None, last_admin=False):
    rows = []
    for n, e, r, s, me in users:
        if expired and n == expired:
            s = 'Invitation expired'
        name = f'<b>{n}</b>' + (' (you)' if me else '')
        admins = [u for u in users if u[2] == 'Tenant administrator']
        acts = ''
        if s == 'Invited':
            acts += '<button class="btn btn-text sm" type="button" data-toast="Invitation sent again.">Resend invitation</button>'
        if s == 'Invitation expired':
            acts += '<button class="btn btn-primary sm" type="button" data-toast="A new invitation was sent.">Send a new invitation</button>'
        guard = last_admin and r == 'Tenant administrator'
        acts += f'<button class="btn btn-text sm" type="button" data-toast="Change role opens the same panel as Invite user."{" disabled" if guard else ""}>Change role</button>'
        if not me:
            acts += f'<button class="btn btn-text sm" type="button" data-rm="{n}"{" disabled" if guard else ""}>Remove</button>'
        else:
            acts += f'<button class="btn btn-text sm" type="button" data-rm-me{" disabled" if guard else ""}>Remove</button>' if not last_admin else '<button class="btn btn-text sm" type="button" disabled>Remove</button>'
        rows.append([name, f'<span class="muted">{e}</span>', r, badge(s, TONE[s]), acts])
    extra = ''
    if expired:
        extra = alert('warning', 'An invitation has expired', 'The invitation to <strong>Arjun Iyer</strong> was sent on 04 Jan 2027 and was not used before it expired. Send a new one so he can set a password.', 'clock') + '<div style="height:16px"></div>'
    if last_admin:
        extra = alert('warning', 'Only one tenant administrator left', '<strong>Rohit Sharma</strong> is the only tenant administrator. Keep at least one: removing or changing this role is switched off until a second administrator is added (T-D13).', 'alert') + '<div style="height:16px"></div>'
    roles = card('What each role can do', '<dl class="dl"><dt>Tenant administrator</dt><dd>Dashboard, dealers, customers, certificates, usage, settings and users.</dd><dt>Content owner</dt><dd>Lessons, quiz questions, approved answers and review of assistant answers.</dd></dl>',
                 'Two roles for the first release; Hero may later need more, for example a read-only viewer (T-D13).')
    return (head('Users and roles', 'Staff who run the programme for Hero MotoCorp.', '<button class="btn btn-primary" type="button" data-open="invD">' + ic('plus', 'sm') + ' Invite user</button>')
            + extra + card(f'Users ({len(users)})', table(['Name', 'Email', 'Role', 'Status', 'act:Actions'], rows), pad=False) + roles)


main = crumbs('Users and roles') + views(
    main=view(U),
    expired=view(U, expired='Arjun Iyer'),
    last_admin=view([U[0], U[2], U[3]], last_admin=True))

modals = (drawer('invD', 'Invite user', '<form id="fInv" class="stack"><p class="muted" style="margin:0">They get an email to set a password.</p>'
                 + fld('in', 'Full name', 'Sneha Reddy', kind='input') + fld('ie', 'Email address', 'sneha.reddy@hero.example', kind='input', type='email')
                 + sel('ir', 'Role', ['Tenant administrator', 'Content owner'], 'Content owner', req=True)
                 + note('Content owner', 'Can edit lessons, questions and answers. Cannot change settings or users.') + '</form>',
                 '<button class="btn btn-neutral" type="button" data-close="invD">Cancel</button><button class="btn btn-primary" type="button" id="invGo">Send invitation</button>')
          + modal('rmM', 'Remove this user?', '<p style="margin:0"><b id="rmN"></b> loses access at once. Content they created stays.</p>',
                  '<button class="btn btn-neutral" type="button" data-close="rmM">Cancel</button><button class="btn btn-danger" type="button" id="rmGo">Remove</button>'))

js = r"""
var who = '';
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-toast]'); if (t && !t.disabled) A.toast('info', t.dataset.toast);
  var r = e.target.closest('[data-rm]'); if (r && !r.disabled) { who = r.dataset.rm; $('rmN').textContent = who; A.open('rmM'); }
  var m = e.target.closest('[data-rm-me]'); if (m && !m.disabled) A.toast('warning', 'You cannot remove yourself.');
});
$('invGo').onclick = function () { if (!A.validate($('fInv'))) return; A.close('invD'); A.toast('success', 'Invitation sent', 'To sneha.reddy@hero.example'); };
$('rmGo').onclick = function () { A.close('rmM'); A.toast('success', who + ' removed'); };
window.onState = function (s, v) { };
"""
page('HF-TEN-39-users-and-roles.html', 'Users and roles', 'users', sid('39'), 'wf-39-users-and-roles.html',
     states(('main', 'Main view'), ('invitation-expired', 'Invitation expired', 'expired'), ('only-one-administrator-left', 'Only one administrator left', 'last_admin'),
            ('invite-user', 'Invite user (dialog)', 'main', 'invD')), main, modals, js,
     desc='Invite staff and set their roles.')
