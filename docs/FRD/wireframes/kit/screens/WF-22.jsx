(function () {
function Screen() {
  const [c, setC] = useStore('cust', {name: 'Rahul', mobile: '9876543221'});
  const [, setQ] = useStore('quiz', {passed: false});
  const again = () => { setC({name: '', mobile: ''}); setQ({passed: false}); WFGo('WF-01'); };
  return <CShell narrow onMenu={() => wfToast('info', 'The session has ended. Start again to use the menu.')}>
    <Ask id="CQ-03">
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, padding: '24px 0'}}>
      <div style={{width: 72, height: 72, borderRadius: '50%', background: 'var(--c-tint)', display: 'grid', placeItems: 'center'}}><Ic name="log-out" size={32} color="#E31B22"/></div>
      <h2 style={{font: '700 24px/1.25 Inter', margin: 0}}>Your session has ended<Mark n={1}/></h2>
      <p style={{font: '400 16px/1.5 Inter', color: 'var(--c-sec)', margin: 0, maxWidth: 380}}>Thank you{c.name ? ', ' + c.name : ''}. Your progress is saved. Your details are no longer shown on this screen.<Mark n={2}/></p>
    </div></Ask>
    <CBtn onClick={again}>Start again<Mark n={3}/></CBtn>
    <Ask id="CQ-30"><div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample content. On a kiosk the app returns to the start by itself (proposal).<Mark n={4} open/></div></Ask>
  </CShell>;
}
WFScreen('WF-22', Screen);
})();
