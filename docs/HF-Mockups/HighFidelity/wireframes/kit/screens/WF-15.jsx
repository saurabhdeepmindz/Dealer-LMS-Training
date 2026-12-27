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

const LESSON = {"Safety tips": 'WF-06', "Helmet tips": 'WF-06', "My vehicle's safety": 'WF-07', "Reaction and stopping distance": 'WF-07', "Hazard scenarios": 'WF-07', "Family story": 'WF-07'};
function Screen() {
  const [quiz, setQuiz] = useStore('quiz', INIT); const [prog] = useStore('programme', {passMark: 70}); const [c] = useStore('cust', {name: 'Rahul'});
  const ans = quiz.ans || {}; const has = Object.keys(ans).length > 0;
  const sc = has ? scoreOf(ans) : 5; const pct = Math.round(sc / total * 100); const pass = pct >= prog.passMark;
  useEffect(() => { if (has && pass) WFGo('WF-14'); }, []);
  if (has && pass) return null;
  const miss = {};
  if (has) QS.forEach((x, i) => { if (ans[i] !== x.a) miss[x.t] = (miss[x.t] || 0) + 1; });
  else {miss["Helmet tips"] = 2; miss["Reaction and stopping distance"] = 2; miss["Safety tips"] = 1;}
  const retry = () => { setQuiz({...INIT, attempts: quiz.attempts || 0}); WFGo('WF-12'); };
  return <CShell title="Your result"
    assistant={<Assistant text={`Not there yet, ${c.name || 'Rahul'}, but you are close. Look at these lessons again and try once more. No one is counting your tries.`}/>}
    action={<><Ask id="CQ-23"><CBtn onClick={retry}>Try the quiz again<Mark n={3} open/></CBtn></Ask><CBtn variant="secondary" onClick={() => WFGo('WF-05')}>Back to home</CBtn></>}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '8px 0'}}>
      <Ring pct={pct} color="#B26A00"/><Mark n={1}/>
      <div style={{font: '700 20px Inter', color: 'var(--c-text)'}}>Not passed yet</div>
      <div style={{font: '400 15px Inter', color: 'var(--c-sec)'}}>{sc} out of {total} correct. You need {prog.passMark}% to pass.<Ask id="CQ-20" inline><Mark n={4} open/></Ask></div></div>
    <div><div style={{font: '700 16px Inter', marginBottom: 8}}>Lessons to look at again<Mark n={2}/></div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        {Object.keys(miss).map(t => <button key={t} type="button" onClick={() => WFGo(LESSON[t] || 'WF-05')} style={{all: 'unset', boxSizing: 'border-box', cursor: 'pointer', minHeight: 56, display: 'flex', alignItems: 'center', gap: 12, padding: '8px 14px', border: '1.5px solid var(--c-line)', borderRadius: 14}}>
          <span style={{flex: 1, font: '600 15px Inter'}}>{t}<span style={{display: 'block', font: '400 13px Inter', color: 'var(--c-sec)'}}>{miss[t]} {miss[t] === 1 ? 'question' : 'questions'} to review</span></span><Ic name="chevron-right" size={20}/></button>)}</div></div>
    {!has && <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample result. Finish the quiz to see your own score.</div>}
  </CShell>;
}

WFScreen('WF-15', Screen);
})();
