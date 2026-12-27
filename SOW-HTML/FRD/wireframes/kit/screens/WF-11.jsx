(function () {
const {useState, useEffect} = React;

const QS = window.QBANK_QUIZ;   // 10 questions drawn from Hero's bank (3 options; img = picture); a = index of the right option, t = lesson to revisit
const total = QS.length;
const INIT = {ans: {}, cur: 0, back: '', submitted: false, attempts: 0};
const scoreOf = a => QS.reduce((s, x, i) => s + (a && a[i] === x.a ? 1 : 0), 0);

function Screen() {
  const [quiz, setQuiz] = useStore('quiz', INIT); const [prog] = useStore('programme', {passMark: 70});
  const started = Object.keys(quiz.ans || {}).length > 0 && !quiz.submitted;
  const start = () => { setQuiz({...INIT, attempts: quiz.attempts || 0}); WFGo('WF-12'); };
  const facts = [['list-checks', total + ' questions', 'Each one has three answers. Pick one. Some have a picture.'], ['clock', 'No timer', 'Take as long as you need.'], ['skip-forward', 'You can skip', 'Skip a question and come back to it before you submit.'], ['award', 'Pass mark ' + prog.passMark + '%', 'Pass to get your Safety Ready certificate.']];
  return <CShell narrow back onBack={() => WFGo('WF-05')} title="Your safety quiz"
    assistant={<Assistant compact text="You've learnt a lot. Let's see what stayed with you. Don't worry, there is no timer."/>}
    action={<>{started && <CBtn onClick={() => WFGo('WF-12')}>Continue where I stopped<Mark n={5}/></CBtn>}<CBtn variant={started ? 'secondary' : 'primary'} onClick={start}>{started ? 'Start again' : 'Start the quiz'}<Mark n={4}/></CBtn></>}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
      {facts.map(([ic, h, t], i) => <div key={h} style={{display: 'flex', gap: 14, alignItems: 'center', border: '1px solid var(--c-line)', borderRadius: 16, padding: 14, minHeight: 64}}>
        <div style={{width: 44, height: 44, borderRadius: 12, background: 'var(--c-tint)', color: 'var(--c-red-dark)', display: 'grid', placeItems: 'center', flex: 'none'}}><Ic name={ic} size={22}/></div>
        <div><div style={{font: '700 16px Inter'}}>{h}{i === 0 && <Mark n={1}/>}{i === 1 && <Mark n={2}/>}{i === 3 && <Ask id="CQ-20" inline><Mark n={3} open/></Ask>}</div>
          <div style={{font: '400 14px/1.45 Inter', color: 'var(--c-sec)'}}>{t}</div></div></div>)}
    </div>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>The questions come from Hero's question bank. The pass mark is still to be confirmed by Hero.</div>
  </CShell>;
}

WFScreen('WF-11', Screen);
})();
