(function () {
const {useState} = React;
const DEALERS = ['Sharma Motors, Jaipur', 'Gupta Auto, Lucknow', 'Singh Wheels, Ludhiana', 'Patel Motors, Surat', 'Rao Two-Wheelers, Pune', 'Das Automobiles, Kolkata'];
const U0 = [
  {id: 'u1', q: 'What is a safe following distance on a wet road?', count: 14, date: '24 Dec 2026', dealer: DEALERS[0], status: 'open'},
  {id: 'u2', q: 'Is it fine to carry a child in front of me on the scooter?', count: 9, date: '23 Dec 2026', dealer: DEALERS[1], status: 'open'},
  {id: 'u3', q: 'How do I brake safely on a gravel road?', count: 6, date: '22 Dec 2026', dealer: DEALERS[2], status: 'open'},
  {id: 'u4', q: 'What does the amber ABS light mean?', count: 5, date: '21 Dec 2026', dealer: DEALERS[3], status: 'open'},
  {id: 'u5', q: 'Which cricket team will win today?', count: 3, date: '21 Dec 2026', dealer: DEALERS[4], status: 'open'},
  {id: 'u6', q: 'Can I ride after taking cold medicine?', count: 2, date: '20 Dec 2026', dealer: DEALERS[5], status: 'open'}];
const L0 = [
  {id: 'l1', q: 'How should I ride through water on the road?', a: 'Slow down, keep a steady throttle, avoid sudden braking and test the brakes gently after you come out of the water.', date: '25 Dec 2026', dealer: DEALERS[3], flag: false, status: 'open'},
  {id: 'l2', q: 'Is it safe to ride with one hand to use the phone?', a: 'It is not safe. Stop at a safe place before you use the phone.', date: '25 Dec 2026', dealer: DEALERS[0], flag: false, status: 'open'},
  {id: 'l3', q: 'How tight should the helmet strap be?', a: 'You should be able to fit two fingers under the strap. The helmet should not move when you shake your head.', date: '24 Dec 2026', dealer: DEALERS[1], flag: false, status: 'open'},
  {id: 'l4', q: 'What tyre pressure should my bike have?', a: 'Keep the pressure printed on the sticker near the chain cover; check it when the tyres are cold.', date: '23 Dec 2026', dealer: DEALERS[2], flag: false, status: 'open'}];
const Lnk = ({to, children}) => <a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo(to); }}>{children}</a>;
function Screen() {
  const [tab, setTab] = useState('un');
  const [un, setUn] = useStore('unanswered', U0);
  const [lm, setLm] = useStore('lmAnswers', L0);
  const [dealer, setDealer] = useState('All dealers');
  const [drawer, setDrawer] = useState(null);
  const [ans, setAns] = useState(''); const [ansHi, setAnsHi] = useState(''); const [err, setErr] = useState('');
  const openAdd = (row, src) => { setDrawer({row, src}); setAns(src === 'lm' ? row.a : ''); setAnsHi(''); setErr(''); };
  const setStatus = (src, id, patch) => (src === 'un' ? setUn : setLm)(list => list.map(r => r.id === id ? {...r, ...patch} : r));
  const save = () => {
    if (ans.trim().length < 10) { setErr('Write the answer, at least 10 characters.'); return; }
    setStatus(drawer.src, drawer.row.id, {status: 'added'});
    wfToast('ok', 'Saved as an approved-answer draft. It goes live after review.');
    setDrawer(null);
  };
  const irrelevant = (src, r) => { setStatus(src, r.id, {status: 'irrelevant'}); wfToast('info', 'Marked as not relevant. It will not be counted again.'); };
  const flagIt = r => { setStatus('lm', r.id, {flag: !r.flag}); wfToast(r.flag ? 'info' : 'warn', r.flag ? 'Flag removed.' : 'Flagged and sent to the safety team.'); };
  const inDealer = r => dealer === 'All dealers' || r.dealer === dealer;
  const pill = s => s === 'added' ? <Pill tone="ok">Draft answer added</Pill> : s === 'irrelevant' ? <Pill>Not relevant</Pill> : <Pill tone="warn">To review</Pill>;
  const unRows = un.filter(inDealer).map(r => ({key: r.id, sort: {q: r.q, count: r.count, date: r.id, dealer: r.dealer}, q: r.q, count: r.count, date: r.date, dealer: r.dealer, status: pill(r.status),
    act: r.status === 'open' ? <span style={{display: 'flex', gap: 6, flexWrap: 'wrap'}}><Btn small variant="primary" onClick={() => openAdd(r, 'un')}>Add as approved answer</Btn><Btn small onClick={() => irrelevant('un', r)}>Not relevant</Btn></span> : '-'}));
  const lmRows = lm.filter(inDealer).map(r => ({key: r.id, flag: r.flag, sort: {q: r.q, date: r.id, dealer: r.dealer}, q: r.q, a: r.a, date: r.date, dealer: r.dealer,
    status: r.flag ? <Pill tone="bad">Flagged for safety team</Pill> : pill(r.status),
    act: <span style={{display: 'flex', gap: 6, flexWrap: 'wrap'}}>
      {r.status === 'open' && <Btn small variant="primary" onClick={() => openAdd(r, 'lm')}>Add as approved answer</Btn>}
      {r.status === 'open' && <Btn small onClick={() => irrelevant('lm', r)}>Not relevant</Btn>}
      <Btn small onClick={() => flagIt(r)}>{r.flag ? 'Remove flag' : 'Flag for safety team'}</Btn></span>}));
  const nUn = un.filter(r => r.status === 'open').length, nLm = lm.filter(r => r.status === 'open').length;
  return <AppShell active="WF-32" title="Unanswered and language-model answers" subtitle="Questions the assistant could not answer, and answers the language model gave (sample content)">
    <Tabs value={tab} onChange={setTab} tabs={[{id: 'un', label: 'Unanswered', count: nUn, mark: <Mark n={1}/>}, {id: 'lm', label: 'Language-model answers', count: nLm, mark: <Mark n={2}/>}]}/>
    <FilterBar filters={[{label: 'Dealer', value: dealer, options: ['All dealers'].concat(DEALERS), onChange: setDealer}]}/>
    {tab === 'un' ? <div>
      <Note>The assistant could not find these in the approved answers. Add the ones customers keep asking.</Note>
      <DataTable cardTitle="q" cardSub="date" columns={[{key: 'q', label: 'Question', sortable: true}, {key: 'count', label: 'Times asked', sortable: true, align: 'right'}, {key: 'date', label: 'Last asked', sortable: true},
        {key: 'dealer', label: 'Dealer', sortable: true, hide: 'tablet'}, {key: 'status', label: 'Status'}, {key: 'act', label: <span>Action<Mark n={3}/></span>}]} rows={unRows} empty="Nothing waiting. Every question was answered."/></div>
    : <div>
      <Note tone="warn">Customers see these answers with the label "Agent response". The model answers only road-safety and vehicle questions, grounded in approved content. Turn the fallback on or off in <Lnk to="WF-31">Assistant settings</Lnk>.</Note>
      <DataTable cardTitle="q" cardSub="date" rowTone={r => r.flag ? 'bad' : null} columns={[{key: 'q', label: 'Question', sortable: true}, {key: 'a', label: 'Answer given', hide: 'tablet'}, {key: 'date', label: 'Date', sortable: true},
        {key: 'dealer', label: 'Dealer', sortable: true, hide: 'tablet'}, {key: "status", label: <span>Status<Mark n={5} open/></span>}, {key: 'act', label: <span>Action<Mark n={4}/></span>}]} rows={lmRows} empty="No language-model answers in this period."/></div>}
    <Ask id="CQ-50"><div style={{font: '500 13px Inter', color: 'var(--wf-muted)', marginTop: 10}}>Who approves an answer added from this list is not yet agreed. <Mark n={6} open/></div></Ask>
    <Drawer open={!!drawer} title="Add as approved answer" sub={drawer ? drawer.row.q : ''} onClose={() => setDrawer(null)}
      footer={<><Btn onClick={() => setDrawer(null)}>Cancel</Btn><Btn variant="primary" onClick={save}>Save draft answer</Btn></>}>
      <div style={{display: 'grid', gap: 14}}>
        <Note>The answer is saved as a draft. A named reviewer approves it before customers can see it.</Note>
        <TextArea label="Answer in English" required rows={5} value={ans} onChange={v => { setAns(v); setErr(''); }}/>
        {err && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{err}</span>}
        <TextArea label="Answer in Hindi (optional now, needed before it goes live)" rows={4} value={ansHi} onChange={setAnsHi}/>
        <KV cols={2} pairs={[['Asked', drawer ? drawer.row.date : ''], ['Dealer', drawer ? drawer.row.dealer : '']]}/></div></Drawer>
  </AppShell>;
}
WFScreen('WF-32', Screen);
})();
