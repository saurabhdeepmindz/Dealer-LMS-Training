(function () {
const {useState} = React;
const ROLES = ['Tenant administrator', 'Content owner'];
const U0 = [
  {id: 'u1', name: 'Anita Kapoor', email: 'anita.kapoor@example.in', role: 'Tenant administrator', status: 'Active', me: true},
  {id: 'u2', name: 'Vikram Chauhan', email: 'vikram.chauhan@example.in', role: 'Tenant administrator', status: 'Active'},
  {id: 'u3', name: 'Rohit Malhotra', email: 'rohit.malhotra@example.in', role: 'Content owner', status: 'Active'},
  {id: 'u4', name: 'Meera Iyer', email: 'meera.iyer@example.in', role: 'Content owner', status: 'Invited'}];
function Screen() {
  const [list, setList] = useStore('userList', U0);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [role, setRole] = useState(ROLES[1]); const [err, setErr] = useState({});
  const openInvite = () => { setName(''); setEmail(''); setRole(ROLES[1]); setErr({}); setOpen(true); };
  const invite = () => {
    const e = {};
    if (!name.trim()) e.name = 'Enter the name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) e.email = 'Enter a valid email address.';
    else if (list.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) e.email = 'This person is already a user.';
    setErr(e); if (Object.keys(e).length) return;
    setList(list.concat([{id: 'u' + Date.now(), name: name.trim(), email: email.trim(), role, status: 'Invited'}]));
    setOpen(false); wfToast('ok', 'Invitation sent to ' + email.trim() + '.');
  };
  const remove = async u => {
    if (u.me) { wfToast('warn', 'You cannot remove yourself.'); return; }
    if (u.role === 'Tenant administrator' && list.filter(x => x.role === u.role).length < 2) { wfToast('warn', 'Keep at least one tenant administrator.'); return; }
    const ok = await wfConfirm({title: 'Remove ' + u.name + '?', body: 'They lose access at once. Content they created stays.', ok: 'Remove', danger: true});
    if (ok) { setList(list.filter(x => x.id !== u.id)); wfToast('ok', u.name + ' removed.'); }
  };
  const rows = list.map(u => ({key: u.id, sort: {name: u.name, role: u.role, status: u.status}, name: u.me ? u.name + ' (you)' : u.name, email: u.email, role: u.role,
    status: <Pill tone={u.status === 'Active' ? 'ok' : 'warn'}>{u.status}</Pill>,
    act: <RowMenu items={[u.status === 'Invited' ? {label: 'Resend invitation', icon: 'send', onClick: () => wfToast('ok', 'Invitation sent again to ' + u.email + '.')} : null,
      {label: 'Change role', icon: 'shield', onClick: () => wfToast('info', 'Change role is on the same drawer as Invite in the real screen.')}, u.me ? null : {label: 'Remove', icon: 'trash-2', danger: true, onClick: () => remove(u)}]}/>}));
  return <AppShell active="WF-39" title="Users and roles" subtitle="Staff who run the programme for your tenant (sample users)"
    actions={<><Btn variant="primary" icon="user-plus" onClick={openInvite}>Invite user</Btn><Mark n={2}/></>}>
    <Panel title={<span>Users ({list.length})<Mark n={1}/></span>} pad={false}>
      <DataTable cardTitle="name" cardSub="email" columns={[{key: 'name', label: 'Name', sortable: true}, {key: 'email', label: 'Email', hide: 'tablet'}, {key: 'role', label: <span>Role<Mark n={3}/></span>, sortable: true}, {key: 'status', label: 'Status', sortable: true}, {key: 'act', label: <span>Actions<Mark n={4}/></span>}]} rows={rows}/></Panel>
    <Panel title="What each role can do" sub="Sample wording">
      <KV cols={2} pairs={[['Tenant administrator', 'Dashboard, dealers, customers, certificates, usage, settings and users.'], ['Content owner', 'Lessons, quiz questions, approved answers and review of assistant answers.']]}/></Panel>
    <Ask id="CQ-57"><div style={{font: '500 13px Inter', color: 'var(--wf-muted)'}}>Two roles are our proposal for the first release. Hero may need more, for example a read-only viewer. <Mark n={5} open/></div></Ask>
    <Drawer open={open} title="Invite user" sub="They get an email to set a password" onClose={() => setOpen(false)} footer={<><Btn onClick={() => setOpen(false)}>Cancel</Btn><Btn variant="primary" onClick={invite}>Send invitation</Btn></>}>
      <div style={{display: 'grid', gap: 14}}>
        <Input label="Full name" required value={name} onChange={setName} error={err.name} placeholder="Example: Sneha Reddy"/>
        <Input label="Email address" required type="email" value={email} onChange={setEmail} error={err.email} placeholder="name@company.in"/>
        <Select label="Role" required value={role} options={ROLES} onChange={setRole}/>
        <Note>{role === ROLES[0] ? 'Can change settings, invite and remove users.' : 'Can edit lessons, questions and answers. Cannot change settings or users.'}</Note></div></Drawer>
  </AppShell>;
}
WFScreen('WF-39', Screen);
})();
