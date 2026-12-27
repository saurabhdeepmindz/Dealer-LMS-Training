/* Customer app parts (phone first). Used by the customer screens WF-01..WF-24. Sample content only. */
(function () {
const {useState} = React;
const T = {name: 'Hero MotoCorp', programme: 'Suraksha Mitra', assistant: 'Mitra', label: 'AI assistant'};   // tenant settings
window.CT = T;

function Logo() {
  return <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
    <div style={{width: 36, height: 36, borderRadius: 8, background: 'var(--c-red)', color: '#fff', display: 'grid', placeItems: 'center', font: '700 15px Inter'}}>H</div>
    <div><div style={{font: '700 15px/1.1 Inter', color: 'var(--c-text)'}}>{T.programme}</div><div style={{font: '500 12px/1.3 Inter', color: 'var(--c-sec)'}}>{T.name}</div></div></div>;
}
function Avatar({size = 48}) {
  return <div style={{width: size, height: size, borderRadius: '50%', background: 'linear-gradient(135deg,#E31B22,#EC1C24)', color: '#fff', display: 'grid', placeItems: 'center', flex: 'none', font: `700 ${size * .36}px Inter`}}>M</div>;
}
function Assistant({text, compact}) {          // assistant card with the tenant's label and name
  return <div style={{background: 'var(--c-tint)', border: '1px solid #F4C3C1', borderRadius: 16, padding: compact ? 12 : 18, display: 'flex', gap: 12, alignItems: 'flex-start'}}>
    <Avatar size={compact ? 40 : 56}/>
    <div style={{minWidth: 0}}><div style={{font: '700 14px Inter', color: 'var(--c-text)'}}>{T.assistant} <span style={{font: '500 12px Inter', color: 'var(--c-sec)'}}>· {T.label}</span></div>
      <div style={{font: '400 15px/1.5 Inter', color: 'var(--c-text)', marginTop: 4}}>{text}</div></div></div>;
}
function Lang() {
  const [l, setL] = useState('EN');
  return <div style={{display: 'inline-flex', border: '1px solid var(--c-ctl)', borderRadius: 999, overflow: 'hidden'}}>
    {['EN', 'हिं'].map(x => <button key={x} onClick={() => setL(x)} style={{all: 'unset', cursor: 'pointer', padding: '6px 12px', font: '600 13px Inter', background: l === x ? 'var(--c-red)' : '#fff', color: l === x ? '#fff' : 'var(--c-text)'}}>{x}</button>)}</div>;
}
function CBtn({children, onClick, variant = 'primary', disabled, style}) {
  const p = variant === 'primary';
  return <button type="button" disabled={disabled} onClick={onClick || (() => wfNotBuilt(String(children)))} style={{all: 'unset', boxSizing: 'border-box', cursor: disabled ? 'not-allowed' : 'pointer', width: '100%', minHeight: 52, textAlign: 'center', borderRadius: 12, font: '700 16px Inter', opacity: disabled ? .45 : 1,
    background: p ? 'linear-gradient(90deg,#E31B22,#EC1C24)' : '#fff', color: p ? '#fff' : 'var(--c-red-dark)', border: p ? '1px solid var(--c-red)' : '1.5px solid var(--c-red)', ...style}}>{children}</button>;
}
function Field({label, value, onChange, placeholder, prefix, error, inputMode, maxLength}) {
  return <label style={{display: 'block'}}><div style={{font: '600 13px Inter', color: 'var(--c-text)', marginBottom: 6}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'center', minHeight: 52, border: `1.5px solid ${error ? '#B3261E' : 'var(--c-ctl)'}`, borderRadius: 12, background: '#fff', overflow: 'hidden'}}>
      {prefix && <span style={{padding: '0 12px', font: '600 15px Inter', color: 'var(--c-sec)', borderRight: '1px solid var(--c-line)'}}>{prefix}</span>}
      <input value={value} inputMode={inputMode} maxLength={maxLength} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{all: 'unset', flex: 1, padding: '0 14px', font: '500 16px Inter', color: 'var(--c-text)', minWidth: 0}}/></div>
    {error && <div style={{font: '500 13px Inter', color: '#B3261E', marginTop: 4}}>{error}</div>}</label>;
}
/* Shell: phone = one column with a fixed action bar; wider = two panes (assistant left, content right) */
function CShell({children, assistant, action, title, back, onBack, onMenu = () => WFGo('WF-20'), narrow}) {
  const {size, annotated, page} = useWF();
  const wide = size !== 'mobile';
  const NOCHAT = ['WF-01', 'WF-02', 'WF-03', 'WF-04', 'WF-09', 'WF-10', 'WF-22', 'WF-23', 'WF-24', 'WF-47', 'WF-49'];   // not before sign-in, not on the window itself or on error pages
  const chat = !NOCHAT.includes(page) && /^WF-(0[5-8]|1[1-9]|20|2[1])$/.test(page || '') ? <div style={{position: 'sticky', bottom: !wide && action ? 92 : 0, height: 0, zIndex: 6, display: 'flex', justifyContent: 'flex-end', pointerEvents: 'none'}}>
    <button type="button" onClick={() => { wfStoreSet('chatFrom', page); WFGo('WF-10'); }} aria-label={'Ask ' + T.assistant + ', the ' + T.label}
      style={{all: 'unset', pointerEvents: 'auto', cursor: 'pointer', position: 'absolute', bottom: 14, right: wide ? 24 : 12, display: 'flex', alignItems: 'center', gap: 8, minHeight: 56, padding: '0 18px 0 6px', borderRadius: 999, background: '#fff', border: '2px solid var(--c-red)', boxShadow: '0 6px 18px rgba(0,0,0,.18)', font: '700 15px Inter', color: 'var(--c-red-dark)'}}>
      <Avatar size={44}/>Ask {T.assistant}</button></div> : null;
  const head = <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: wide ? '18px 32px' : '12px 16px', background: '#fff', borderBottom: '1px solid var(--c-line)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>{back && <button onClick={onBack} aria-label="Back" style={{all: 'unset', cursor: 'pointer', width: 40, height: 40, display: 'grid', placeItems: 'center'}}><Ic name="arrow-left" size={22}/></button>}<Logo/></div>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Lang/><button onClick={onMenu} aria-label="Menu" style={{all: 'unset', cursor: 'pointer', width: 40, height: 40, display: 'grid', placeItems: 'center'}}><Ic name="menu" size={24}/></button></div></div>;
  const body = <div style={{display: 'flex', flexDirection: 'column', gap: 16, maxWidth: narrow ? 520 : undefined, margin: narrow && wide ? '0 auto' : undefined, width: '100%'}}>{title && <h1 style={{font: `700 ${wide ? 28 : 22}px/1.25 Inter`, margin: 0, color: 'var(--c-text)'}}>{title}</h1>}{children}</div>;
  if (!wide) return <div style={{background: '#fff', minHeight: 640, display: 'flex', flexDirection: 'column', fontFamily: 'Inter'}}>{head}
    <div style={{padding: 16, display: 'flex', flexDirection: 'column', gap: 16, flex: 1}}>{assistant}{body}</div>
    {chat}
    {action && <div style={{position: 'sticky', bottom: 0, padding: 16, background: '#fff', borderTop: '1px solid var(--c-line)', display: 'flex', flexDirection: 'column', gap: 10}}>{action}</div>}</div>;
  return <div style={{background: 'var(--c-surface)', minHeight: 720, fontFamily: 'Inter'}}>{head}
    <div style={{maxWidth: 1200, margin: '0 auto', padding: 32, display: 'grid', gridTemplateColumns: assistant ? '380px 1fr' : '1fr', gap: 32, alignItems: 'start'}}>
      {assistant && <div style={{position: 'sticky', top: 16}}>{assistant}</div>}
      <div style={{background: '#fff', border: '1px solid var(--c-line)', borderRadius: 20, padding: 32, display: 'flex', flexDirection: 'column', gap: 24}}>{body}{action && <div style={{display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 420}}>{action}</div>}</div></div>{chat}</div>;
}
Object.assign(window, {CShell, CBtn, Field, Assistant, Avatar, Logo, Lang});
})();
