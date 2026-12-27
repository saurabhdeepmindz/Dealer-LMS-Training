(function () {
const {useState} = React;
const REAL = 'SM-2026-004217';
function Screen() {
  const [serial, setSerial] = useState(REAL);
  const [res, setRes] = useState('valid');
  const [err, setErr] = useState('');
  const check = () => {
    const s = serial.trim().toUpperCase();
    if (!s) return setErr('Enter the serial number printed on the certificate.');
    setErr(''); setRes(s === REAL ? 'valid' : 'notfound');
  };
  const ok = res === 'valid';
  return <CShell narrow onMenu={() => wfToast('info', 'This public page has no menu.')} title="Check a certificate">
    <Field label="Serial number" value={serial} onChange={v => { setSerial(v); setErr(''); }} placeholder="SM-2026-000000" error={err}/>
    <Mark n={1}/>
    <CBtn onClick={check}>Check</CBtn>
    <Ask id="CQ-05">
    <div role="status" style={{border: `2px solid ${ok ? '#08B44A' : '#B3261E'}`, borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 10}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, font: '700 18px Inter', color: ok ? '#067A33' : '#B3261E'}}><Ic name={ok ? 'badge-check' : 'circle-x'} size={26}/>{ok ? 'This certificate is genuine' : 'Certificate not found'}<Mark n={2}/></div>
      {ok ? <dl style={{display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 16px', margin: 0, font: '400 15px/1.4 Inter'}}>
        <dt style={{color: 'var(--c-sec)'}}>Issued by</dt><dd style={{margin: 0, fontWeight: 600}}>{CT.name} · {CT.programme}</dd>
        <dt style={{color: 'var(--c-sec)'}}>Name</dt><dd style={{margin: 0, fontWeight: 600}}>Rahul S.</dd>
        <dt style={{color: 'var(--c-sec)'}}>Date</dt><dd style={{margin: 0, fontWeight: 600}}>12 January 2027</dd>
        <dt style={{color: 'var(--c-sec)'}}>Serial</dt><dd style={{margin: 0, fontWeight: 600}}>{REAL}</dd>
        <dt style={{color: 'var(--c-sec)'}}>Certificate</dt><dd style={{margin: 0, fontWeight: 600}}>Safety Ready</dd></dl>
        : <div style={{font: '400 15px/1.5 Inter', color: 'var(--c-sec)'}}>We could not find serial <b>{serial.trim() || '(empty)'}</b>. Check the number and try again, or ask the dealer who gave you the certificate.</div>}
    </div></Ask>
    <Mark n={3}/>
    <CBtn variant="secondary" onClick={() => { const n = ok ? 'notfound' : 'valid'; setRes(n); setSerial(n === 'valid' ? REAL : 'SM-2026-000000'); setErr(''); }}>{ok ? "Show the 'not found' example" : 'Show the genuine example'}<Mark n={4}/></CBtn>
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample content. Only the first name and last initial are shown, as a proposal.</div>
  </CShell>;
}
WFScreen('WF-24', Screen);
})();
