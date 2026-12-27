(function () {
const {useState} = React;
const TIPS = [   // Sample content
  {h: 'Walk round it before you ride', t: 'Tyres firm and not worn, both brakes firm, lights, indicators and horn working, mirrors set, side-stand up. It takes less than a minute.', pic: 'Rider crouching to check the front tyre'},
  {h: 'Check your tyres', t: 'Look for cracks, nails and low air. Check the pressure when the tyres are cold, using the sticker or the owner\'s manual.', pic: 'Close view of a tyre tread'},
  {h: 'Test both brakes', t: 'Squeeze the front lever and press the rear pedal before you move off. Both should feel firm, not soft.', pic: 'Hand on the front brake lever'},
  {h: 'Lights and horn', t: 'Switch on the headlamp, brake lamp and indicators. Give the horn a short press. You must see and be seen.', pic: 'Headlamp and indicators lit at dusk'},
  {h: 'Mirrors and chain', t: 'Set both mirrors so you can see the road behind without leaning. A dry or loose chain needs the dealer\'s attention.', pic: 'Rear-view mirror on a handlebar'}];
const BASE = {i: 0, seen: [], skip: []};
function Screen() {
  const [p, setP] = useStore('progress', {aw: BASE, ed: BASE, awDone: false, edDone: false});
  const a = p.aw || BASE;
  const [i, setI] = useState(Math.min(a.i || 0, TIPS.length - 1));
  const [offer, setOffer] = useState(false);
  const [snd, setSnd] = useState(true);
  const last = i === TIPS.length - 1;
  const save = patch => setP(prev => ({...prev, aw: {...BASE, ...(prev.aw || {}), ...patch}}));
  const unseen = (seen, skip) => skip.filter(x => !seen.includes(x));
  const move = (j, seen, skip) => { setI(j); save({i: j, seen, skip}); };
  const finish = (seen, skip) => {
    save({i, seen, skip});
    if (unseen(seen, skip).length) { setOffer(true); return; }
    setP(prev => ({...prev, awDone: true})); WFGo('WF-08');
  };
  const onNext = () => {
    const seen = a.seen.includes(i) ? a.seen : [...a.seen, i]; const skip = a.skip.filter(x => x !== i);
    last ? finish(seen, skip) : move(i + 1, seen, skip);
  };
  const onSkip = () => {
    const skip = a.skip.includes(i) || a.seen.includes(i) ? a.skip : [...a.skip, i];
    last ? finish(a.seen, skip) : move(i + 1, a.seen, skip);
  };
  const back = () => i > 0 ? (setOffer(false), move(i - 1, a.seen, a.skip)) : WFGo('WF-05');
  const left = unseen(a.seen, a.skip);
  const tip = TIPS[i];
  const guide = <div style={{border: '1px solid var(--c-line)', borderRadius: 16, padding: 12, display: 'flex', alignItems: 'center', gap: 12, background: '#fff'}}>
    <Avatar size={48}/><div style={{flex: 1, minWidth: 0}}><div style={{font: '700 15px Inter'}}>{CT.assistant}<Mark n={2}/></div><div style={{font: '400 13px Inter', color: 'var(--c-sec)'}}>Guide &amp; transcript</div></div>
    <button type="button" onClick={() => setSnd(!snd)} aria-label={snd ? 'Sound on' : 'Sound off'} style={{all: 'unset', cursor: 'pointer', width: 48, height: 48, display: 'grid', placeItems: 'center'}}><Ic name={snd ? 'volume-2' : 'volume-x'} size={22}/></button>
    <button type="button" onClick={() => WFGo('WF-09')} aria-label="Open guide and transcript" style={{all: 'unset', cursor: 'pointer', width: 48, height: 48, display: 'grid', placeItems: 'center'}}><Ic name="maximize-2" size={20}/></button></div>;
  const bar = <div>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><div style={{font: '700 20px Inter'}}>Safety tips</div><div style={{font: '500 14px Inter', color: 'var(--c-sec)'}}>Tip {i + 1} of {TIPS.length}<Mark n={3}/></div></div>
    <div style={{display: 'flex', gap: 4, marginTop: 8}} role="progressbar" aria-valuemin={1} aria-valuemax={TIPS.length} aria-valuenow={i + 1}>{TIPS.map((x, k) =>
      <div key={k} style={{flex: 1, height: 6, borderRadius: 3, background: k === i ? '#E31B22' : a.seen.includes(k) ? '#F29A9D' : a.skip.includes(k) ? '#F5B942' : '#E3E4E7'}}/>)}</div></div>;
  const pic = <div style={{position: 'relative', aspectRatio: '16 / 10', borderRadius: 16, background: 'linear-gradient(135deg,#ECEDEF,#D9DADD)', display: 'grid', placeItems: 'center', color: 'var(--c-sec)'}}>
    <div style={{textAlign: 'center', padding: 12}}><Ic name="image" size={40}/><div style={{font: '500 13px Inter', marginTop: 6}}>Picture: {tip.pic}</div></div>
    <span style={{position: 'absolute', left: 10, bottom: 10, background: 'rgba(0,0,0,.65)', color: '#fff', font: '500 12px Inter', padding: '4px 10px', borderRadius: 999}}>AI-generated picture</span><Mark n={4}/></div>;
  const action = offer
    ? <><CBtn onClick={() => { setOffer(false); move(left[0], a.seen, a.skip); }}>Go back to skipped tips</CBtn><CBtn variant="secondary" onClick={() => { wfToast('warn', 'Awareness stays open until the skipped tips are seen.'); WFGo('WF-05'); }}>Not now</CBtn></>
    : <><CBtn onClick={onNext}>{last ? 'Finish' : 'Continue'}<Mark n={6}/></CBtn><CBtn variant="secondary" onClick={onSkip}>Skip</CBtn></>;
  return <CShell narrow back onBack={back} assistant={guide} action={action}
    title={<span>Awareness<Mark n={1}/></span>}>
    {bar}
    {offer ? <div style={{border: '1.5px solid #F5B942', background: '#FFF8E8', borderRadius: 16, padding: 16, font: '500 15px/1.5 Inter'}}>
        You skipped {left.length} tip{left.length > 1 ? 's' : ''}: {left.map(x => x + 1).join(', ')}. Do you want to go back to {left.length > 1 ? 'them' : 'it'} before you finish?<Mark n={5} open/></div>
      : <Ask id="CQ-11">{pic}
        <div style={{marginTop: 16}}><h2 style={{font: '700 22px/1.3 Inter', margin: 0}}>{tip.h}</h2>
          <p style={{font: '400 17px/1.6 Inter', margin: '8px 0 0', color: 'var(--c-text)'}}>{tip.t}<Mark n={5}/></p>
          <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)', marginTop: 8}}>Sample content.</div></div></Ask>}
  </CShell>;
}
WFScreen('WF-06', Screen);
})();
