(function () {
const {useState, useEffect} = React;

const QS = window.QBANK_QUIZ;   // 10 questions drawn from Hero's bank (3 options; img = picture); a = index of the right option, t = lesson to revisit
const total = QS.length;
const INIT = {ans: {}, cur: 0, back: '', submitted: false, attempts: 0};
const scoreOf = a => QS.reduce((s, x, i) => s + (a && a[i] === x.a ? 1 : 0), 0);

function Ring({pct, color}) {
  const r = 52, c = 2 * Math.PI * r;
  return <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label={pct + ' percent'}><circle cx="70" cy="70" r={r} fill="none" stroke="#E3E4E7" strokeWidth="12"/><circle cx="70" cy="70" r={r} fill="none" stroke={color} strokeWidth="12" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} strokeLinecap="round" transform="rotate(-90 70 70)"/><text x="70" y="78" textAnchor="middle" style={{font: '800 30px Inter', fill: '#101112'}}>{pct}%</text></svg>;
}

function Screen() {
  const [quiz] = useStore('quiz', INIT); const [prog] = useStore('programme', {passMark: 70}); const [c] = useStore('cust', {name: 'Rahul'});
  const ans = quiz.ans || {}; const has = Object.keys(ans).length > 0;
  const answered = has ? Object.keys(ans).length : 9; const sc = has ? scoreOf(ans) : 8;
  const wrong = answered - sc; const skipped = total - answered; const pct = Math.round(sc / total * 100); const pass = pct >= prog.passMark;
  useEffect(() => { if (has && !pass) WFGo('WF-15'); }, []);
  if (has && !pass) return null;
  const row = (l, v, col) => <div style={{display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--c-line)', font: '500 15px Inter'}}><span>{l}</span><b style={{color: col}}>{v}</b></div>;
  return <CShell title="Your result"
    assistant={<Assistant text={`Well done, ${c.name || 'Rahul'}! You passed. You are one step from your Safety Ready certificate.`}/>}
    action={<><CBtn onClick={() => WFGo('WF-16')}>Get my certificate<Mark n={4}/></CBtn><CBtn variant="secondary" onClick={() => WFGo('WF-05')}>Back to home</CBtn></>}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '8px 0'}}>
      <Ring pct={pct} color="#08B44A"/><Mark n={1}/>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, font: '700 20px Inter', color: 'var(--c-ok-text)'}}><Ic name="circle-check" size={24}/>You passed</div>
      <div style={{font: '400 15px Inter', color: 'var(--c-sec)'}}>{sc} out of {total} correct</div>
      <div style={{font: '600 14px Inter', color: 'var(--c-text)'}}>Pass mark: {prog.passMark}%<Ask id="CQ-20" inline><Mark n={2} open/></Ask></div></div>
    <div>{row('Correct', sc, 'var(--c-ok-text)')}{row('Wrong', wrong, 'var(--c-text)')}{row('Skipped (counted as wrong)', skipped, 'var(--c-text)')}<Mark n={3}/></div>
    <Ask id="CQ-27"><div style={{font: '500 13px Inter', color: 'var(--c-sec)'}}>The right answers are not shown after submitting.<Mark n={5} open/></div></Ask>
    {!has && <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample result. Finish the quiz to see your own score.</div>}
  </CShell>;
}

WFScreen('WF-14', Screen);
})();
