(function () {
const {useState} = React;
const B0 = {tenant: 'Hero MotoCorp', programme: 'Suraksha Mitra', logo: '', color: '#E31B22', certTitle: 'Safety Ready', certBody: 'This certifies that {name} has completed the {programme} road-safety programme with {tenant}.', defLang: 'English', switchLang: true};
const lum = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = hex => (1.05) / (lum(hex) + 0.05);
const HEX = /^#[0-9A-Fa-f]{6}$/;
function Screen() {
  const {size} = useWF();
  const [saved, setSaved] = useStore('branding', B0);
  const [f, setF] = useState(Object.assign({}, saved));
  const [err, setErr] = useState({});
  const set = (k, v) => setF(Object.assign({}, f, {[k]: v}));
  const okColor = HEX.test(f.color);
  const ratio = okColor ? contrast(f.color) : 0;
  const col = okColor ? f.color : saved.color;
  const save = () => {
    const e = {};
    if (!f.tenant.trim()) e.tenant = 'Enter the tenant name.';
    if (!f.programme.trim()) e.programme = 'Enter the programme name.';
    if (!okColor) e.color = 'Enter a colour like #E31B22.';
    else if (ratio < 4.5) e.color = 'White text on this colour is hard to read (contrast ' + ratio.toFixed(1) + ':1). Choose a darker colour.';
    if (!f.certTitle.trim()) e.certTitle = 'Enter the certificate title.';
    if (!f.certBody.trim()) e.certBody = 'Enter the certificate wording.';
    setErr(e);
    if (Object.keys(e).length) return wfToast('bad', 'Please fix the highlighted fields.');
    setSaved(f); wfToast('ok', 'Branding saved. Customers see it the next time they open the app.');
  };
  const reset = async () => {
    const ok = await wfConfirm({title: 'Discard changes?', body: 'The form goes back to the last saved branding.', ok: 'Discard', danger: true});
    if (ok) { setF(Object.assign({}, saved)); setErr({}); }
  };
  const fill = s => s.replace('{name}', 'Rahul Verma').replace('{programme}', f.programme || '...').replace('{tenant}', f.tenant || '...');
  const preview = <div style={{display: 'grid', gap: 14}}>
    <div style={{border: '1px solid var(--wf-border)', borderRadius: 16, overflow: 'hidden', background: '#fff', maxWidth: 360}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderBottom: '1px solid #EDEDED'}}>
        <div style={{width: 36, height: 36, borderRadius: 8, background: f.logo ? '#fff' : col, color: '#fff', display: 'grid', placeItems: 'center', font: '700 15px Inter', border: f.logo ? '1px dashed #999' : 'none'}}>{f.logo ? <Ic name="image" size={18} color="#555"/> : (f.tenant || 'T').slice(0, 1).toUpperCase()}</div>
        <div><div style={{font: '700 15px/1.1 Inter', color: '#1A1A1A'}}>{f.programme || 'Programme'}</div><div style={{font: '500 12px/1.3 Inter', color: '#5B5B5B'}}>{f.tenant || 'Tenant'}</div></div></div>
      <div style={{padding: 14, display: 'grid', gap: 10}}>
        <div style={{font: '500 14px/1.5 Inter', color: '#1A1A1A'}}>Namaste! Let us learn to ride safe together.</div>
        <button type="button" onClick={() => wfToast('info', 'This is only a preview of the button.')} style={{all: 'unset', boxSizing: 'border-box', textAlign: 'center', minHeight: 48, borderRadius: 12, background: col, color: '#fff', font: '700 16px Inter', cursor: 'pointer'}}>Get started</button>
        <span style={{font: '600 13px Inter', color: col}}>Link and highlight colour</span></div></div>
    <div style={{border: '2px solid ' + col, borderRadius: 14, padding: 16, maxWidth: 360, textAlign: 'center', background: '#fff'}}>
      <div style={{font: '600 12px Inter', color: '#5B5B5B', letterSpacing: '.08em', textTransform: 'uppercase'}}>{f.tenant || 'Tenant'}</div>
      <div style={{font: '700 24px Inter', color: col, margin: '4px 0'}}>{f.certTitle || 'Certificate'}</div>
      <div style={{font: '400 14px/1.5 Inter', color: '#1A1A1A'}}>{fill(f.certBody)}</div></div></div>;
  return <AppShell active="WF-33" title="Branding" subtitle="How the customer app looks for your programme (sample content)"
    actions={<><Btn onClick={reset}>Discard changes</Btn><Btn variant="primary" icon="save" onClick={save}>Save branding</Btn></>}>
    <div style={{display: 'grid', gridTemplateColumns: size === 'desktop' ? '1fr 400px' : '1fr', gap: 18, alignItems: 'start'}}>
      <div>
        <Panel title="Names and logo">
          <div style={{display: 'grid', gap: 12}}>
            <Input label="Tenant name" required value={f.tenant} onChange={v => set('tenant', v)} error={err.tenant} mark={<Mark n={1}/>}/>
            <Input label="Programme name" required value={f.programme} onChange={v => set('programme', v)} error={err.programme}/>
            <div><span style={{fontSize: 12.5, color: 'var(--wf-muted)'}}>Logo<Mark n={2}/></span>
              <div style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 4}}>
                <div style={{width: 96, height: 64, border: '2px dashed var(--wf-border-strong)', display: 'grid', placeItems: 'center', fontSize: 12.5, color: 'var(--wf-muted)', background: 'var(--wf-sunken)'}}>{f.logo || 'No logo'}</div>
                <Btn icon="upload" onClick={() => { set('logo', 'tenant-logo.png'); wfToast('info', 'Sample logo attached. Real upload is not part of this mock-up.'); }}>{f.logo ? 'Replace logo' : 'Choose logo'}</Btn>
                {f.logo && <Btn variant="ghost" small onClick={() => set('logo', '')}>Remove</Btn>}</div>
              <div style={{fontSize: 12.5, color: 'var(--wf-muted)', marginTop: 4}}>PNG or SVG with a transparent background.</div></div></div></Panel>
        <Panel title={<span>Primary colour<Mark n={3}/></span>}>
          <div style={{display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap'}}>
            <label style={{display: 'flex', flexDirection: 'column', gap: 4}}><span style={{fontSize: 12.5, color: 'var(--wf-muted)'}}>Pick</span>
              <input type="color" aria-label="Pick primary colour" value={okColor ? f.color : '#E31B22'} onChange={e => set('color', e.target.value.toUpperCase())} style={{width: 56, height: 48, padding: 2, border: '1px solid var(--wf-border-strong)', background: '#fff'}}/></label>
            <Input label="Colour code" required value={f.color} onChange={v => set('color', v)} error={err.color} mono style={{maxWidth: 200}}/>
            <Pill tone={okColor && ratio >= 4.5 ? 'ok' : 'bad'}>{okColor ? 'Contrast with white text ' + ratio.toFixed(1) + ':1' : 'Not a valid colour'}</Pill></div></Panel>
        <Panel title={<span>Certificate wording<Mark n={4}/></span>}>
          <Ask id="CQ-44"><div style={{display: 'grid', gap: 12}}>
            <Input label="Certificate title" required value={f.certTitle} onChange={v => set('certTitle', v)} error={err.certTitle}/>
            <TextArea label="Wording (use {name}, {programme} and {tenant})" required rows={3} value={f.certBody} onChange={v => set('certBody', v)}/>
            {err.certBody && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{err.certBody}</span>}</div></Ask></Panel>
        <Panel title={<span>Language<Mark n={5}/></span>}>
          <div style={{display: 'grid', gap: 12}}>
            <Select label="Language shown first" value={f.defLang} options={['English', 'Hindi']} onChange={v => set('defLang', v)} style={{maxWidth: 240}}/>
            <Toggle on={f.switchLang} onChange={v => set('switchLang', v)} label="Customers can switch between English and Hindi"/></div></Panel></div>
      <div style={{position: size === 'desktop' ? 'sticky' : undefined, top: 12}}>
        <Panel title="Live preview" sub="Updates as you type. Customer app header, button and certificate."><Mark n={3}/>{preview}</Panel></div></div>
  </AppShell>;
}
WFScreen('WF-33', Screen);
})();
