(function () {
const {useState} = React;
const ALL = window.QBANK_ALL || [];
const IMG = window.QBANK_IMG || {};
const LET = ['A', 'B', 'C'];
const FLAGTXT = {'picture missing in the file': 'This question refers to a picture that is not in Hero\'s file.'};
const VT = (window.QBANK_STATS || {}).types || [];
const TOPICS = Object.keys((window.QBANK_STATS || {}).topics || {});
function Screen() {
  const {size} = useWF();
  const [route] = useRoute();
  const r = parseRoute(route);
  const isNew = r.view === 'new';
  const [ed] = useStore('qbankEdits', {});
  const base = isNew ? null : ALL.find(x => String(x.n) === r.code) || null;
  const found = base ? Object.assign({status: base.miss ? 'Missing question' : 'Draft', hi: '', optsHi: ['', '', ''], reason: ''}, base, (ed || {})[base.n] || {}) : null;
  const [f, setF] = useState(() => found ? {en: found.q, hi: found.hi || '', optsEn: found.o.slice(), optsHi: (found.optsHi || ['', '', '']).slice(), correct: found.a, status: found.status === 'Missing question' ? 'Draft' : found.status, topic: found.tp, vt: found.vt, reason: found.reason || '', pic: found.p}
    : {en: '', hi: '', optsEn: ['', '', ''], optsHi: ['', '', ''], correct: -1, status: 'Draft', topic: TOPICS[0] || '', vt: VT[0] || '', reason: '', pic: ''});
  const [err, setErr] = useState({});
  const [dirty, setDirty] = useState(false);
  const set = (k, v) => { setF(Object.assign({}, f, {[k]: v})); setDirty(true); };
  const setOpt = (k, i, v) => { const a = f[k].slice(); a[i] = v; set(k, a); };
  const validate = () => {
    const e = {};
    if (!f.en.trim()) e.en = 'Enter the question in English.';
    f.optsEn.forEach((o, i) => { if (!o.trim()) e['o' + i] = 'Enter option ' + LET[i] + '.'; });
    const filled = f.optsEn.map(o => o.trim().toLowerCase()).filter(Boolean);
    if (new Set(filled).size !== filled.length) e.dup = 'Two options are the same. Make each option different.';
    if (f.correct < 0) e.correct = 'Mark exactly one option as the correct answer.';
    if (f.status === 'Published' && (!f.hi.trim() || f.optsHi.some(o => !o.trim()))) e.hi = 'Add the Hindi question and all three Hindi options before publishing.';
    return e;
  };
  const save = () => {
    const e = validate(); setErr(e);
    if (Object.keys(e).length) { wfToast('bad', 'Please fix the highlighted fields.'); return; }
    const n = found ? found.n : 437;
    const cur = window.wfStoreGet('qbankEdits', {});
    window.wfStoreSet('qbankEdits', Object.assign({}, cur, {[n]: {q: f.en.trim(), hi: f.hi.trim(), o: f.optsEn.map(o => o.trim()), optsHi: f.optsHi.map(o => o.trim()), a: f.correct, status: f.status, tp: f.topic, vt: f.vt, reason: f.reason.trim(), miss: 0, f: []}}));
    flash(String(n));
    wfToast('ok', 'Question ' + n + ' saved.');
    WFGo('WF-29');
  };
  const back = async () => {
    if (dirty) { const ok = await wfConfirm({title: 'Leave without saving?', body: 'Your changes to this question will be lost.', ok: 'Leave', cancel: 'Keep editing'}); if (!ok) return; }
    WFGo('WF-29');
  };
  const img = f.pic && IMG[f.pic];
  return <AppShell active="WF-30" title={found ? (found.miss ? 'Missing question ' : 'Edit question ') + found.n : 'New question'} subtitle="Hero's question bank. Each question has three options and one correct answer." crumbs="Content / Quiz questions"
    actions={<><Btn onClick={back}>Back to questions</Btn><Btn variant="primary" icon="save" onClick={save}>Save question<Mark n={5}/></Btn></>}>
    {found && found.miss && <Note tone="warn">Missing question: number {found.n} is not in Hero's file. Filters skip it, and it is never drawn into a quiz. Fill it in only if Hero sends it. <Mark n={7}/></Note>}
    {found && !found.miss && found.f.length > 0 && <Note tone="warn">{found.f.map(x => FLAGTXT[x] || x).join(' ')} <Mark n={7}/></Note>}
    {found && found.ob && <Note>{found.ob}</Note>}
    <Panel title="Question">
      <div style={{display: 'grid', gridTemplateColumns: size === 'mobile' ? '1fr' : '1fr 1fr', gap: 14}}>
        <TextArea label="Question (English)" required rows={3} value={f.en} onChange={v => set('en', v)} mark={<Mark n={1}/>}/>
        <TextArea label="Question (Hindi)" rows={3} value={f.hi} onChange={v => set('hi', v)}/></div>
      {err.en && <div style={{fontSize: 12.5, color: 'var(--wf-bad)', marginTop: 4}}>{err.en}</div>}
      {err.hi && <div style={{fontSize: 12.5, color: 'var(--wf-bad)', marginTop: 4}}>{err.hi}</div>}
      <div style={{marginTop: 10, display: 'grid', gridTemplateColumns: size === 'mobile' ? '1fr' : '1fr 1fr', gap: 14}}>
        <Select label="Vehicle type (suggested by Deepmindz, to be confirmed by Hero)" value={f.vt} options={VT} onChange={v => set('vt', v)}/>
        <Select label="Topic (suggested by Deepmindz, not from Hero)" value={f.topic} options={TOPICS} onChange={v => set('topic', v)}/></div></Panel>
    <Panel title={<span>Picture (optional)<Mark n={6}/></span>} sub="Shown above the options in the customer quiz. Use a picture at least 400 pixels wide.">
      <div style={{display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap'}}>
        <div style={{width: 150, height: 120, border: '1px dashed var(--wf-border-strong)', borderRadius: 8, display: 'grid', placeItems: 'center', background: 'var(--wf-surface)', overflow: 'hidden'}}>
          {img ? <img src={img} alt="Question picture" style={{maxWidth: 130, maxHeight: 100}}/> : <span style={{fontSize: 12.5, color: 'var(--wf-muted)', textAlign: 'center', padding: 6}}>{f.pic ? 'Picture ' + f.pic : 'No picture'}</span>}</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start'}}>
          <Btn small icon="upload" onClick={() => { set('pic', f.pic || 'new-picture.png'); wfToast('info', 'In the real screen a file is chosen here.'); }}>{f.pic ? 'Replace picture' : 'Add picture'}</Btn>
          {f.pic && <Btn small icon="trash" onClick={() => set('pic', '')}>Remove picture</Btn>}
          {f.pic && <span style={{fontSize: 12.5, color: 'var(--wf-muted)'}}>Hero's pictures are about 100 pixels wide and may look soft on the kiosk.</span>}</div></div></Panel>
    <Panel title={<span>Answer options<Mark n={2}/></span>} sub="Choose the round button beside the one correct option.">
      <div style={{display: 'grid', gap: 12}}>
        {LET.map((l, i) => <div key={l} style={{display: 'grid', gridTemplateColumns: size === 'mobile' ? '44px 1fr' : '44px 1fr 1fr', gap: 10, alignItems: 'start'}}>
          <button type="button" role="radio" aria-checked={f.correct === i} aria-label={'Option ' + l + ' is correct'} onClick={() => set('correct', i)}
            style={{all: 'unset', cursor: 'pointer', width: 40, height: 40, marginTop: 18, borderRadius: '50%', display: 'grid', placeItems: 'center', font: '700 14px var(--wf-font-body)', boxSizing: 'border-box',
              border: '2px solid ' + (f.correct === i ? 'var(--wf-ok)' : 'var(--wf-border-strong)'), background: f.correct === i ? 'var(--wf-ok)' : 'var(--wf-surface)', color: f.correct === i ? '#fff' : 'var(--wf-muted)'}}>{f.correct === i ? <Ic name="check" size={18}/> : l}</button>
          <Input label={'Option ' + l + ' (English)'} required value={f.optsEn[i]} onChange={v => setOpt('optsEn', i, v)} error={err['o' + i]}/>
          <Input label={'Option ' + l + ' (Hindi)'} value={f.optsHi[i]} onChange={v => setOpt('optsHi', i, v)} style={size === 'mobile' ? {gridColumn: '2'} : undefined}/></div>)}</div>
      {err.dup && <div style={{fontSize: 12.5, color: 'var(--wf-bad)', marginTop: 8}}>{err.dup}</div>}
      <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap'}}>
        {f.correct >= 0 ? <Pill tone="ok">Correct answer: option {LET[f.correct]}</Pill> : <Pill tone="bad">No correct answer chosen</Pill>}<Mark n={3}/>
        {err.correct && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{err.correct}</span>}</div>
      <div style={{marginTop: 14}}><TextArea label="Reason shown after the answer (optional)" rows={2} value={f.reason} onChange={v => set('reason', v)}/>
        <div style={{fontSize: 12.5, color: 'var(--wf-muted)', marginTop: 4}}>Hero's file has no reasons. Used only if the tenant switches on "show the right answer after each question".</div></div></Panel>
    <Panel title={<span>Status<Mark n={4}/></span>}>
      <Select label="Status" value={f.status} options={['Draft', 'In review', 'Published']} onChange={v => set('status', v)}/>
      <div style={{marginTop: 8, fontSize: 13, color: 'var(--wf-muted)'}}>Only Published questions are used in the customer quiz.</div></Panel>
  </AppShell>;
}
WFScreen('WF-30', Screen);
})();
