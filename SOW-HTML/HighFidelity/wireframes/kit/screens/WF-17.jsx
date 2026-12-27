(function () {
const {useState, useEffect} = React;

function Qr({size = 84}) {          // QR placeholder, not a real code
  const n = 9, c = size / n, cells = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const finder = (i < 3 && j < 3) || (i < 3 && j > 5) || (i > 5 && j < 3);
    if (finder || (i * 7 + j * 13 + i * j) % 3 === 0) cells.push(<rect key={i + '-' + j} x={j * c} y={i * c} width={c} height={c} fill="#101112"/>);
  }
  return <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="QR code placeholder" style={{border: '4px solid #fff', outline: '1px solid var(--c-line)', background: '#fff'}}>{cells}</svg>
    <span style={{font: '500 11px Inter', color: 'var(--c-sec)'}}>QR placeholder</span></div>;
}
const SERIAL = 'SM-2026-004871', ISSUED = '26 December 2026';     // sample content
function Cert({name, compact}) {
  return <div style={{border: '2px solid #E31B22', borderRadius: 20, background: '#fff', padding: compact ? 18 : 32, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: compact ? 8 : 12, boxShadow: '0 4px 16px rgba(16,17,18,.08)'}}>
    <Logo/>
    <div style={{font: '600 12px Inter', letterSpacing: 1.2, color: 'var(--c-sec)', textTransform: 'uppercase'}}>Certificate</div>
    <div style={{font: `800 ${compact ? 28 : 40}px/1.1 Inter`, color: 'var(--c-red-dark)'}}>Safety Ready</div>
    <div style={{font: '400 14px Inter', color: 'var(--c-sec)'}}>This certifies that</div>
    <div style={{font: `700 ${compact ? 22 : 30}px/1.2 Inter`, color: 'var(--c-text)'}}>{name}</div>
    <div style={{font: '400 14px/1.5 Inter', color: 'var(--c-sec)', maxWidth: 420}}>has completed the {CT.programme} road-safety programme and passed the quiz.</div>
    <div style={{display: 'flex', gap: compact ? 16 : 32, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', marginTop: 4}}>
      <div style={{textAlign: 'left', font: '500 13px/1.7 Inter', color: 'var(--c-text)'}}><div>Date: <b>{ISSUED}</b></div><div>Serial no.: <b>{SERIAL}</b></div><div>Issued by: <b>{CT.name}</b></div></div>
      <Qr size={compact ? 76 : 96}/></div>
    <div style={{font: '500 11px Inter', color: 'var(--c-sec)'}}>Sample content: the wording and layout are placeholders until Hero approves them.</div></div>;
}

function Screen() {
  const {size} = useWF();
  const [c] = useStore('cust', {name: 'Rahul Verma'}); const [busy, setBusy] = useState(false);
  const name = c.name || 'Rahul Verma';
  const dl = () => { if (busy) return; setBusy(true); wfToast('info', 'Preparing your PDF...'); setTimeout(() => { setBusy(false); wfToast('ok', 'Saved as Safety-Ready-' + SERIAL + '.pdf (sample)'); }, 900); };
  return <CShell narrow back onBack={() => WFGo('WF-16')} title="Your certificate"
    action={<><CBtn onClick={dl} disabled={busy}>{busy ? 'Preparing...' : 'Download PDF'}<Mark n={3}/></CBtn><CBtn variant="secondary" onClick={() => WFGo('WF-18')}>Share<Mark n={4}/></CBtn></>}>
    <div><Cert name={name}/><Mark n={1}/></div>
    <div style={{font: '500 13px/1.5 Inter', color: 'var(--c-sec)', display: 'flex', gap: 8}}><Ic name="info" size={16}/>The serial number and QR code let anyone check the certificate is genuine.<Mark n={2}/></div>
    {size === 'mobile' && <Ask id="CQ-25"><div style={{font: '500 13px/1.5 Inter', color: 'var(--c-sec)', display: 'flex', gap: 8}}><Ic name="smartphone" size={16}/>The PDF is a landscape page. On the phone, turn it sideways to read it in full.<Mark n={5} open/></div></Ask>}
    {size !== 'mobile' && <Ask id="CQ-25"><div style={{font: '500 13px/1.5 Inter', color: 'var(--c-sec)'}}>The PDF is a landscape A4 page.<Mark n={5} open/></div></Ask>}
  </CShell>;
}

WFScreen('WF-17', Screen);
})();
