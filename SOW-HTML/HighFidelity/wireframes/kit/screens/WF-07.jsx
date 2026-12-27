(function () {
const {useState} = React;
const MODELS = ['Hero Splendor+', 'Hero HF Deluxe', 'Hero Glamour', 'Hero Passion+', 'Hero Xtreme 125R', 'Hero Destini 125'];
const TIPS = [   // Sample content: the real vehicle data and pictures come from the tenant
  {h: 'Your brakes', t: 'Know which lever works which wheel. Use both brakes together, and start braking early on wet roads.', pic: 'Front brake and rear brake of the vehicle',
    spots: [{x: 22, y: 58, l: 'Front brake lever', d: 'Squeeze smoothly, never grab.'}, {x: 70, y: 74, l: 'Rear brake pedal', d: 'Press with the right foot together with the front brake.'}]},
  {h: 'Your tyres', t: 'The right pressure keeps the bike steady and the tyres lasting longer. Check it every week.', pic: 'Front tyre with the air valve',
    spots: [{x: 30, y: 70, l: 'Air valve', d: 'Check the pressure when the tyre is cold.'}, {x: 62, y: 62, l: 'Tread', d: 'Replace tyres when the wear marks show.'}]},
  {h: 'Chain and stand', t: 'A clean, lightly oiled chain runs quietly. The side-stand must be fully up before you ride away.', pic: 'Chain, sprocket and side-stand',
    spots: [{x: 55, y: 66, l: 'Chain', d: 'Light oil every 500 km. Too loose or too tight needs the dealer.'}, {x: 38, y: 80, l: 'Side-stand', d: 'Up before you ride, every time.'}]},
  {h: 'Lights and horn', t: 'Use the low beam in the city. Test indicators and the brake lamp when you park next to a wall or glass.', pic: 'Headlamp, indicators and horn',
    spots: [{x: 25, y: 40, l: 'Headlamp', d: 'Low beam in the city, high beam only on open roads.'}, {x: 68, y: 34, l: 'Horn', d: 'A short press to warn, not a long blast.'}]}];
const BASE = {i: 0, seen: [], skip: []};
function Screen() {
  const [p, setP] = useStore('progress', {aw: BASE, ed: BASE, awDone: true, edDone: false});
  const [veh, setVeh] = useStore('vehicle', {model: 'Hero Splendor+'});
  const a = p.ed || BASE;
  const [i, setI] = useState(Math.min(a.i || 0, TIPS.length - 1));
  const [offer, setOffer] = useState(false);
  const [pick, setPick] = useState(false);
  const [spot, setSpot] = useState(null);
  const last = i === TIPS.length - 1;
  const save = patch => setP(prev => ({...prev, ed: {...BASE, ...(prev.ed || {}), ...patch}}));
  const unseen = (seen, skip) => skip.filter(x => !seen.includes(x));
  const move = (j, seen, skip) => { setI(j); setSpot(null); save({i: j, seen, skip}); };
  const finish = (seen, skip) => {
    save({i, seen, skip});
    if (unseen(seen, skip).length) { setOffer(true); return; }
    setP(prev => ({...prev, edDone: true})); WFGo('WF-08');
  };
  const onNext = () => { const seen = a.seen.includes(i) ? a.seen : [...a.seen, i]; const skip = a.skip.filter(x => x !== i); last ? finish(seen, skip) : move(i + 1, seen, skip); };
  const onSkip = () => { const skip = a.skip.includes(i) || a.seen.includes(i) ? a.skip : [...a.skip, i]; last ? finish(a.seen, skip) : move(i + 1, a.seen, skip); };
  const back = () => i > 0 ? (setOffer(false), move(i - 1, a.seen, a.skip)) : WFGo('WF-08');
  const left = unseen(a.seen, a.skip);
  const tip = TIPS[i];
  const needModel = !veh.model && !pick;
  const guide = <div style={{border: '1px solid var(--c-line)', borderRadius: 16, padding: 12, display: 'flex', alignItems: 'center', gap: 12, background: '#fff'}}>
    <Avatar size={48}/><div style={{flex: 1, minWidth: 0}}><div style={{font: '700 15px Inter'}}>{CT.assistant}<Mark n={2}/></div><div style={{font: '400 13px Inter', color: 'var(--c-sec)'}}>Guide &amp; transcript</div></div>
    <button type="button" onClick={() => WFGo('WF-09')} aria-label="Open guide and transcript" style={{all: 'unset', cursor: 'pointer', width: 48, height: 48, display: 'grid', placeItems: 'center'}}><Ic name="maximize-2" size={20}/></button></div>;
  const chooser = <Ask id="CQ-12"><div style={{border: '1.5px solid var(--c-red)', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 8}}>
    <div style={{font: '700 16px Inter'}}>Which vehicle do you ride?</div>
    {MODELS.map(m => <button key={m} type="button" onClick={() => { setVeh({model: m}); setPick(false); }} style={{all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 48, padding: '0 14px', display: 'flex', alignItems: 'center', border: '1px solid var(--c-ctl)', borderRadius: 12, font: '600 15px Inter', background: veh.model === m ? 'var(--c-tint)' : '#fff'}}>{m}</button>)}
    <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Sample content: six models are covered at first. Other models see general tips.</div></div></Ask>;
  const action = offer
    ? <><CBtn onClick={() => { setOffer(false); move(left[0], a.seen, a.skip); }}>Go back to skipped tips</CBtn><CBtn variant="secondary" onClick={() => { wfToast('warn', 'Education stays open until the skipped tips are seen.'); WFGo('WF-05'); }}>Not now</CBtn></>
    : <><CBtn onClick={onNext} disabled={needModel}>{last ? 'Finish' : 'Continue'}<Mark n={6}/></CBtn><CBtn variant="secondary" onClick={onSkip} disabled={needModel}>Skip</CBtn></>;
  return <CShell narrow back onBack={back} assistant={guide} action={action} title={<span>Education: know your bike<Mark n={1}/></span>}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8}}>
      <button type="button" onClick={() => setPick(true)} style={{all: 'unset', cursor: 'pointer', minHeight: 48, display: 'flex', alignItems: 'center', gap: 8, font: '600 15px Inter', color: 'var(--c-red-dark)'}}><Ic name="bike" size={18}/>{veh.model || 'Choose your vehicle'}<Ic name="chevron-down" size={16}/><Mark n={3} open/></button>
      <span style={{font: '500 14px Inter', color: 'var(--c-sec)'}}>Tip {i + 1} of {TIPS.length}</span></div>
    <div style={{display: 'flex', gap: 4}}>{TIPS.map((x, k) => <div key={k} style={{flex: 1, height: 6, borderRadius: 3, background: k === i ? '#E31B22' : a.seen.includes(k) ? '#F29A9D' : a.skip.includes(k) ? '#F5B942' : '#E3E4E7'}}/>)}</div>
    {(needModel || pick) ? chooser : offer
      ? <div style={{border: '1.5px solid #F5B942', background: '#FFF8E8', borderRadius: 16, padding: 16, font: '500 15px/1.5 Inter'}}>You skipped {left.length} tip{left.length > 1 ? 's' : ''}: {left.map(x => x + 1).join(', ')}. Go back to {left.length > 1 ? 'them' : 'it'} before you finish?</div>
      : <>
        <div style={{position: 'relative', aspectRatio: '16 / 10', borderRadius: 16, background: 'linear-gradient(135deg,#ECEDEF,#D9DADD)', color: 'var(--c-sec)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 12}}><div><Ic name="image" size={40}/><div style={{font: '500 13px Inter', marginTop: 6}}>Picture: {veh.model} · {tip.pic}</div></div></div>
          {tip.spots.map((s, k) => <button key={k} type="button" aria-label={s.l} onClick={() => setSpot(k)} style={{all: 'unset', cursor: 'pointer', position: 'absolute', left: `calc(${s.x}% - 24px)`, top: `calc(${s.y}% - 24px)`, width: 48, height: 48, display: 'grid', placeItems: 'center'}}>
            <span style={{width: 20, height: 20, borderRadius: '50%', background: '#E31B22', border: '3px solid #fff', boxShadow: `0 0 0 ${spot === k ? 8 : 4}px rgba(227,27,34,.3)`}}/></button>)}
          <Mark n={4}/></div>
        <div style={{minHeight: 56, padding: '10px 14px', borderRadius: 12, background: 'var(--c-tint)', font: '500 14px/1.45 Inter'}}>{spot === null ? 'Tap a red point on the picture to learn more.' : <span><b>{tip.spots[spot].l}.</b> {tip.spots[spot].d}</span>}</div>
        <div><h2 style={{font: '700 22px/1.3 Inter', margin: 0}}>{tip.h}</h2><p style={{font: '400 17px/1.6 Inter', margin: '8px 0 0'}}>{tip.t}<Mark n={5}/></p>
          <div style={{font: '500 12.5px Inter', color: 'var(--c-sec)', marginTop: 8}}>Sample content.</div></div></>}
  </CShell>;
}
WFScreen('WF-07', Screen);
})();
