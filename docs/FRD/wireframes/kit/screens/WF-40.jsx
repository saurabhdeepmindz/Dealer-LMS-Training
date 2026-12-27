(function () {
const {useState} = React;
const ST = window.QBANK_STATS || {total: 0, pics: 0, missing: []};
function Screen() {
  const {size} = useWF();
  const [file, setFile] = useState('');
  const [busy, setBusy] = useState(false);
  const choose = () => { setBusy(true); setTimeout(() => { setFile("New Question Bank Morth (Hero's file)"); setBusy(false); }, 500); };
  const doImport = async () => {
    const ok = await wfConfirm({title: 'Load ' + ST.total + ' questions as drafts?', body: 'Nothing reaches customers until each question is reviewed and Published. Question numbers from the file are kept.', ok: 'Load as drafts'});
    if (!ok) return;
    wfToast('ok', ST.total + ' questions loaded as drafts.');
    WFGo('WF-29');
  };
  const warn = [
    ['warn', ST.missing.length + ' question numbers are missing: ' + ST.missing.join(', ') + '.', 'Not an error. They are kept as "Missing question" rows that the filters skip and the quiz never draws.'],
    ['warn', 'Question 343 refers to a picture, but the file has none.', 'It is loaded as a draft marked "Picture missing".'],
    ['warn', 'All ' + ST.pics + ' pictures are narrower than 150 pixels.', 'They may look soft on a kiosk; larger originals have been requested from Hero.'],
    ['info', 'The file has no Hindi text, no topic and no reason for the answers.', 'Loaded as English only. Deepmindz suggests a vehicle type and a topic for each question; Hero can change them.']];
  return <AppShell active="WF-40" title="Import a question bank" subtitle="Load questions from a spreadsheet. The file is checked first and nothing is saved until you confirm." crumbs="Content / Quiz questions"
    actions={<Btn onClick={() => WFGo('WF-29')}>Back to questions</Btn>}>
    <Panel title={<span>1. Choose the file<Mark n={1}/></span>} sub="One row per question: number, question, three options, the number of the correct option (1, 2 or 3) and, if there is one, the name of the picture file.">
      <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center'}}>
        <Btn variant={file ? 'secondary' : 'primary'} icon="upload" onClick={choose} disabled={busy}>{busy ? 'Checking...' : file ? 'Choose another file' : 'Choose a file'}</Btn>
        <Btn icon="download" onClick={() => wfToast('info', 'In the real screen the template downloads here.')}>Download the template<Mark n={2}/></Btn>
        {file && <Pill tone="ok">{file}</Pill>}</div>
      {!file && <div style={{marginTop: 10, fontSize: 13, color: 'var(--wf-muted)'}}>Choose a file to see the check. In this mock-up, any choice loads Hero's file.</div>}</Panel>
    {file && <Panel title={<span>2. What the check found<Mark n={3}/></span>}>
      <Stats items={[{label: 'Questions found', value: String(ST.total)}, {label: 'With a picture', value: String(ST.pics)}, {label: 'Errors', value: '0', tone: 'ok'}, {label: 'Warnings', value: String(warn.length - 1), tone: 'warn'}]}/>
      <div style={{display: 'grid', gap: 8, marginTop: 12}}>
        <div style={{display: 'flex', gap: 8, alignItems: 'center'}}><Pill tone="ok">Passed</Pill><span style={{fontSize: 14}}>Every answer is 1, 2 or 3, no option is empty, no number is used twice.</span></div>
        {warn.map((w, i) => <div key={i} style={{display: 'flex', gap: 8, alignItems: 'flex-start'}}><Pill tone={w[0] === 'warn' ? 'warn' : 'neutral'}>{w[0] === 'warn' ? 'Warning' : 'Note'}</Pill>
          <span style={{fontSize: 14}}>{w[1]} <span style={{color: 'var(--wf-muted)'}}>{w[2]}</span></span></div>)}</div></Panel>}
    {file && <Panel title={<span>3. Load<Mark n={4}/></span>}>
      <Note>Loaded questions start as Draft. Hero's safety team checks each answer before it is Published.</Note>
      <div style={{marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap'}}><Btn variant="primary" icon="check" onClick={doImport}>Load {ST.total} questions as drafts</Btn><Btn onClick={() => setFile('')}>Cancel</Btn></div></Panel>}
  </AppShell>;
}
WFScreen('WF-40', Screen);
})();
