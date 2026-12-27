(function () {
const {useState} = React;
const FULL = [
  ['What we keep', 'We keep your name, mobile number, the dealer you registered at, your progress, your quiz scores and your certificate. We do not keep anything about children, no Aadhaar number, and no face or voice recordings.'],
  ['Why we keep it', 'To run the programme, to show you where you left off and to issue and check your Safety Ready certificate.'],
  ['Messages', 'If you agree, we may send you messages about your progress and your certificate by text message.'],
  ['Learning from the programme', 'If you agree, your answers may be used, without your name, to improve the lessons.'],
  ['Changing your mind', 'You can withdraw any of these choices later. We then stop that use.']];
function Screen() {
  const [c, setC] = useStore('consent', {learn: true, msgs: true, insight: false});
  const [open, setOpen] = useState(false);
  const row = (key, title, text, locked, n) => <div style={{display: 'flex', gap: 12, alignItems: 'flex-start', padding: 14, border: '1px solid var(--c-line)', borderRadius: 14, background: '#fff', minHeight: 56}}>
    <input type="checkbox" aria-label={title} checked={locked ? true : !!c[key]} disabled={locked} onChange={e => setC({...c, [key]: e.target.checked})} style={{width: 24, height: 24, accentColor: '#E31B22', flex: 'none', marginTop: 2}}/>
    <div style={{flex: 1}}><div style={{font: '700 15px Inter'}}>{title}{locked && <span style={{font: '500 12px Inter', color: 'var(--c-sec)'}}> · needed for the programme</span>}{n && <Mark n={n} open={n === 2}/>}</div>
      <div style={{font: '400 14px/1.5 Inter', color: 'var(--c-sec)', marginTop: 2}}>{text}</div></div></div>;
  return <CShell narrow back onBack={() => WFGo('WF-02')} title={<span>What you agree to<Mark n={1}/></span>}
    assistant={<Assistant compact text="Here is what we keep and why, in a few lines. You can read the full text below."/>}
    action={<><CBtn onClick={() => { wfToast('ok', 'Your choices are saved. Tick the box to agree.'); WFGo('WF-02'); }}>Back to registration<Mark n={6}/></CBtn></>}>
    <Ask id="CQ-10"><div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
      {row('learn', 'My learning record', 'Keep my name, mobile number, progress and scores so I can finish the programme and get my certificate.', true, 2)}
      {row('msgs', 'Messages', 'Send me messages about my progress and certificate.')}
      {row('insight', 'Improve the lessons', 'Use my answers, without my name, to improve the lessons.')}
    </div></Ask>
    <div style={{padding: '12px 14px', background: 'var(--c-surface)', borderRadius: 12, font: '500 14px/1.5 Inter', color: 'var(--c-sec)', display: 'flex', gap: 8}}><Ic name="shield-check" size={18}/><span>We keep nothing about children, no Aadhaar number, and no face or voice recordings.<Mark n={3}/></span></div>
    <div><button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{all: 'unset', cursor: 'pointer', minHeight: 48, display: 'flex', alignItems: 'center', gap: 8, font: '700 15px Inter', color: 'var(--c-red-dark)'}}>
      {open ? 'Hide the full text' : 'Read the full text'}<Ic name={open ? 'chevron-up' : 'chevron-down'} size={18}/><Mark n={4}/></button>
      {open && <div style={{border: '1px solid var(--c-line)', borderRadius: 14, padding: 16, maxHeight: 300, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 12}}>
        <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample content: the real text comes from {CT.name}.</div>
        {FULL.map(([h, t]) => <div key={h}><div style={{font: '700 14px Inter'}}>{h}</div><div style={{font: '400 14px/1.55 Inter', color: 'var(--c-text)'}}>{t}</div></div>)}</div>}</div>
    <div style={{font: '500 14px/1.5 Inter', color: 'var(--c-sec)'}}>You can change these choices later from the menu.<Mark n={5}/></div>
  </CShell>;
}
WFScreen('WF-03', Screen);
})();
