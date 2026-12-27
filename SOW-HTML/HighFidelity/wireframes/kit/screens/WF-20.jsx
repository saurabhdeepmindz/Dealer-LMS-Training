(function () {
const {useState} = React;
function Row({icon, label, sub, onClick, right, danger}) {
  return <button type="button" onClick={onClick} style={{all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', minHeight: 56, display: 'flex', alignItems: 'center', gap: 14, padding: '8px 14px', border: '1px solid var(--c-line)', borderRadius: 14, background: '#fff'}}>
    <Ic name={icon} size={22} color={danger ? '#B3261E' : undefined}/>
    <div style={{flex: 1, minWidth: 0}}><div style={{font: '600 16px Inter', color: danger ? '#B3261E' : 'var(--c-text)'}}>{label}</div>{sub && <div style={{font: '400 13.5px/1.4 Inter', color: 'var(--c-sec)'}}>{sub}</div>}</div>
    {right || <Ic name="chevron-right" size={20}/>}</button>;
}
function Screen() {
  const [c] = useStore('cust', {name: 'Rahul', mobile: '9876543221'});
  const [lang, setLang] = useStore('lang', 'EN');
  const [q] = useStore('quiz', {passed: false});
  const exit = () => wfConfirm({title: 'Exit session?', body: 'Your progress is saved. You will need to enter your mobile number again to come back.', ok: 'Exit session', cancel: 'Stay here'}).then(ok => { if (ok) WFGo('WF-22'); });
  const seg = (v, label) => <button key={v} type="button" onClick={() => { setLang(v); wfToast('ok', v === 'EN' ? 'Language: English' : 'Language: Hindi (sample screens stay in English)'); }}
    style={{all: 'unset', boxSizing: 'border-box', cursor: 'pointer', minHeight: 48, padding: '0 18px', display: 'grid', placeItems: 'center', font: '600 15px Inter', background: lang === v ? 'var(--c-red)' : '#fff', color: lang === v ? '#fff' : 'var(--c-text)'}}>{label}</button>;
  return <CShell narrow back onBack={() => WFGo('WF-05')} onMenu={() => WFGo('WF-05')} title="Menu"
    assistant={<Assistant compact text={'Hi ' + (c.name || 'Rahul') + '. Change the language, see your progress or finish for now.'}/>}>
    <Ask id="CQ-01">
    <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
      <div style={{border: '1px solid var(--c-line)', borderRadius: 14, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'space-between', flexWrap: 'wrap'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}><Ic name="languages" size={22}/><span style={{font: '600 16px Inter'}}>Language<Mark n={1}/></span></div>
        <div role="group" aria-label="Language" style={{display: 'inline-flex', border: '1px solid var(--c-ctl)', borderRadius: 999, overflow: 'hidden'}}>{seg('EN', 'English')}{seg('HI', 'हिन्दी')}</div></div>
      <Row icon="chart-no-axes-column" label="My progress" sub="Stage 1 of 3 started, 1 lesson done" onClick={() => WFGo('WF-05')} right={<span style={{font: '700 15px Inter', color: 'var(--c-red-dark)'}}>11%<Mark n={2}/></span>}/>
      <Row icon="award" label="My certificate" sub={q.passed ? 'Safety Ready certificate' : 'Not yet earned'} onClick={() => WFGo(q.passed ? 'WF-16' : 'WF-19')}/>
      <Mark n={3}/>
      <Row icon="log-out" label="Exit session" sub="Finish for now" danger onClick={exit}/>
      <Mark n={4}/>
    </div></Ask>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample content. Proposal: Menu is in the sample screens but not in the IA.</div>
  </CShell>;
}
WFScreen('WF-20', Screen);
})();
