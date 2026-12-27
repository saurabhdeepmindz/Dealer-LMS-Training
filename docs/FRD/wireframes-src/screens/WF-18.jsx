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
  const [c] = useStore('cust', {name: 'Rahul Verma'});
  const name = c.name || 'Rahul Verma';
  const LINK = 'mitra.example/check/' + SERIAL;                      // sample address
  const opts = [['message-circle', 'WhatsApp'], ['message-square', 'Messages'], ['mail', 'Email'], ['image', 'Save image'], ['copy', 'Copy link'], ['ellipsis', 'More']];
  const tap = l => { if (l === 'Copy link') return wfToast('ok', 'Link copied: ' + LINK); wfToast('ok', 'Sample: the phone opens ' + l + ' here with the certificate.'); };
  return <CShell narrow back onBack={() => WFGo('WF-16')} title="Share your certificate"
    action={<CBtn variant="secondary" onClick={() => WFGo('WF-16')}>Close<Mark n={4}/></CBtn>}>
    <div style={{transform: 'scale(.92)', transformOrigin: 'top center', margin: '-6px 0 -14px'}}><Cert name={name} compact/><Mark n={1}/></div>
    <Ask id="CQ-26"><div style={{background: 'var(--c-surface)', borderRadius: 20, padding: 16, border: '1px solid var(--c-line)'}}>
      <div style={{width: 40, height: 4, borderRadius: 2, background: 'var(--c-card)', margin: '0 auto 12px'}}/>
      <div style={{font: '700 15px Inter', marginBottom: 12}}>Share with<Mark n={2} open/></div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10}}>
        {opts.map(([ic, l]) => <button key={l} type="button" onClick={() => tap(l)} style={{all: 'unset', boxSizing: 'border-box', cursor: 'pointer', minHeight: 84, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, background: '#fff', borderRadius: 14, border: '1px solid var(--c-line)', font: '600 13px Inter', textAlign: 'center'}}><Ic name={ic} size={24}/>{l}</button>)}</div></div></Ask>
    <div style={{font: '500 13px/1.5 Inter', color: 'var(--c-sec)'}}>This sheet stands in for the phone's own share sheet. The link opens the public check page. <a href="#" onClick={e => { e.preventDefault(); WFGo('WF-24'); }} style={{color: 'var(--c-red-dark)', fontWeight: 600}}>Open the check page</a><Mark n={3}/></div>
  </CShell>;
}

WFScreen('WF-18', Screen);
})();
