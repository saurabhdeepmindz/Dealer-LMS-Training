(function () {
const {useState, useEffect} = React;

const QS = window.QBANK_QUIZ;   // 10 questions drawn from Hero's bank (3 options; img = picture); a = index of the right option, t = lesson to revisit
const total = QS.length;
const INIT = {ans: {}, cur: 0, back: '', submitted: false, attempts: 0};
const scoreOf = a => QS.reduce((s, x, i) => s + (a && a[i] === x.a ? 1 : 0), 0);

function Screen() {
  const [quiz, setQuiz] = useStore('quiz', INIT); const [prog] = useStore('programme', {passMark: 70});
  const ans = quiz.ans || {};
  const done = Object.keys(ans).length; const skipped = total - done;
  const open = i => { setQuiz({...quiz, cur: i, back: 'review'}); WFGo('WF-12'); };
  const firstSkipped = QS.findIndex((_, i) => ans[i] === undefined);
  const submit = async () => {
    if (skipped > 0) {
      const ok = await wfConfirm({title: 'Submit with ' + skipped + ' skipped?', body: 'Skipped questions count as wrong. You can still go back and answer them.', ok: 'Submit anyway', cancel: 'Go back'});
      if (!ok) return;
    }
    const pct = Math.round(scoreOf(ans) / total * 100);
    setQuiz({...quiz, submitted: true, passed: pct >= prog.passMark, back: '', attempts: (quiz.attempts || 0) + 1});
    WFGo(pct >= prog.passMark ? 'WF-14' : 'WF-15');
  };
  return <CShell narrow back onBack={() => { setQuiz({...quiz, cur: total - 1, back: ''}); WFGo('WF-12'); }} title="Check your answers"
    action={<><CBtn onClick={submit}>Submit my answers<Mark n={4}/></CBtn>{skipped > 0 && <CBtn variant="secondary" onClick={() => open(firstSkipped)}>Answer the skipped ones<Mark n={3}/></CBtn>}</>}>
    <div style={{display: 'flex', gap: 10}}>
      <div style={{flex: 1, border: '1px solid var(--c-line)', borderRadius: 14, padding: 12, textAlign: 'center'}}><div style={{font: '800 26px Inter'}}>{done}</div><div style={{font: '500 13px Inter', color: 'var(--c-sec)'}}>Answered</div></div>
      <div style={{flex: 1, border: '1px solid ' + (skipped ? '#E8B25C' : 'var(--c-line)'), background: skipped ? '#FFF4E5' : '#fff', borderRadius: 14, padding: 12, textAlign: 'center'}}><div style={{font: '800 26px Inter'}}>{skipped}</div><div style={{font: '500 13px Inter', color: '#5A3A00'}}>Skipped</div></div></div>
    <Ask id="CQ-22"><div style={{font: '500 14px/1.5 Inter', color: 'var(--c-sec)', display: 'flex', gap: 8}}><Ic name="info" size={18}/>Skipped questions count as wrong. Tap any question to answer or change it.<Mark n={2} open/></div></Ask>
    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
      {QS.map((x, i) => { const a = ans[i];
        return <button key={i} type="button" onClick={() => open(i)} style={{all: 'unset', boxSizing: 'border-box', cursor: 'pointer', minHeight: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '8px 14px', borderRadius: 14, border: '1.5px solid ' + (a === undefined ? '#E8B25C' : 'var(--c-line)'), background: a === undefined ? '#FFF9EF' : '#fff'}}>
          <span style={{width: 30, height: 30, borderRadius: '50%', background: a === undefined ? '#FFF4E5' : '#101112', color: a === undefined ? '#5A3A00' : '#fff', display: 'grid', placeItems: 'center', font: '700 13px Inter', flex: 'none', border: a === undefined ? '1px solid #E8B25C' : 'none'}}>{i + 1}</span>
          <span style={{flex: 1, minWidth: 0}}><span style={{display: 'block', font: '600 14.5px/1.35 Inter', color: 'var(--c-text)'}}>{x.q}</span>
            <span style={{display: 'block', font: '500 13px/1.4 Inter', color: a === undefined ? '#5A3A00' : 'var(--c-sec)'}}>{a === undefined ? 'Skipped' : 'Your answer: ' + x.o[a]}</span></span>
          <Ic name="chevron-right" size={20}/>{i === 0 && <Mark n={1}/>}</button>; })}</div>
  </CShell>;
}

WFScreen('WF-13', Screen);
})();
