(function () {
const {useState, useEffect} = React;
const LINES = [   // Sample content: the spoken guide for the current tip
  'Before you ride, walk round your bike once.',
  'Look at both tyres. They should be firm and not worn.',
  'Press both brakes. They should feel firm, not soft.',
  'Check lights, indicators and the horn.',
  'Set your mirrors and put the side-stand up. It takes less than a minute.'];
function Screen() {
  const [chat] = useStore('chat', [
    {role: 'user', text: 'What is the right tyre pressure for my bike?'},
    {role: 'bot', kind: 'approved', text: 'Use the pressure on the sticker or in your owner\'s manual, and check it when the tyres are cold.'}]);
  const [snd, setSnd] = useState(true);
  const [play, setPlay] = useState(false);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setCur(c => { if (c >= LINES.length - 1) { setPlay(false); return 0; } return c + 1; }), 2200);
    return () => clearInterval(t);
  }, [play]);
  const ctl = (on, icon, label, fn) => <button type="button" onClick={fn} aria-label={label} aria-pressed={on} style={{all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 48, minWidth: 48, padding: '0 14px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 12, border: '1.5px solid ' + (on ? 'var(--c-red)' : 'var(--c-ctl)'), background: on ? 'var(--c-tint)' : '#fff', font: '600 14px Inter'}}><Ic name={icon} size={20}/>{label}</button>;
  const pairs = chat.slice(-4);
  return <CShell narrow back onBack={() => WFGo('WF-06')} title={<span>Guide and transcript<Mark n={1}/></span>}
    assistant={null}
    action={<><CBtn onClick={() => WFGo('WF-10')}>Ask a question<Mark n={5}/></CBtn><CBtn variant="secondary" onClick={() => WFGo('WF-06')}>Close<Mark n={6}/></CBtn></>}>
    <div style={{display: 'flex', gap: 14, alignItems: 'center', border: '1px solid #F4C3C1', background: 'var(--c-tint)', borderRadius: 16, padding: 16}}>
      <Avatar size={72}/><div><div style={{font: '700 18px Inter'}}>{CT.assistant}</div><div style={{font: '500 13px Inter', color: 'var(--c-sec)'}}>{CT.label}</div><div style={{font: '400 13px Inter', color: 'var(--c-sec)', marginTop: 4}}>Guide for: Safety tips</div></div></div>
    <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>{ctl(play, play ? 'pause' : 'play', play ? 'Pause' : 'Read aloud', () => setPlay(!play))}{ctl(snd, snd ? 'volume-2' : 'volume-x', snd ? 'Sound on' : 'Sound off', () => setSnd(!snd))}<Mark n={2}/></div>
    <div><div style={{font: '700 16px Inter', marginBottom: 8}}>Transcript<Mark n={3}/></div>
      <Ask id="CQ-14"><div style={{display: 'flex', flexDirection: 'column', gap: 6, border: '1px solid var(--c-line)', borderRadius: 14, padding: 12}}>
        {LINES.map((l, k) => <div key={k} onClick={() => setCur(k)} style={{cursor: 'pointer', padding: '10px 12px', borderRadius: 10, font: `${k === cur ? 700 : 400} 16px/1.5 Inter`, background: k === cur ? 'var(--c-tint)' : 'transparent', borderLeft: `4px solid ${k === cur ? '#E31B22' : 'transparent'}`}}>{l}</div>)}
        <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Subtitles are always on. Sample content.</div></div></Ask></div>
    <div><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><div style={{font: '700 16px Inter'}}>Your questions today<Mark n={4}/></div><span style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Cleared when your session ends</span></div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8}}>
        {pairs.length === 0 && <div style={{font: '400 14px Inter', color: 'var(--c-sec)'}}>No questions yet. Tap "Ask a question".</div>}
        {pairs.map((m, k) => <div key={k} style={{alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%', padding: '10px 14px', borderRadius: 14, background: m.role === 'user' ? '#fff' : 'var(--c-surface)', border: m.role === 'user' ? '1px solid var(--c-ctl)' : 'none', font: '400 14.5px/1.5 Inter'}}>{m.text}</div>)}</div></div>
  </CShell>;
}
WFScreen('WF-09', Screen);
})();
