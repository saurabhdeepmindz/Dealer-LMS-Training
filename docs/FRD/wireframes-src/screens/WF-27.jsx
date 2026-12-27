(function () {
const {useState} = React;
const STAGES0 = ['Awareness', 'Education', 'Assessment'];
const SEED = [
  {code: 'L-01', stage: 'Awareness', title: 'Safety tips', status: 'Published', hi: true},
  {code: 'L-02', stage: 'Awareness', title: 'Helmet tips', status: 'Published', hi: true},
  {code: 'L-03', stage: 'Awareness', title: 'My vehicle\'s safety', status: 'In review', hi: false},
  {code: 'L-04', stage: 'Education', title: 'Family and children\'s safety story', status: 'Published', hi: true},
  {code: 'L-05', stage: 'Education', title: 'Hazard scenarios', status: 'Draft', hi: false},
  {code: 'L-06', stage: 'Education', title: 'Reaction time and stopping distance', status: 'Draft', hi: false},
  {code: 'L-07', stage: 'Assessment', title: 'Quiz introduction', status: 'Published', hi: true},
  {code: 'L-08', stage: 'Assessment', title: 'Certificate wording', status: 'In review', hi: true}];
const TONE = {'Published': 'ok', 'In review': 'warn', 'Draft': 'neutral'};
function Screen() {
  const [ls, setLs] = useStore('lessons', SEED);
  const [, setNewStage] = useStore('newLessonStage', 'Awareness');
  const [STAGES, setStages] = useStore('stagesList', STAGES0);
  const [open, setOpen] = useState({});
  const [sd, setSd] = useState(null); const [sErr, setSErr] = useState('');
  const addStage = () => { const n = sd.name.trim(); if (!n) return setSErr('Give the stage a name.'); if (STAGES.some(x => x.toLowerCase() === n.toLowerCase())) return setSErr('A stage with this name exists.'); setStages(STAGES.concat([n])); setSd(null); wfToast('ok', 'Stage "' + n + '" added at the end. Customers see it once it has a published lesson.'); };
  const moveStage = (s, d) => { const i = STAGES.indexOf(s), j = i + d; if (j < 0 || j >= STAGES.length) return; const a = STAGES.slice(); a[i] = STAGES[j]; a[j] = s; setStages(a); };
  const delStage = async s => { if (ls.some(l => l.stage === s)) return wfToast('bad', 'Move or delete the lessons of "' + s + '" first.'); if (await wfConfirm({title: 'Remove the stage "' + s + '"?', body: 'It has no lessons. Customers will no longer see it.', ok: 'Remove', danger: true})) setStages(STAGES.filter(x => x !== s)); };
  const [filter, setFilter] = useState('All');
  const set = (code, patch) => setLs(ls.map(l => l.code === code ? {...l, ...patch} : l));
  const move = (code, d) => {
    const l = ls.find(x => x.code === code); const same = ls.filter(x => x.stage === l.stage);
    const i = same.findIndex(x => x.code === code); const j = i + d; if (j < 0 || j >= same.length) return;
    const a = ls.indexOf(same[i]), b = ls.indexOf(same[j]); const n = ls.slice(); n[a] = same[j]; n[b] = same[i]; setLs(n);
  };
  const del = l => wfConfirm({title: 'Delete lesson?', body: '"' + l.title + '" will be removed from the draft programme. Published lessons stay live until the change is published.', ok: 'Delete', danger: true}).then(ok => { if (ok) { setLs(ls.filter(x => x.code !== l.code)); wfToast('ok', 'Lesson deleted.'); } });
  const add = s => { setNewStage(s); WFGo('WF-28', {hash: 'new'}); };
  return <AppShell active="WF-27" title="Stages and lessons" subtitle="The programme the customer sees, in order (sample content)"
    actions={<><Select label="" value={filter} options={['All', 'Draft', 'In review', 'Published']} onChange={setFilter}/><Btn icon="plus" onClick={() => { setSErr(''); setSd({name: ''}); }}>Add stage<Mark n={6}/></Btn><Btn variant="primary" icon="plus" onClick={() => add(STAGES[0])}>Add lesson<Mark n={4}/></Btn></>}>
    <Note>Quiz questions are managed in the <a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo('WF-29'); }}>question bank</a>. Order here is the order the customer sees.</Note>
    {STAGES.map((s, si) => { const rows = ls.filter(l => l.stage === s); const shown = rows.filter(l => filter === 'All' || l.status === filter); const o = open[s] === undefined ? si < 2 : open[s];
      return <Panel key={s} pad={false} title={<span style={{cursor: 'pointer'}} onClick={() => setOpen({...open, [s]: !o})}><Ic name={o ? 'chevron-down' : 'chevron-right'} size={16}/> Stage {si + 1}: {s}{si === 0 && <Mark n={1}/>} <span style={{fontWeight: 400, fontSize: 13, color: 'var(--wf-muted)'}}>{rows.length} lessons</span></span>}
        right={<><Btn small icon="arrow-up" title="Move stage up" disabled={si === 0} onClick={() => moveStage(s, -1)}/><Btn small icon="arrow-down" title="Move stage down" disabled={si === STAGES.length - 1} onClick={() => moveStage(s, 1)}/><Btn small icon="plus" onClick={() => add(s)}>Add lesson</Btn><Btn small onClick={() => setOpen({...open, [s]: !o})}>{o ? 'Collapse' : 'Expand'}</Btn></>}>
        {o && (shown.length === 0 ? <div style={{padding: 16, color: 'var(--wf-muted)', fontSize: 14}}>No lessons match.</div> :
          shown.map((l, i) => <div key={l.code} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px', borderTop: i ? '1px solid var(--wf-border-soft)' : undefined, flexWrap: 'wrap'}}>
            <span className="wf-mono" style={{width: 44, color: 'var(--wf-muted)', fontSize: 12.5}}>{l.code}</span>
            <a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo('WF-28', {hash: 'edit/' + l.code}); }} style={{flex: 1, minWidth: 160, fontWeight: 600}}>{l.title}</a>
            <span style={{fontSize: 12.5, color: 'var(--wf-muted)'}}>{l.hi ? 'EN + HI' : 'EN only'}</span>
            <span>{<Pill tone={TONE[l.status]}>{l.status}</Pill>}{si === 0 && i === 0 && <Mark n={2}/>}</span>
            <span style={{display: 'inline-flex', gap: 4}}>
              <Btn small icon="arrow-up" title="Move up" disabled={rows[0].code === l.code} onClick={() => move(l.code, -1)}/>
              <Btn small icon="arrow-down" title="Move down" disabled={rows[rows.length - 1].code === l.code} onClick={() => move(l.code, 1)}/>
              <RowMenu items={[
                {label: 'Edit', icon: 'pencil', onClick: () => WFGo('WF-28', {hash: 'edit/' + l.code})},
                l.status === 'Draft' && {label: 'Send for review', icon: 'send', onClick: () => { set(l.code, {status: 'In review'}); wfToast('ok', 'Sent for review.'); }},
                l.status === 'In review' && {label: 'Approve and publish', icon: 'check', onClick: () => { set(l.code, {status: 'Published'}); wfToast('ok', 'Published.'); }},
                l.status === 'Published' && {label: 'Unpublish (back to draft)', icon: 'eye-off', onClick: () => { set(l.code, {status: 'Draft'}); wfToast('warn', 'Unpublished.'); }},
                {label: 'Delete', icon: 'trash-2', danger: true, onClick: () => del(l)}]}/>
              {si === 0 && i === 0 && <Mark n={3}/>}</span></div>))}
      </Panel>; })}
    <Drawer open={!!sd} title="Add a stage" sub="A stage groups lessons, for example Awareness or Night riding. It is added at the end; move it up or down." onClose={() => setSd(null)} footer={<><Btn onClick={() => setSd(null)}>Cancel</Btn><Btn variant="primary" onClick={addStage}>Add stage</Btn></>}>
      {sd && <div style={{display: 'grid', gap: 12}}><Input label="Stage name" required value={sd.name} onChange={v => { setSd({name: v}); setSErr(''); }} error={sErr}/><div style={{fontSize: 13, color: 'var(--wf-muted)'}}>There is no fixed number of stages. With more than four, the customer's home screen folds finished stages and shows the next ones as short rows.</div></div>}</Drawer>
    <Ask id="CQ-33"><div style={{fontSize: 13, color: 'var(--wf-muted)'}}>Status flow is our proposal. <Mark n={5} open/></div></Ask>
  </AppShell>;
}
WFScreen('WF-27', Screen);
})();
