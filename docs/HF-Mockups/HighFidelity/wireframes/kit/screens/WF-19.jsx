(function () {
const {useState, useEffect} = React;

function Screen() {
  const [quiz] = useStore('quiz', {ans: {}, submitted: false, attempts: 0}); const [prog] = useStore('programme', {passMark: 70});
  const tried = (quiz.attempts || 0) > 0;
  const steps = [['Stage 1: Awareness', 'Done', true], ['Stage 2: Education', 'Not finished', false], ['Stage 3: the quiz', tried ? 'Not passed yet. Pass mark ' + prog.passMark + '%' : 'Not taken yet', false]];   // sample progress
  return <CShell title="Your certificate is waiting"
    assistant={<Assistant text="You are almost there. Finish these steps and your Safety Ready certificate appears here."/>}
    action={<><CBtn onClick={() => WFGo('WF-11')}>Go to the quiz<Mark n={3}/></CBtn><CBtn variant="secondary" onClick={() => WFGo('WF-05')}>Back to home</CBtn></>}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '8px 0'}}>
      <div style={{width: 88, height: 88, borderRadius: '50%', background: 'var(--c-surface)', display: 'grid', placeItems: 'center', color: 'var(--c-sec)'}}><Ic name="lock" size={40}/></div>
      <div style={{font: '700 18px Inter'}}>Certificate not earned yet<Mark n={1}/></div></div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
      {steps.map(([t, s, d], i) => <div key={t} style={{display: 'flex', gap: 12, alignItems: 'center', minHeight: 60, border: '1.5px solid ' + (d ? 'var(--c-ok)' : 'var(--c-line)'), borderRadius: 14, padding: '8px 14px'}}>
        <span style={{width: 30, height: 30, borderRadius: '50%', background: d ? 'var(--c-ok)' : 'var(--c-surface)', color: d ? '#fff' : 'var(--c-sec)', display: 'grid', placeItems: 'center', flex: 'none'}}>{d ? <Ic name="check" size={18}/> : <span style={{font: '700 13px Inter'}}>{i + 1}</span>}</span>
        <span><span style={{display: 'block', font: '600 15px Inter'}}>{t}{i === 0 && <Mark n={2}/>}</span><span style={{display: 'block', font: '400 13px Inter', color: 'var(--c-sec)'}}>{s}</span></span></div>)}</div>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample progress: the steps follow the customer's real progress.<Mark n={4}/></div>
  </CShell>;
}

WFScreen('WF-19', Screen);
})();
