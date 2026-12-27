(function () {
const {useState} = React;
function Screen() {
  const [u, setU] = useState(''); const [p, setP] = useState(''); const [c, setC] = useState(''); const [tried, setTried] = useState(false);
  const okU = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.trim());
  const eU = tried && !u.trim() ? 'Enter your user name.' : (tried && !okU ? 'Use your work email address.' : '');
  const eP = tried && !p ? 'Enter your password.' : (tried && p.length < 8 ? 'The password has at least 8 characters.' : '');
  const eC = tried && !/^\d{6}$/.test(c) ? 'Enter the 6-digit code from your authenticator app.' : '';
  const go = () => { setTried(true); if (!okU || p.length < 8 || !/^\d{6}$/.test(c)) return; wfToast('ok', 'Signed in as platform administrator.'); WFGo('WF-42'); };
  return <AppShell active="WF-41" title="Sign in" subtitle="Platform console · Deepmindz staff only">
    <div style={{maxWidth: 420, margin: '8px auto'}}>
      <Panel title="Platform administrator">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <Input label="User name (work email)" required mark={<Mark n={1}/>} value={u} onChange={setU} placeholder="name@deepmindz.example" error={eU}/>
          <Input label="Password" required mark={<Mark n={2}/>} type="password" value={p} onChange={setP} error={eP}/>
          <Input label="One-time code" required mark={<Mark n={3}/>} value={c} onChange={v => setC(v.replace(/\D/g, '').slice(0, 6))} placeholder="6 digits" error={eC} hint="From your authenticator app."/>
          <Btn variant="primary" block onClick={go}>Sign in<Mark n={4}/></Btn>
          <div><a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); wfNotBuilt('Forgot password'); }} style={{fontSize: 14}}>Forgot password?</a></div>
        </div></Panel>
      <Note>Sample screen. Any email, a password of 8 or more characters and any 6 digits signs in. This console is separate from the tenant administration sign-in.</Note>
    </div>
  </AppShell>;
}
WFScreen('WF-41', Screen);
})();
