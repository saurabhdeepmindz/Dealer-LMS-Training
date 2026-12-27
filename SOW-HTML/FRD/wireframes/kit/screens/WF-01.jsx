(function () {
function Screen() {
  return <CShell narrow assistant={null}
    action={<><CBtn onClick={() => WFGo('WF-02')}>Get started<Mark n={4}/></CBtn><CBtn variant="secondary" onClick={() => WFGo('WF-04')}>I already registered</CBtn></>}>
    <div style={{textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', padding: '12px 0'}}>
      <Avatar size={96}/>
      <h1 style={{font: '700 26px/1.25 Inter', margin: 0}}>Welcome to {CT.programme}<Mark n={1}/></h1>
      <p style={{font: '400 16px/1.55 Inter', color: 'var(--c-sec)', margin: 0, maxWidth: 420}}>Learn road safety in three short stages and earn your Safety Ready certificate.</p>
      <div style={{width: '100%', maxWidth: 520}}><Assistant text={`Hi, I'm ${CT.assistant}. I'll guide you step by step. You can ask me anything about riding safely.`}/><Mark n={2}/></div>
      <div style={{display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center'}}>{['1 Awareness', '2 Education', '3 Assessment'].map(s => <span key={s} style={{padding: '6px 12px', borderRadius: 999, background: 'var(--c-surface)', font: '600 13px Inter', color: 'var(--c-sec)'}}>{s}</span>)}</div>
      <div style={{font: '500 13px Inter', color: 'var(--c-sec)'}}>Language: use the switch at the top<Mark n={3}/></div>
    </div></CShell>;
}
WFScreen('WF-01', Screen);
})();
