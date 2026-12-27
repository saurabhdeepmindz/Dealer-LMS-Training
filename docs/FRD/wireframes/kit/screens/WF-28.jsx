(function () {
const {useState} = React;
const DEF = [
  {code: 'L-01', title: 'Wear a helmet, every ride', stage: 'Awareness', status: 'Published'},
  {code: 'L-02', title: 'Keep a safe gap in city traffic', stage: 'Awareness', status: 'Published'},
  {code: 'L-03', title: 'Check your tyre pressure', stage: 'Education', status: 'In review'},
  {code: 'L-04', title: 'Know your brakes', stage: 'Education', status: 'Draft'}];
const SAMPLE_TEXT = {
  en: 'Sample content. Fasten the chin strap on every ride, even a short one to the market. A loose helmet can come off in a fall.',
  hi: 'नमूना सामग्री। हर सवारी पर हेलमेट का पट्टा बाँधें, बाज़ार तक की छोटी दूरी पर भी। ढीला हेलमेट गिरने पर निकल सकता है।'};
const lid = r => r.code || r.id || r.key;
function Screen() {
  const {size} = useWF();
  const [route] = useRoute();
  const r = parseRoute(route);
  const isNew = r.view === 'new';
  const [lessons] = useStore('lessons', DEF);
  const [edits] = useStore('lessonEdits', {});
  const found = isNew ? null : (Array.isArray(lessons) ? lessons : DEF).find(x => lid(x) === r.code) || null;
  const code = isNew ? '' : (found ? lid(found) : (r.code || 'L-01'));
  const saved = edits[code] || {};
  const [f, setF] = useState(() => ({
    titleEn: saved.titleEn || (found && found.title) || (isNew ? '' : 'Wear a helmet, every ride'),
    titleHi: saved.titleHi != null ? saved.titleHi : (isNew ? '' : 'हर सवारी पर हेलमेट पहनें'),
    textEn: saved.textEn != null ? saved.textEn : (isNew ? '' : SAMPLE_TEXT.en),
    textHi: saved.textHi != null ? saved.textHi : (isNew ? '' : SAMPLE_TEXT.hi),
    image: saved.image || '',
    stage: saved.stage || (found && found.stage) || 'Awareness',
    status: saved.status || (found && found.status) || 'Draft'}));
  const [err, setErr] = useState({});
  const [tab, setTab] = useState('English');
  const [dirty, setDirty] = useState(false);
  const set = (k, v) => { setF(Object.assign({}, f, {[k]: v})); setDirty(true); };
  const validate = () => {
    const e = {};
    if (!f.titleEn.trim()) e.titleEn = 'Enter the English title.';
    else if (f.titleEn.length > 60) e.titleEn = 'Keep the title to 60 characters or fewer.';
    if (f.textEn.trim().length < 20) e.textEn = 'The English text needs at least 20 characters.';
    if (f.status === 'Published' && (!f.titleHi.trim() || !f.textHi.trim())) e.textHi = 'Add the Hindi title and text before publishing.';
    return e;
  };
  const save = () => {
    const e = validate(); setErr(e);
    if (Object.keys(e).length) { wfToast('bad', 'Please fix the highlighted fields.'); return; }
    const c = code || 'L-' + String(10 + Math.floor(Math.random() * 80));
    const rec = {code: c, key: c, id: c, title: f.titleEn, stage: f.stage, status: f.status};
    const cur = window.wfStoreGet('lessons', null);
    if (Array.isArray(cur)) {
      const has = cur.some(x => lid(x) === c);
      window.wfStoreSet('lessons', has ? cur.map(x => lid(x) === c ? Object.assign({}, x, {title: f.titleEn, stage: f.stage, status: f.status}) : x) : cur.concat([rec]));
    }
    window.wfStoreSet('lessonEdits', Object.assign({}, edits, {[c]: f}));
    flash(c);
    wfToast('ok', 'Lesson saved as ' + f.status.toLowerCase() + '.');
    WFGo('WF-27');
  };
  const back = async () => {
    if (dirty) { const ok = await wfConfirm({title: 'Leave without saving?', body: 'Your changes to this lesson will be lost.', ok: 'Leave', cancel: 'Keep editing'}); if (!ok) return; }
    WFGo('WF-27');
  };
  const pickImage = () => { set('image', 'helmet-strap-sample.jpg'); wfToast('info', 'Sample picture attached. Real upload is not part of this mock-up.'); };
  const english = <div style={{display: 'grid', gap: 12}}>
    <Input label="Title (English)" required value={f.titleEn} onChange={v => set('titleEn', v)} error={err.titleEn} hint={f.titleEn.length + ' / 60'} mark={<Mark n={1}/>}/>
    <TextArea label="Lesson text (English)" required rows={6} value={f.textEn} onChange={v => set('textEn', v)} mark={<Mark n={2}/>}/>
    {err.textEn && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{err.textEn}</span>}</div>;
  const hindi = <div style={{display: 'grid', gap: 12}}>
    <Input label="Title (Hindi)" value={f.titleHi} onChange={v => set('titleHi', v)} hint="Shown when the customer chooses हिंदी"/>
    <TextArea label="Lesson text (Hindi)" rows={6} value={f.textHi} onChange={v => set('textHi', v)}/>
    {err.textHi && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{err.textHi}</span>}</div>;
  return <AppShell active="WF-28" title={isNew ? 'New lesson' : 'Edit lesson'} subtitle={code ? 'Lesson ' + code : 'Sample content'} crumbs="Content / Lessons"
    actions={<><Btn onClick={back}>Back to lessons</Btn><Btn variant="primary" icon="save" onClick={save}>Save lesson<Mark n={5}/></Btn></>}>
    <Ask id="CQ-40"><Note>Text in both languages is written here. The Hindi text can be added later, but a lesson cannot be published without it. <Mark n={2} open/></Note></Ask>
    <Panel title="Lesson text">
      {size === 'mobile' ? <><Tabs tabs={['English', 'Hindi']} value={tab} onChange={setTab}/>{tab === 'English' ? english : hindi}</> :
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>{english}{hindi}</div>}</Panel>
    <Panel title={<span>Picture<Mark n={3}/></span>}>
      <div style={{display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap'}}>
        <div style={{width: 120, height: 80, border: '2px dashed var(--wf-border-strong)', display: 'grid', placeItems: 'center', background: 'var(--wf-sunken)', color: 'var(--wf-muted)', fontSize: 12.5, textAlign: 'center'}}>
          {f.image ? <span><Ic name="image" size={22}/><br/>{f.image}</span> : 'No picture'}</div>
        <div style={{display: 'grid', gap: 6}}><Btn icon="upload" onClick={pickImage}>{f.image ? 'Replace picture' : 'Choose picture'}</Btn>
          {f.image && <Btn variant="ghost" small onClick={() => set('image', '')}>Remove</Btn>}
          <span style={{fontSize: 12.5, color: 'var(--wf-muted)'}}>JPG or PNG, up to 2 MB (sample rule).</span></div></div></Panel>
    <Panel title={<span>Stage and status<Mark n={4}/></span>}>
      <div style={{display: 'flex', gap: 14, flexWrap: 'wrap'}}>
        <Select label="Stage" value={f.stage} options={wfStoreGet('stagesList', ['Awareness', 'Education', 'Assessment'])} onChange={v => set('stage', v)}/>
        <Select label="Status" value={f.status} options={['Draft', 'In review', 'Published']} onChange={v => set('status', v)}/></div>
      <div style={{marginTop: 10, fontSize: 13, color: 'var(--wf-muted)'}}>Customers see only lessons that are Published. Customers can skip any lesson.</div></Panel>
  </AppShell>;
}
WFScreen('WF-28', Screen);
})();
