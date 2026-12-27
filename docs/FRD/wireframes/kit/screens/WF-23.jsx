(function () {
const {useState} = React;
const CARDS = [
  {k: 'offline', icon: 'wifi-off', tone: '#B3261E', title: 'You are offline', text: 'We cannot reach the internet. Your answers are kept and will be sent when you are back online.', btn: 'Try again', ok: 'Still offline (sample).'},
  {k: 'server', icon: 'server-crash', tone: '#B3261E', title: 'Something went wrong on our side', text: 'This is not your fault. Please try again in a moment.', btn: 'Try again', ok: 'Loaded (sample).'},
  {k: 'empty', icon: 'inbox', tone: '#5F6368', title: 'Nothing here yet', text: 'Finish the Awareness stage and your first results will show here.', btn: 'Go to the lessons', go: 'WF-05'},
  {k: 'slow', icon: 'hourglass', tone: '#B26A00', title: 'This is taking longer than usual', text: 'Your connection looks slow. We are still trying.', btn: 'Keep waiting', ok: 'Still waiting (sample).', bar: true},
  {k: 'otp', icon: 'message-square-x', tone: '#B3261E', title: 'We could not send the code', text: 'Check your mobile number and try again. You can also ask the dealer for help.', btn: 'Check my number', go: 'WF-02'},
  {k: 'perm', icon: 'mic-off', tone: '#B26A00', title: 'Microphone or camera is blocked', text: 'To speak to the assistant, allow the microphone in your phone settings. You can type your question instead.', btn: 'Type instead', go: 'WF-10'}];
function Screen() {
  const [busy, setBusy] = useState('');
  const act = c => { if (c.go) return WFGo(c.go); setBusy(c.k); setTimeout(() => { setBusy(''); wfToast('info', c.ok); }, 900); };
  return <CShell back onBack={() => WFGo('WF-05')} onMenu={() => WFGo('WF-20')} title={<span>Messages the customer can see<Mark n={1}/></span>}>
    <Ask id="CQ-04" style={{marginBottom: 4}}><div style={{font: '400 15px/1.5 Inter', color: 'var(--c-sec)'}}>Sample content. One card for each situation. Wording is ours until Hero sends theirs.<Mark n={2} open/></div></Ask>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14}}>
      {CARDS.map((c, i) => <div key={c.k} style={{border: '1.5px solid var(--c-line)', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 10, background: '#fff'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}><Ic name={c.icon} size={26} color={c.tone}/><div style={{font: '700 17px/1.3 Inter'}}>{c.title}{i === 0 && <Mark n={3}/>}{i === 3 && <Mark n={4}/>}{i === 4 && <Mark n={5}/>}{i === 5 && <Mark n={6}/>}</div></div>
        <div style={{font: '400 15px/1.5 Inter', color: 'var(--c-sec)', flex: 1}}>{c.text}</div>
        {c.bar && <div style={{height: 8, borderRadius: 4, background: 'var(--c-line)', overflow: 'hidden'}}><div style={{width: '35%', height: '100%', background: 'var(--c-red)'}}/></div>}
        <CBtn variant="secondary" disabled={busy === c.k} onClick={() => act(c)}>{busy === c.k ? 'Please wait...' : c.btn}</CBtn></div>)}
    </div>
  </CShell>;
}
WFScreen('WF-23', Screen);
})();
