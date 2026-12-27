(function () {
const {useState} = React;
const A0 = {name: 'Mitra', label: 'AI assistant', agentLabel: 'Agent response', llmOn: true, limit: 5000, used: 3420, picture: ''};
const WAIT0 = [{s: '3', t: 'Let me think about that.'}, {s: '8', t: 'Still working on it. Thank you for waiting.'}, {s: '15', t: 'This is taking longer than usual. You can read the answer as text.'}, {s: '30', t: 'Sorry, this is taking too long. Please try again.'}];
const AP0 = [
  {code: 'A-01', q: 'Is it safe to ride without a helmet for a short distance?', a: 'No. Most accidents happen close to home. Wear your helmet on every ride.', hi: 'नहीं। ज़्यादातर दुर्घटनाएँ घर के पास होती हैं। हर सवारी पर हेलमेट पहनें।', status: 'Published'},
  {code: 'A-02', q: 'How do I check my tyre pressure?', a: 'Use a pressure gauge when the tyres are cold and compare with the value in your owner\'s manual.', hi: '', status: 'Published'},
  {code: 'A-03', q: 'Why does my bike skid in the rain?', a: 'Wet roads reduce grip. Slow down, brake early and gently, and avoid painted lines.', hi: 'गीली सड़क पर पकड़ कम होती है। धीमे चलें, जल्दी और हल्के से ब्रेक लगाएँ।', status: 'In review'}];
function Screen() {
  const {size} = useWF();
  const [a, setA] = useStore('assistant', A0);
  const [ap, setAp] = useStore('approved', AP0);
  const [id, setId] = useState({name: a.name, label: a.label, agentLabel: a.agentLabel});
  const [idErr, setIdErr] = useState({});
  const [limit, setLimit] = useState(String(a.limit));
  const [limErr, setLimErr] = useState('');
  const [wait, setWait] = useStore('waitMsgs', WAIT0);
  const [waitErr, setWaitErr] = useState({});
  const saveWait = () => {
    const e = {}; let prev = 0;
    wait.forEach((w, i) => { const n = Number(w.s); if (!Number.isInteger(n) || n < 1 || n > 120) e[i] = 'Seconds from 1 to 120.'; else if (n <= prev) e[i] = 'Must be later than the one before.'; else prev = n; if (!w.t.trim() && !e[i]) e[i] = 'Write the message.'; });
    setWaitErr(e); if (Object.keys(e).length) return wfToast('bad', 'Please fix the highlighted times.');
    wfToast('ok', 'Waiting messages saved.');
  };
  const [dr, setDr] = useState(null);
  const [drErr, setDrErr] = useState({});
  const saveId = () => {
    const e = {};
    if (!id.name.trim()) e.name = 'Enter the assistant name.'; else if (id.name.length > 20) e.name = 'Use 20 characters or fewer.';
    if (!id.label.trim()) e.label = 'Enter the label shown on approved answers.';
    if (!id.agentLabel.trim()) e.agentLabel = 'Enter the label shown on language-model answers.';
    if (id.label.trim() && id.label.trim().toLowerCase() === id.agentLabel.trim().toLowerCase()) e.agentLabel = 'The two labels must be different so customers can tell the answers apart.';
    setIdErr(e);
    if (Object.keys(e).length) return wfToast('bad', 'Please fix the highlighted fields.');
    setA(Object.assign({}, a, {name: id.name.trim(), label: id.label.trim(), agentLabel: id.agentLabel.trim()}));
    wfToast('ok', 'Assistant details saved.');
  };
  const toggle = async v => {
    const ok = await wfConfirm(v ? {title: 'Turn on language-model answers?', body: 'When an approved answer is not found, the assistant may answer road safety and vehicle questions with a language model, using only your approved content. Answers are labelled "' + a.agentLabel + '". Usage counts against your monthly limit.', ok: 'Turn on'}
      : {title: 'Turn off language-model answers?', body: 'The assistant will answer only from approved answers. Other questions go to the unanswered list for your team to review.', ok: 'Turn off', danger: true});
    if (!ok) return;
    setA(Object.assign({}, a, {llmOn: v}));
    wfToast(v ? 'ok' : 'warn', v ? 'Language-model answers are on.' : 'Language-model answers are off.');
  };
  const saveLimit = () => {
    const n = Number(limit);
    if (!/^\d+$/.test(limit.trim()) || n < 100 || n > 100000) { setLimErr('Enter a whole number from 100 to 100,000.'); return; }
    setLimErr(''); setA(Object.assign({}, a, {limit: n})); wfToast('ok', 'Monthly limit set to ' + n.toLocaleString('en-IN') + ' answers.');
  };
  const openNew = () => { setDrErr({}); setDr({code: '', q: '', a: '', hi: '', status: 'Draft'}); };
  const saveDr = () => {
    const e = {};
    if (!dr.q.trim()) e.q = 'Enter the question customers ask.';
    if (dr.a.trim().length < 10) e.a = 'The English answer needs at least 10 characters.';
    if (dr.status === 'Published' && !dr.hi.trim()) e.hi = 'Add the Hindi answer before publishing.';
    setDrErr(e);
    if (Object.keys(e).length) return;
    const code = dr.code || 'A-' + String(ap.length + 1).padStart(2, '0');
    const rec = Object.assign({}, dr, {code});
    setAp(ap.some(x => x.code === code) ? ap.map(x => x.code === code ? rec : x) : ap.concat([rec]));
    setDr(null); wfToast('ok', 'Approved answer ' + code + ' saved.');
  };
  const del = async x => {
    const ok = await wfConfirm({title: 'Delete ' + x.code + '?', body: 'The assistant will stop using this answer.', ok: 'Delete', danger: true});
    if (ok) { setAp(ap.filter(y => y.code !== x.code)); wfToast('ok', x.code + ' deleted.'); }
  };
  const tone = {Published: 'ok', 'In review': 'warn', Draft: 'neutral'};
  const pct = Math.min(100, Math.round(a.used / a.limit * 100));
  const bubble = (who, tag, text, c) => <div style={{background: c, borderRadius: 14, padding: 12, fontSize: 14, lineHeight: 1.5}}><b>{who}</b> <span style={{fontSize: 12, color: 'var(--wf-muted)'}}>· {tag}</span><div style={{marginTop: 2}}>{text}</div></div>;
  return <AppShell active="WF-31" title="Assistant settings" subtitle="How the assistant looks and answers for your customers (sample content)">
    <Panel title="Name, picture and labels">
      <div style={{display: 'grid', gridTemplateColumns: size === 'desktop' ? '1fr 1fr' : '1fr', gap: 18}}>
        <div style={{display: 'grid', gap: 12}}>
          <Input label="Assistant name" required value={id.name} onChange={v => setId(Object.assign({}, id, {name: v}))} error={idErr.name} mark={<Mark n={1}/>}/>
          <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
            <div style={{width: 84, height: 84, borderRadius: '50%', background: '#FDE9E8', overflow: 'hidden', flex: 'none', border: '1px solid #F4C3C1'}}><MitraFigure mode="idle" alt="Default character"/></div>
            <div><Btn icon="upload" onClick={() => wfToast('info', 'Picture upload is not part of this mock-up. The default character stays.')}>Change picture</Btn>
              <div style={{fontSize: 12.5, color: 'var(--wf-muted)', marginTop: 4}}>Square image, at least 256 px. Until you upload one, the default friendly character "Mitra" is shown.</div></div></div>
          <Input label="Label on approved answers" required value={id.label} onChange={v => setId(Object.assign({}, id, {label: v}))} error={idErr.label} mark={<Mark n={2}/>}/>
          <Input label="Label on language-model answers" required value={id.agentLabel} onChange={v => setId(Object.assign({}, id, {agentLabel: v}))} error={idErr.agentLabel}/>
          <div><Btn variant="primary" onClick={saveId}>Save details</Btn></div></div>
        <div style={{display: 'grid', gap: 10, alignContent: 'start'}}><div style={{fontSize: 12.5, color: 'var(--wf-muted)'}}>What customers see</div>
          {bubble(id.name || '...', id.label, 'Always wear your helmet, even for a short ride.', 'var(--wf-accent-tint)')}
          {bubble(id.name || '...', id.agentLabel, 'Sample content. Check tyre pressure when tyres are cold.', 'var(--wf-sunken)')}</div></div></Panel>
    <Panel title={<span>Approved answers<Mark n={3}/></span>} sub="The assistant answers from this list first." right={<Btn icon="plus" onClick={openNew}>Add answer</Btn>} pad={false}>
      <Ask id="CQ-43"><DataTable cardTitle="q" empty="No approved answers yet. Add the first one."
        columns={[{key: 'code', label: 'ID', w: 70}, {key: 'q', label: 'Customer question', sortable: true}, {key: 'a', label: 'Answer', hide: 'tablet'}, {key: 'status', label: 'Status', sortable: true}, {key: 'act', label: '', align: 'right', w: 50}]}
        rows={ap.map(x => ({key: x.code, sort: {q: x.q, status: x.status}, code: <span className="wf-mono">{x.code}</span>, q: x.q, a: x.a.length > 70 ? x.a.slice(0, 70) + '...' : x.a, status: <Pill tone={tone[x.status] || 'neutral'}>{x.status}</Pill>,
          act: <RowMenu items={[{label: 'Edit', icon: 'pencil', onClick: () => { setDrErr({}); setDr(Object.assign({}, x)); }}, {label: 'Delete', icon: 'trash-2', danger: true, onClick: () => del(x)}]}/>}))}
        onRow={r => { const x = ap.find(y => y.code === r.key); setDrErr({}); setDr(Object.assign({}, x)); }}/></Ask></Panel>
    <Panel title={<span>Language-model answers<Mark n={4}/></span>}>
      <Toggle on={a.llmOn} onChange={toggle} label={a.llmOn ? 'On: used only when no approved answer is found' : 'Off: approved answers only'}/>
      <div style={{marginTop: 12}}><Note>Guardrails. The language model answers only road safety and vehicle questions. It uses your approved content as its source, labels every answer "{a.agentLabel}", and politely declines other topics. Questions it cannot answer go to the unanswered list.</Note></div>
      <div style={{opacity: a.llmOn ? 1 : .5}}>
        <div style={{display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap'}}>
          <Input label="Monthly usage limit (answers)" type="number" value={limit} onChange={setLimit} error={limErr} hint="Applies to language-model answers only" mark={<Mark n={5}/>} style={{maxWidth: 260}}/>
          <Btn onClick={saveLimit} disabled={!a.llmOn}>Save limit</Btn></div>
        <Ask id="CQ-42"><div style={{marginTop: 12, maxWidth: 420}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 13}}><span>Used this month (sample)</span><b>{a.used.toLocaleString('en-IN')} of {a.limit.toLocaleString('en-IN')}</b></div>
          <div style={{height: 12, background: 'var(--wf-sunken)', borderRadius: 6, marginTop: 4}}><div style={{width: pct + '%', height: '100%', borderRadius: 6, background: pct > 85 ? 'var(--wf-warn)' : 'var(--wf-ok)'}}/></div>
          <div style={{fontSize: 12.5, color: 'var(--wf-muted)', marginTop: 4}}>At the limit, the assistant answers from approved answers only.</div></div></Ask></div></Panel>
    <Panel title={<span>Waiting messages<Mark n={6}/></span>} sub="What the avatar says when an answer is slow. Spoken and shown, in each language you offer.">
      <div style={{display: 'grid', gap: 12}}>
        {wait.map((w, i) => <div key={i} style={{display: 'grid', gridTemplateColumns: size === 'mobile' ? '1fr' : '140px 1fr', gap: 12, alignItems: 'end'}}>
          <Input label={i === 0 ? 'After (seconds)' : ''} type="number" value={w.s} onChange={v => setWait(wait.map((x, j) => j === i ? {...x, s: v} : x))} error={waitErr[i]}/>
          <Input label={i === 0 ? 'Message the avatar says' : ''} value={w.t} onChange={v => setWait(wait.map((x, j) => j === i ? {...x, t: v} : x))}/></div>)}
        <div><Btn variant="primary" onClick={saveWait}>Save waiting messages</Btn></div>
        <div style={{fontSize: 13, color: 'var(--wf-muted)'}}>The times must go up from the first message to the last. Defaults: 3, 8, 15 and 30 seconds.</div></div></Panel>
    <Drawer open={!!dr} title={dr && dr.code ? 'Edit answer ' + dr.code : 'Add approved answer'} sub="Sample content" onClose={() => setDr(null)}
      footer={<><Btn onClick={() => setDr(null)}>Cancel</Btn><Btn variant="primary" onClick={saveDr}>Save answer</Btn></>}>
      {dr && <div style={{display: 'grid', gap: 12}}>
        <Input label="Customer question" required value={dr.q} onChange={v => setDr(Object.assign({}, dr, {q: v}))} error={drErr.q}/>
        <TextArea label="Answer (English)" required rows={4} value={dr.a} onChange={v => setDr(Object.assign({}, dr, {a: v}))}/>
        {drErr.a && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{drErr.a}</span>}
        <TextArea label="Answer (Hindi)" rows={4} value={dr.hi} onChange={v => setDr(Object.assign({}, dr, {hi: v}))}/>
        {drErr.hi && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{drErr.hi}</span>}
        <Select label="Status" value={dr.status} options={['Draft', 'In review', 'Published']} onChange={v => setDr(Object.assign({}, dr, {status: v}))}/></div>}</Drawer>
  </AppShell>;
}
WFScreen('WF-31', Screen);
})();
