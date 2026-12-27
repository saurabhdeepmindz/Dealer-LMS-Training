(function () {
const {useState, useEffect} = React;

const QS = window.QBANK_QUIZ;   // 10 questions drawn from Hero's bank (3 options; img = picture); a = index of the right option, t = lesson to revisit
const total = QS.length;
const INIT = {ans: {}, cur: 0, back: '', submitted: false, attempts: 0};
const scoreOf = a => QS.reduce((s, x, i) => s + (a && a[i] === x.a ? 1 : 0), 0);

function Screen() {
  const [quiz, setQuiz] = useStore('quiz', INIT);
  const ans = quiz.ans || {};
  const cur = Math.min(Math.max(quiz.cur || 0, 0), total - 1); const x = QS[cur]; const sel = ans[cur];
  const review = quiz.back === 'review';
  const pick = i => setQuiz({...quiz, ans: {...ans, [cur]: i}});
  const clear = () => { const a = {...ans}; delete a[cur]; setQuiz({...quiz, ans: a}); };
  const next = () => {
    if (review) { setQuiz({...quiz, back: ''}); return WFGo('WF-13'); }
    if (cur < total - 1) setQuiz({...quiz, cur: cur + 1}); else WFGo('WF-13');
  };
  const skip = () => {
    const a = {...ans}; delete a[cur];
    if (review) { setQuiz({...quiz, ans: a, back: ''}); wfToast('info', 'Question skipped. You can answer it before you submit.'); return WFGo('WF-13'); }
    if (cur < total - 1) setQuiz({...quiz, ans: a, cur: cur + 1}); else { setQuiz({...quiz, ans: a}); WFGo('WF-13'); }
  };
  const back = () => { if (review) return WFGo('WF-13'); if (cur > 0) setQuiz({...quiz, cur: cur - 1}); else WFGo('WF-11'); };
  const last = cur === total - 1;
  return <CShell narrow back onBack={back} title={<span>Question {cur + 1} of {total}<Ask id="CQ-21" inline><Mark n={1} open/></Ask></span>}
    action={<><CBtn disabled={sel === undefined} onClick={next}>{review ? 'Back to my answers' : last ? 'Review my answers' : 'Next'}<Mark n={4}/></CBtn>
      {sel === undefined && <CBtn variant="secondary" onClick={skip}>Skip this question<Mark n={5}/></CBtn>}</>}>
    <div aria-hidden="true" style={{display: 'flex', gap: 5}}>{QS.map((_, i) => <div key={i} style={{flex: 1, height: 6, borderRadius: 3, background: ans[i] !== undefined ? '#101112' : '#E3E4E7', outline: i === cur ? '2px solid var(--c-red)' : 'none', outlineOffset: 1}}/>)}</div>
    <div style={{font: '700 19px/1.4 Inter', color: 'var(--c-text)'}}>{x.q}</div>
    {x.img && <div style={{alignSelf: 'center', background: '#fff', border: '1px solid var(--c-line)', borderRadius: 14, padding: 14, display: 'grid', placeItems: 'center', minWidth: 160}}><img src={x.img} alt="Picture for this question" style={{width: 150, maxWidth: '60%', height: 'auto', imageRendering: 'auto'}}/><Mark n={6}/></div>}
    <div role="radiogroup" aria-label="Answers" style={{display: 'flex', flexDirection: 'column', gap: 12}}>
      {x.o.map((t, i) => { const on = sel === i;
        return <button key={i} type="button" role="radio" aria-checked={on} onClick={() => pick(i)} style={{all: 'unset', boxSizing: 'border-box', cursor: 'pointer', minHeight: 56, display: 'flex', alignItems: 'center', gap: 14, padding: '10px 16px', borderRadius: 14, border: `2px solid ${on ? '#101112' : 'var(--c-ctl)'}`, background: on ? '#F1F2F3' : '#fff', font: '500 16px/1.4 Inter', color: 'var(--c-text)'}}>
          <span style={{width: 24, height: 24, borderRadius: '50%', border: '2px solid #101112', display: 'grid', placeItems: 'center', flex: 'none'}}>{on && <span style={{width: 12, height: 12, borderRadius: '50%', background: '#101112'}}/>}</span>
          <span>{t}</span>{i === 0 && <Mark n={2}/>}</button>; })}</div>
    {sel !== undefined && <a href="#" onClick={e => { e.preventDefault(); clear(); }} style={{font: '600 14px Inter', color: 'var(--c-red-dark)', alignSelf: 'flex-start', minHeight: 48, display: 'inline-flex', alignItems: 'center'}}>Clear my answer</a>}
    <div style={{font: '500 13px Inter', color: 'var(--c-sec)', display: 'flex', gap: 8, alignItems: 'center'}}><Ic name="clock" size={16}/>No timer. Take your time.<Mark n={3}/></div>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Questions from Hero's question bank (ten drawn at random).</div>
  </CShell>;
}

WFScreen('WF-12', Screen);
})();
