(function () {
const {useState} = React;
const VT = (window.QBANK_STATS || {}).types || [], VC = (window.QBANK_STATS || {}).vtypes || {};
const P0 = {qtypes: ['Generic', 'Two-wheeler'], pass: '7', idle: '90', notice: '20', en: true, hi: true, order: 'sequence', cert: true, faqFirst: '6', voice: '300', maxText: '300', maxSpeech: '30', offRepeat: '2', rudeRepeat: '3', msgs: {}};
function Screen() {
  const [saved, setSaved] = useStore('programme', P0);
  const [f, setF] = useState(saved);
  const [err, setErr] = useState({});
  const set = (k, v) => { setF({...f, [k]: v}); setErr({...err, [k]: undefined}); };
  const dirty = JSON.stringify(f) !== JSON.stringify(saved);
  const save = () => {
    const e = {};
    const pass = Number(f.pass), idle = Number(f.idle), notice = Number(f.notice);
    if (!Number.isInteger(pass) || pass < 1 || pass > 10) e.pass = 'Enter a whole number from 1 to 10.';
    if (!Number.isInteger(idle) || idle < 30 || idle > 600) e.idle = 'Enter seconds from 30 to 600.';
    if (!Number.isInteger(notice) || notice < 5 || notice > 60) e.notice = 'Enter seconds from 5 to 60.';
    else if (!e.idle && notice >= idle) e.notice = 'The notice must be shorter than the idle time.';
    const ff = Number(f.faqFirst), vs = Number(f.voice);
    if (!Number.isInteger(ff) || ff < 3 || ff > 8) e.faqFirst = 'Enter a whole number from 3 to 8.';
    if (!Number.isInteger(vs) || vs < 30 || vs > 1800) e.voice = 'Enter seconds from 30 to 1800.';
    const rng = (k, lo, hi, m) => { const v = Number(f[k]); if (!Number.isInteger(v) || v < lo || v > hi) e[k] = m; };
    rng('maxText', 50, 1000, 'Enter a whole number from 50 to 1000.'); rng('maxSpeech', 5, 60, 'Enter seconds from 5 to 60.'); rng('offRepeat', 2, 5, 'Enter a whole number from 2 to 5.'); rng('rudeRepeat', 2, 10, 'Enter a whole number from 2 to 10.');
    const emptyMsg = (window.AV_MSGS || []).find(m => ((f.msgs || {})[m.k] || {}).en === '' || ((f.msgs || {})[m.k] || {}).hi === '');
    if (emptyMsg) e.msgs = 'A message cannot be empty. Use "Restore" to go back to the standard wording.';
    if (!f.en && !f.hi) e.lang = 'Keep at least one language on.';
    if (!(f.qtypes || []).length) e.qtypes = 'Switch on at least one question type.';
    else if ((f.qtypes || []).reduce((n, t) => n + (VC[t] || 0), 0) < Number(f.pass) || (f.qtypes || []).reduce((n, t) => n + (VC[t] || 0), 0) < 10) e.qtypes = 'The chosen types have fewer than 10 questions. Switch on more types.';
    setErr(e);
    if (Object.keys(e).length) { wfToast('bad', 'Some settings need a change. See the messages in red.'); return; }
    setSaved(f); wfToast('ok', 'Programme settings saved. New sessions use them.');
  };
  const undo = () => { setF(saved); setErr({}); };
  return <AppShell active="WF-34" title="Programme settings" subtitle="How the programme runs for your customers"
    actions={<><Btn disabled={!dirty} onClick={undo}>Discard changes</Btn><Btn variant="primary" disabled={!dirty} onClick={save}>Save settings</Btn></>}>
    {dirty && <Note tone="warn">You have unsaved changes.</Note>}
    <Panel title={<span>Assessment<Mark n={1}/></span>} sub="Applies to the quiz in the Assessment stage">
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16}}>
        <Ask id="CQ-52"><Input label="Pass mark (correct answers out of 10)" required type="number" value={f.pass} onChange={v => set('pass', v)} error={err.pass} hint="Sample value 7. To be agreed with Hero."/></Ask>
        <Select label="Questions can be skipped" value="Yes" options={['Yes']} disabled onChange={() => {}}/></div>
      <div style={{marginTop: 16}}><div style={{font: '600 13px var(--wf-font-body)', marginBottom: 8}}>Question types used in the quiz<Mark n={6}/></div>
        <div style={{display: 'flex', gap: 22, flexWrap: 'wrap'}}>{VT.map(t => <Toggle key={t} on={(f.qtypes || []).includes(t)} label={t + ' (' + (VC[t] || 0) + ')'} onChange={v => set('qtypes', v ? (f.qtypes || []).concat([t]) : (f.qtypes || []).filter(x => x !== t))}/>)}</div>
        {err.qtypes && <div style={{fontSize: 12.5, color: 'var(--wf-bad)', marginTop: 6}}>{err.qtypes}</div>}
        <div style={{fontSize: 13, color: 'var(--wf-muted)', marginTop: 8}}>The ten questions are drawn only from the types switched on. For Hero the suggestion is Generic and Two-wheeler. Missing numbers are never drawn.</div></div>
      <div style={{fontSize: 13, color: 'var(--wf-muted)', marginTop: 12}}>Skipping is always allowed on lessons and quiz questions, and there is no timer. These are fixed rules, not settings.</div></Panel>
    <Panel title={<span>Avatar window<Mark n={7}/></span>} sub="How the assistant window opens for your customers">
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16}}>
        <Input label="Suggested questions shown first" required type="number" value={f.faqFirst} onChange={v => set('faqFirst', v)} error={err.faqFirst} hint="3 to 8. A phone shows the first 4. The others are found under More questions."/>
        <Input label="Voice conversation length (seconds)" required type="number" value={f.voice} onChange={v => set('voice', v)} error={err.voice} hint="Platform default 300 seconds (5 minutes)."/></div></Panel>
    <Panel title={<span>Questions the window accepts<Mark n={8}/></span>} sub="Limits for typed and spoken questions">
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16}}>
        <Input label="Longest typed question (characters)" required type="number" value={f.maxText} onChange={v => set('maxText', v)} error={err.maxText} hint="Platform default 300. Longer text is cut off with a message."/>
        <Input label="Longest spoken question (seconds)" required type="number" value={f.maxSpeech} onChange={v => set('maxSpeech', v)} error={err.maxSpeech} hint="Platform default 30."/>
        <Input label="Outside questions in a row before examples are shown" required type="number" value={f.offRepeat} onChange={v => set('offRepeat', v)} error={err.offRepeat} hint="Platform default 2."/>
        <Input label="Rude messages in a session before the reset message" required type="number" value={f.rudeRepeat} onChange={v => set('rudeRepeat', v)} error={err.rudeRepeat} hint="Platform default 3."/></div></Panel>
    <Panel title={<span>Messages<Mark n={9}/></span>} sub="What the avatar says when it cannot answer. One wording per language; the avatar speaks it and shows it as text.">
      {err.msgs && <Note tone="bad">{err.msgs}</Note>}
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>{(window.AV_MSGS || []).map(m => { const o = (f.msgs || {})[m.k] || {}; const ch = o.en !== undefined || o.hi !== undefined;
        const put = (l, v) => set('msgs', {...(f.msgs || {}), [m.k]: {...o, [l]: v}});
        return <div key={m.k} style={{borderTop: '1px solid var(--wf-line, #E3E5E8)', paddingTop: 12}}>
          <div style={{display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8}}><b style={{font: '600 14px var(--wf-font-body)'}}>{m.when}</b>{ch && <Pill tone="info">Changed</Pill>}{ch && <Btn variant="ghost" onClick={() => { const n = {...(f.msgs || {})}; delete n[m.k]; set('msgs', n); }}>Restore</Btn>}</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 12}}>
            <Input label="English" value={o.en !== undefined ? o.en : m.en} onChange={v => put('en', v)}/>
            <Input label="Hindi" value={o.hi !== undefined ? o.hi : m.hi} onChange={v => put('hi', v)}/></div></div>; })}</div>
      <div style={{fontSize: 13, color: 'var(--wf-muted)', marginTop: 12}}>A message is read aloud, so keep it to one or two short sentences. Rude words are never repeated back. These messages are not the approved answers; they are never sent to the language model.</div></Panel>
    <Panel title={<span>Idle session<Mark n={2}/></span>} sub="Used mainly on the shared kiosk">
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16}}>
        <Input label="Idle time before the notice (seconds)" required type="number" value={f.idle} onChange={v => set('idle', v)} error={err.idle}/>
        <Input label={'"Are you still there?" notice (seconds)'} required type="number" value={f.notice} onChange={v => set('notice', v)} error={err.notice}/></div>
      <div style={{fontSize: 13, color: 'var(--wf-muted)', marginTop: 8}}>After {f.idle || '-'} seconds without a touch the notice shows for {f.notice || '-'} seconds, then the session ends and the kiosk returns to the start.</div></Panel>
    <Panel title={<span>Languages<Mark n={3}/></span>} sub="The customer switches between them at any time">
      <div style={{display: 'flex', gap: 28, flexWrap: 'wrap'}}><Toggle on={f.en} onChange={v => set('en', v)} label="English"/><Toggle on={f.hi} onChange={v => set('hi', v)} label="Hindi"/></div>
      {err.lang && <div style={{fontSize: 12.5, color: 'var(--wf-bad)', marginTop: 6}}>{err.lang}</div>}
      <div style={{fontSize: 13, color: 'var(--wf-muted)', marginTop: 8}}>A language can be on only when all its lessons and questions are translated and approved.</div></Panel>
    <Panel title={<span>Order and certificate<Mark n={4}/></span>}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16, alignItems: 'end'}}>
        <Ask id="CQ-08"><Select label="Unlock order of the three stages" value={f.order} onChange={v => set('order', v)} options={[{value: 'sequence', label: 'In sequence (Awareness, Education, Assessment)'}, {value: 'open', label: 'All stages open'}]}/></Ask>
        <Toggle on={f.cert} onChange={v => set('cert', v)} label={'Issue the "Safety Ready" certificate'}/></div>
      {!f.cert && <Note tone="warn">With the certificate off, customers who pass see their result only. Existing certificates stay valid.</Note>}</Panel>
    <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}><Btn variant="primary" disabled={!dirty} onClick={save}>Save settings</Btn><Mark n={5}/>
      <a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo('WF-33'); }} style={{alignSelf: 'center'}}>Branding settings are on their own page</a></div>
  </AppShell>;
}
WFScreen('WF-34', Screen);
})();
