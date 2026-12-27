(function () {
const {useState} = React;
const BASE = {i: 0, seen: [], skip: []};
const STAGES = ['Awareness', 'Education', 'Assessment'];
function Screen() {
  const [p] = useStore('progress', {aw: BASE, ed: BASE, awDone: false, edDone: false});
  const [c] = useStore('cust', {name: 'Rahul'});
  const [which, setWhich] = useState(p.edDone ? 2 : 1);      // 1 = Awareness just finished, 2 = Education just finished
  const done = which;
  const next = which === 1 ? {name: 'Education', to: 'WF-07'} : {name: 'Assessment', to: 'WF-11'};
  const tips = which === 1 ? ((p.aw && p.aw.seen && p.aw.seen.length) || 5) : ((p.ed && p.ed.seen && p.ed.seen.length) || 4);
  const total = which === 1 ? 5 : 4;
  const name = c.name || 'Rahul';
  return <CShell narrow title={<span>Stage {done} complete<Mark n={1}/></span>}
    assistant={<div><Assistant text={`Well done, ${name}! You finished ${STAGES[done - 1]}. ${which === 1 ? 'Next, let us look at your own bike.' : 'Now a short quiz. There is no timer, and you can skip any question.'}`}/><Mark n={2}/></div>}
    action={<><CBtn onClick={() => WFGo(next.to)}>Next: {next.name}<Mark n={5}/></CBtn><CBtn variant="secondary" onClick={() => WFGo('WF-05')}>Back to home</CBtn></>}>
    <div style={{display: 'grid', placeItems: 'center', padding: '8px 0'}}><div style={{width: 96, height: 96, borderRadius: '50%', background: 'var(--c-tint)', display: 'grid', placeItems: 'center', border: '3px solid var(--c-red)'}}><Ic name="check" size={52} color="#E31B22"/></div></div>
    <div style={{textAlign: 'center', font: '500 16px/1.5 Inter', color: 'var(--c-sec)'}}>You have seen all {tips} of {total} tips in {STAGES[done - 1]}.<Mark n={3}/></div>
    <Ask id="CQ-13"><div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
      {STAGES.map((s, k) => { const st = k < done ? 'Done' : k === done ? 'Open now' : 'Locked'; return <div key={s} style={{display: 'flex', alignItems: 'center', gap: 12, minHeight: 56, padding: '0 14px', borderRadius: 14, border: `1.5px solid ${k === done ? 'var(--c-red)' : 'var(--c-line)'}`, background: k === done ? '#fff' : 'var(--c-surface)'}}>
        <span style={{width: 28, height: 28, borderRadius: '50%', display: 'grid', placeItems: 'center', background: k < done ? '#1E8E3E' : '#fff', color: k < done ? '#fff' : 'var(--c-sec)', border: k < done ? 'none' : '1.5px solid var(--c-ctl)', font: '700 13px Inter'}}>{k < done ? <Ic name="check" size={16} color="#fff"/> : k + 1}</span>
        <span style={{flex: 1, font: '600 16px Inter'}}>{s}</span><span style={{font: '600 13px Inter', color: k < done ? '#1E8E3E' : k === done ? 'var(--c-red-dark)' : 'var(--c-sec)'}}>{st}</span>{k > done && <Ic name="lock" size={16}/>}</div>; })}
      <Mark n={4} open/></div></Ask>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)', textAlign: 'center'}}>Sample content. No points or badges in this release.</div>
    <div style={{textAlign: 'center', font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Mock-up view: <button type="button" onClick={() => setWhich(1)} style={{all: 'unset', cursor: 'pointer', padding: '12px 8px', font: which === 1 ? '700 13px Inter' : '500 13px Inter', color: 'var(--c-red-dark)'}}>Awareness done</button>|<button type="button" onClick={() => setWhich(2)} style={{all: 'unset', cursor: 'pointer', padding: '12px 8px', font: which === 2 ? '700 13px Inter' : '500 13px Inter', color: 'var(--c-red-dark)'}}>Education done</button></div>
  </CShell>;
}
WFScreen('WF-08', Screen);
})();
