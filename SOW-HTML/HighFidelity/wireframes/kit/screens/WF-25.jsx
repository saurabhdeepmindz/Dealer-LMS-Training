(function () {
const {useState} = React;
function Screen() {
  const [u, setU] = useState(''); const [p, setP] = useState(''); const [tried, setTried] = useState(false);
  const eU = tried && !u.trim() ? 'Enter your user name.' : (tried && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.trim()) ? 'Use your work email address.' : '');
  const eP = tried && !p ? 'Enter your password.' : (tried && p.length < 8 ? 'The password has at least 8 characters.' : '');
  const go = () => {
    setTried(true);
    if (!u.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.trim()) || p.length < 8) return;
    wfToast('ok', 'Signed in as tenant administrator.'); WFGo('WF-26');
  };
  return <AppShell active="WF-25" title="Sign in" subtitle={CT.name + ' · ' + CT.programme + ' administration'}>
    <div style={{maxWidth: 420, margin: '8px auto'}}>
      <Panel title="Tenant administrator">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <Input label="User name (work email)" required mark={<Mark n={1}/>} value={u} onChange={setU} placeholder="name@herocorp.example" error={eU}/>
          <Input label="Password" required mark={<Mark n={2}/>} type="password" value={p} onChange={setP} error={eP}/>
          <Btn variant="primary" block onClick={go}>Sign in<Mark n={3}/></Btn>
          <div><a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); wfNotBuilt('Forgot password'); }} style={{fontSize: 14}}>Forgot password?</a><Mark n={4} open/></div>
        </div></Panel>
      <Ask id="CQ-32"><div style={{fontSize: 13, color: 'var(--wf-muted)'}}>Sample screen. Any email and a password of 8 or more characters signs in.<Mark n={5} open/></div></Ask>
    </div>
  </AppShell>;
}
WFScreen('WF-25', Screen);
})();
