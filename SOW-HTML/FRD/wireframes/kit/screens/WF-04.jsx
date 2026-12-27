(function () {
const {useState, useRef} = React;
function Screen() {
  const [c] = useStore('cust', {name: 'Rahul', mobile: '9876543221'});
  const [d, setD] = useState(['', '', '', '', '', '']); const [err, setErr] = useState(''); const refs = useRef([]);
  const set = (i, v) => { v = v.replace(/\D/g, '').slice(-1); const n = d.slice(); n[i] = v; setD(n); setErr(''); if (v && i < 5) refs.current[i + 1].focus(); };
  const verify = () => {
    const code = d.join('');
    if (code.length < 6) return setErr('Enter all 6 digits.');
    if (code === '000000') return setErr('That code is not right. Please try again.');
    wfToast('ok', 'Verified. Your Customer ID is created.'); WFGo('WF-05');
  };
  const m = (c.mobile || '9876543221');
  return <CShell narrow back onBack={() => WFGo('WF-02')} title="Enter the code"
    assistant={<Assistant compact text="I've sent a 6-digit code by text message. Type it here."/>}
    action={<CBtn onClick={verify}>Verify<Mark n={3}/></CBtn>}>
    <div style={{font: '400 15px/1.5 Inter', color: 'var(--c-sec)'}}>Code sent to <b style={{color: 'var(--c-text)'}}>+91 {m.slice(0, 2)}xxxxxx{m.slice(-2)}</b>. <a href="#" onClick={e => { e.preventDefault(); WFGo('WF-02'); }} style={{color: 'var(--c-red-dark)', fontWeight: 600}}>Change number</a></div>
    <div style={{display: 'flex', gap: 10, justifyContent: 'center'}}>{d.map((x, i) => <input key={i} ref={el => refs.current[i] = el} value={x} inputMode="numeric" aria-label={'Digit ' + (i + 1)} onChange={e => set(i, e.target.value)}
      style={{width: 48, height: 60, textAlign: 'center', font: '700 24px Inter', border: `1.5px solid ${err ? '#B3261E' : 'var(--c-ctl)'}`, borderRadius: 12, background: '#fff', color: 'var(--c-text)'}}/>)}<Mark n={1}/></div>
    {err && <div style={{font: '500 14px Inter', color: '#B3261E', textAlign: 'center'}}>{err}</div>}
    <Ask id="CQ-07" style={{textAlign: 'center'}}><a href="#" onClick={e => { e.preventDefault(); wfToast('ok', 'A new code has been sent.'); }} style={{font: '600 14px Inter', color: 'var(--c-red-dark)'}}>Resend code</a> <span style={{font: '400 14px Inter', color: 'var(--c-sec)'}}>(available after 30 seconds)</span><Mark n={2} open/></Ask>
  </CShell>;
}
WFScreen('WF-04', Screen);
})();
