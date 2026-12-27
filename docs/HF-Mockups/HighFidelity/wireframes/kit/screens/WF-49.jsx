(function () {
const {useState} = React;
function Seg({value, options, onChange, label}) {
  return <div role="group" aria-label={label} style={{display: 'inline-flex', flexWrap: 'wrap', border: '1.5px solid var(--c-ctl)', borderRadius: 12, overflow: 'hidden'}}>{options.map(o => <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} style={{all: 'unset', cursor: 'pointer', minHeight: 44, minWidth: 54, padding: '0 14px', display: 'grid', placeItems: 'center', font: '600 14px Inter', background: value === o ? 'var(--c-text)' : '#fff', color: value === o ? '#fff' : 'var(--c-text)'}}>{o}</button>)}</div>;
}
function Screen() {
  const {size} = useWF();
  const [nq, setNq] = useState(30); const [dev, setDev] = useState('Phone'); const [ns, setNs] = useState(6);
  const phone = dev === 'Phone'; const first = phone ? 4 : 6;
  const frame = {width: phone ? 360 : '100%', maxWidth: '100%', boxSizing: 'border-box', border: '1px solid var(--c-line)', borderRadius: 22, padding: 14, background: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,.06)'};
  return <CShell back onBack={() => WFGo('WF-10')} title={<span>How the screens grow<Mark n={1}/></span>}>
    <div style={{font: '400 15px/1.55 Inter', color: 'var(--c-sec)'}}>A review page. The number of suggested questions and the number of learning stages are not fixed. Change the numbers below to see what the customer would see. Nothing here scrolls sideways.</div>
    <section style={{display: 'flex', flexDirection: 'column', gap: 12}}>
      <h2 style={{font: '700 20px Inter', margin: 0}}>1. Suggested questions in the avatar window<Mark n={2}/></h2>
      <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center'}}><span style={{font: '600 14px Inter'}}>Questions in the tenant's list</span><Seg label="Number of questions" value={nq} options={[4, 10, 30, 100, 400]} onChange={setNq}/><span style={{font: '600 14px Inter'}}>Screen</span><Seg label="Screen" value={dev} options={['Phone', 'Kiosk or computer']} onChange={setDev}/></div>
      <div style={{font: '500 14px/1.5 Inter', color: 'var(--c-sec)'}}>The first {Math.min(first, nq)} are shown as buttons that wrap onto new lines.{nq > first ? ' The other ' + (nq - first) + ' are one tap away under "More questions", with a search box' + (nq > 6 ? ' and topics' : '') + '.' : ' With so few, no "More questions" button is needed.'} Typing in the question box also suggests matching questions.<Mark n={3}/></div>
      <div style={frame}><FaqPicker key={nq + dev} faqs={genFaqs(nq)} first={first} onPick={q => wfToast('info', 'The customer asked: ' + q)}/></div></section>
    <section style={{display: 'flex', flexDirection: 'column', gap: 12}}>
      <h2 style={{font: '700 20px Inter', margin: 0}}>2. Learning stages on the home screen<Mark n={4}/></h2>
      <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center'}}><span style={{font: '600 14px Inter'}}>Stages in the programme</span><Seg label="Number of stages" value={ns} options={[3, 6, 10, 15]} onChange={setNs}/></div>
      <div style={{font: '500 14px/1.5 Inter', color: 'var(--c-sec)'}}>{ns <= 4 ? 'Up to four stages are shown as cards, as on the home screen today.' : 'More than four: the next stage is shown in full, finished stages are folded into one line, and the stages after it are short rows (three at first, the rest under "Show all").'} The tenant adds, renames and orders stages in the content library; the names (Awareness, Education, Assessment) are only the first three.<Mark n={5}/></div>
      <div style={{...frame, width: 360}}><StageList key={ns} stages={genStages(ns, ns > 3 ? 2 : 0)} onOpen={s => wfToast('info', 'Opens ' + s.name)}/></div></section>
  </CShell>;
}
WFScreen('WF-49', Screen);
})();
