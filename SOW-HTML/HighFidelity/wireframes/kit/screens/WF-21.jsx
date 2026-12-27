(function () {
const {useState, useEffect} = React;
function Screen() {
  const [secs, setSecs] = useState(20);
  useEffect(() => {
    const t = setInterval(() => setSecs(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (secs === 0) WFGo('WF-22'); }, [secs]);
  return <CShell narrow title="Hazard scenarios" onMenu={() => wfToast('info', 'Close the notice first.')}>
    <div style={{position: 'relative', minHeight: 440}}>
      <div aria-hidden="true" style={{display: 'flex', flexDirection: 'column', gap: 12, opacity: .5}}>
        <div style={{height: 150, borderRadius: 16, background: 'var(--c-surface)', border: '1px solid var(--c-line)'}}/>
        <div style={{height: 20, width: '80%', borderRadius: 6, background: 'var(--c-line)'}}/>
        <div style={{height: 20, width: '60%', borderRadius: 6, background: 'var(--c-line)'}}/>
        <div style={{height: 52, borderRadius: 12, background: 'var(--c-line)'}}/></div>
      <Ask id="CQ-02" style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(20,24,30,.55)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14}}>
        <div role="alertdialog" aria-modal="true" aria-label="Are you still there?" style={{background: '#fff', borderRadius: 20, padding: 22, width: '100%', maxWidth: 360, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{font: '700 22px Inter'}}>Are you still there?<Mark n={1}/></div>
          <div style={{font: '400 15px/1.5 Inter', color: 'var(--c-sec)'}}>This session will end soon to keep your details safe.</div>
          <div aria-live="polite" style={{font: '700 44px/1 Inter', color: secs <= 5 ? '#B3261E' : 'var(--c-red-dark)'}}>{secs}<span style={{font: '500 15px Inter', color: 'var(--c-sec)'}}> s</span><Mark n={2}/></div>
          <CBtn onClick={() => WFGo('WF-05')}>I'm still here<Mark n={3}/></CBtn>
          <CBtn variant="secondary" onClick={() => WFGo('WF-22')}>Exit session<Mark n={4}/></CBtn>
        </div></div></Ask>
    </div>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample content. The counter really counts down and ends the session at zero.</div>
  </CShell>;
}
WFScreen('WF-21', Screen);
})();
