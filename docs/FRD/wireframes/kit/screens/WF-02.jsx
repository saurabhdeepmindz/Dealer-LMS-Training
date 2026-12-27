(function () {
const {useState} = React;
function Screen() {
  const [c, setC] = useStore('cust', {name: '', mobile: ''});
  const [name, setName] = useState(c.name); const [mob, setMob] = useState(c.mobile); const [ok, setOk] = useState(false); const [err, setErr] = useState({});
  const send = () => {
    const e = {};
    if (!name.trim()) e.name = 'Please enter your name.';
    if (!/^[6-9]\d{9}$/.test(mob)) e.mob = 'Enter a 10-digit mobile number.';
    if (!ok) e.ok = 'Please agree to continue.';
    setErr(e); if (Object.keys(e).length) return;
    setC({name: name.trim(), mobile: mob}); wfToast('ok', 'Code sent to +91 ' + mob.slice(0, 2) + 'xxxxxx' + mob.slice(-2)); WFGo('WF-04');
  };
  return <CShell narrow back onBack={() => WFGo('WF-01')} title="Create your profile"
    assistant={<Assistant compact text="Tell me your name and mobile number. I'll send a code to check it's you."/>}
    action={<CBtn onClick={send}>Send code<Mark n={5}/></CBtn>}>
    <div style={{padding: '10px 12px', background: 'var(--c-surface)', borderRadius: 10, font: '500 14px Inter', color: 'var(--c-sec)', display: 'flex', gap: 8, alignItems: 'center'}}><Ic name="map-pin" size={16}/>You are at: <b style={{color: 'var(--c-text)'}}>Sharma Motors, Jaipur</b> (from the QR code)<Mark n={1}/></div>
    <div><Field label="Your name" value={name} onChange={v => { setName(v); setErr({...err, name: ''}); }} placeholder="e.g. Rahul Verma" error={err.name}/><Mark n={2}/></div>
    <div><Field label="Mobile number" prefix="+91" inputMode="numeric" maxLength={10} value={mob} onChange={v => { setMob(v.replace(/\D/g, '')); setErr({...err, mob: ''}); }} placeholder="98XXXXXXXX" error={err.mob}/><Mark n={3}/></div>
    <Ask id="CQ-06"><label style={{display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer'}}>
      <input type="checkbox" checked={ok} onChange={e => { setOk(e.target.checked); setErr({...err, ok: ''}); }} style={{width: 24, height: 24, accentColor: '#E31B22', flex: 'none', marginTop: 2}}/>
      <span style={{font: '400 14px/1.5 Inter'}}>I agree that {CT.name} and its dealer may keep my details to run this programme and issue my certificate. <a href="#" onClick={e => { e.preventDefault(); WFGo('WF-03'); }} style={{color: 'var(--c-red-dark)', fontWeight: 600}}>Read what you agree to</a><Mark n={4} open/></span></label>
      {err.ok && <div style={{font: '500 13px Inter', color: '#B3261E', marginTop: 4}}>{err.ok}</div>}</Ask>
  </CShell>;
}
WFScreen('WF-02', Screen);
})();
