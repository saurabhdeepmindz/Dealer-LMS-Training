(function () {
const STAGES = [
  {n: 1, name: 'Awareness', lessons: ['Safety tips', 'Helmet tips', 'My vehicle\'s safety'], done: 1, to: 'WF-06', state: 'open'},
  {n: 2, name: 'Education', lessons: ['Family story', 'Hazard scenarios', 'Reaction and stopping distance'], done: 0, to: 'WF-07', state: 'locked'},
  {n: 3, name: 'Assessment', lessons: ['Quiz', 'Your result', 'Certificate'], done: 0, to: 'WF-11', state: 'locked'}];
function Ring({pct}) {
  const r = 22, c = 2 * Math.PI * r;
  return <svg width="56" height="56" viewBox="0 0 56 56" style={{flex: 'none'}}><circle cx="28" cy="28" r={r} fill="none" stroke="#E3E4E7" strokeWidth="6"/><circle cx="28" cy="28" r={r} fill="none" stroke="#E31B22" strokeWidth="6" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} strokeLinecap="round" transform="rotate(-90 28 28)"/><text x="28" y="33" textAnchor="middle" style={{font: '700 13px Inter'}}>{Math.round(pct * 100)}%</text></svg>;
}
function Screen() {
  const [c] = useStore('cust', {name: 'Rahul'});
  return <CShell title={<span>Hello, {c.name || 'Rahul'}<Mark n={1}/></span>}
    assistant={<Assistant text="Great to see you! Let's start with Awareness. It takes about 5 minutes."/>}
    action={<CBtn onClick={() => WFGo('WF-06')}>Continue: Safety tips<Mark n={4}/></CBtn>}>
    <StageList stages={STAGES}/><Mark n={2}/>
    <div style={{font: '500 13px Inter', color: 'var(--c-sec)'}}>Stages open in order.<Ask id="CQ-08" inline><Mark n={3} open/></Ask> The number of stages is the tenant's choice; with more than four the list folds finished stages and shows the next ones as short rows.</div>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample content: the nine module names are placeholders until Hero sends the real ones.</div>
  </CShell>;
}
WFScreen('WF-05', Screen);
})();
