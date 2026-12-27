(function () {
const {useState} = React;
const ALL = window.QBANK_ALL || [];            // Hero's bank, 431 questions (QBank.jsx)
const ST = window.QBANK_STATS || {total: 0, pics: 0, check: 0};
const TONE = {Published: 'ok', 'In review': 'warn', Draft: 'neutral', Archived: 'neutral', 'Missing question': 'neutral'};
const FLAGTXT = {'picture missing in the file': 'Picture missing', 'missing question': 'Missing question'};
const FLAGTONE = {'picture missing in the file': 'bad', 'missing question': 'neutral'};
const VT = ST.types || [];
const ALLCHIPS = VT.concat(['Missing question']);
const TOPICS = ['All topics'].concat(Object.keys(ST.topics || {}));
function Screen() {
  const [ed, setEd] = useStore('qbankEdits', {});          // changes made in the editor: {number: {status, ...}}
  const [fl] = useState(() => takeFlash());
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [topic, setTopic] = useState('All topics');
  const [pic, setPic] = useState('All questions');
  const [on, setOn] = useState(ALLCHIPS);                   // question types shown; several can be on at once
  const [prog] = useStore('programme', {});
  const inQuiz = (prog && prog.qtypes) || ['Generic', 'Two-wheeler'];
  const toggle = t => setOn(on.includes(t) ? on.filter(x => x !== t) : on.concat([t]));
  const eds = ed || {};
  const get = x => Object.assign({status: x.miss ? 'Missing question' : 'Draft'}, x, eds[x.n] || {});
  const list = ALL.map(get).filter(x => status === 'All statuses' || x.status === status).filter(x => topic === 'All topics' || x.tp === topic)
    .filter(x => on.includes(x.miss ? 'Missing question' : x.vt))
    .filter(x => pic === 'All questions' || (pic === 'With a picture' ? !!x.p : !x.p))
    .filter(x => !q || (x.q + ' ' + x.n).toLowerCase().includes(q.toLowerCase()));
  const edit = n => WFGo('WF-30', {hash: 'edit/' + n});
  const archive = async x => {
    const ok = await wfConfirm({title: 'Archive question ' + x.n + '?', body: 'It will no longer be drawn into new quizzes. Customers who already answered it keep their results.', ok: 'Archive', danger: true});
    if (!ok) return;
    setEd(Object.assign({}, eds, {[x.n]: Object.assign({}, eds[x.n] || {}, {status: 'Archived'})}));
    wfToast('ok', 'Question ' + x.n + ' archived.');
  };
  const rows = list.map(x => ({key: String(x.n), sort: {n: x.n, q: x.q, tp: x.tp, status: x.status}, n: <span className="wf-mono">{x.n}</span>,
    q: x.miss ? <em style={{color: 'var(--wf-muted)'}}>Missing question: this number is not in Hero's file</em> : <span>{x.q}{x.p && <span style={{marginLeft: 8, whiteSpace: 'nowrap'}}><Pill tone="neutral" dot={false}>Picture</Pill></span>}</span>, tp: x.tp, vt: x.miss ? '-' : x.vt,
    iq: x.miss ? '-' : inQuiz.includes(x.vt) ? <Pill tone="ok" dot={false}>Yes</Pill> : <Pill tone="neutral" dot={false}>No</Pill>,
    chk: x.f.length ? <span style={{display: 'inline-flex', gap: 4, flexWrap: 'wrap'}}>{x.f.map(f => <Pill key={f} tone={FLAGTONE[f] || 'warn'} dot={false}>{FLAGTXT[f] || f}</Pill>)}</span> : <span style={{color: 'var(--wf-muted)'}}>-</span>,
    status: <Pill tone={TONE[x.status] || 'neutral'}>{x.status}</Pill>,
    act: <RowMenu items={[{label: 'Edit', icon: 'pencil', onClick: () => edit(x.n)}, x.status !== 'Archived' && {label: 'Archive', icon: 'archive', danger: true, onClick: () => archive(x)}]}/>}));
  const nf = (status !== 'All statuses' ? 1 : 0) + (topic !== 'All topics' ? 1 : 0) + (pic !== 'All questions' ? 1 : 0) + (on.length !== ALLCHIPS.length ? 1 : 0);
  const cnt = k => Object.values(eds).filter(e => e.status === k).length;
  return <AppShell active="WF-29" title="Quiz question bank" subtitle="Hero's bank of 431 questions, loaded as drafts. The quiz draws only from the types switched on in Programme settings."
    actions={<><Btn icon="upload" onClick={() => WFGo('WF-40')}>Import question bank<Mark n={5}/></Btn><Btn variant="primary" icon="plus" onClick={() => WFGo('WF-30', {hash: 'new'})}>Add question<Mark n={4}/></Btn></>}>
    <Stats items={[{label: 'Questions', value: String(ST.total)}, {label: 'With a picture', value: String(ST.pics)},
      {label: 'Missing numbers', value: String(ST.missing.length), tone: 'warn'}, {label: 'Missing Hindi', value: String(ST.total), tone: 'bad'}]}/><Mark n={1}/>
    <Panel title="Questions" pad={false}>
      <div style={{padding: '14px 16px 0'}}><FilterBar search="Search questions or a number" query={q} onSearch={setQ} count={nf}
        filters={[{label: 'Status', value: status, options: ['All statuses', 'Draft', 'In review', 'Published', 'Archived', 'Missing question'], onChange: setStatus, mark: <Mark n={3}/>},
          {label: 'Topic', value: topic, options: TOPICS, onChange: setTopic}, {label: 'Picture', value: pic, options: ['All questions', 'With a picture', 'Text only'], onChange: setPic}]}/>
        <div style={{display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '4px 0 12px'}} role="group" aria-label="Question types"><Mark n={6}/><span style={{font: '600 13px var(--wf-font-body)', color: 'var(--wf-muted)'}}>Show types:</span>
          {ALLCHIPS.map(t => { const c = t === 'Missing question' ? ST.missing.length : (ST.vtypes || {})[t]; const sel = on.includes(t);
            return <button key={t} type="button" aria-pressed={sel} onClick={() => toggle(t)} style={{all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 32, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0 12px', borderRadius: 16, font: '600 13px var(--wf-font-body)', border: '1.5px solid ' + (sel ? '#101112' : 'var(--wf-border-strong)'), background: sel ? '#101112' : '#fff', color: sel ? '#fff' : 'var(--wf-text)'}}>{sel && <Ic name="check" size={14}/>}{t} ({c})</button>; })}</div></div>
      <DataTable cardTitle="q" cardSub="n" flash={fl} onRow={r => edit(r.key)} empty="No questions match. Clear the search or the filters."
        columns={[{key: 'n', label: 'No.', sortable: true, w: 64}, {key: 'q', label: 'Question', sortable: true, wide: true}, {key: 'tp', label: 'Topic (suggested)', sortable: true, hide: 'mobile'},
          {key: 'vt', label: 'Type (suggested)', sortable: true, hide: 'mobile'}, {key: 'iq', label: 'In quiz', hide: 'mobile'}, {key: 'chk', label: 'Gap', hide: 'mobile'}, {key: 'status', label: 'Status', sortable: true}, {key: 'act', label: '', align: 'right', w: 50}]}
        rows={rows} pageSize={10}/></Panel>
    <Note>Customers see a question only after it has been reviewed and Published. Every question loaded from Hero's file stays a Draft until it has been reviewed. <Mark n={2}/></Note>
  </AppShell>;
}
WFScreen('WF-29', Screen);
})();
