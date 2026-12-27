/* Parts that keep working when the content grows: the suggested questions of the avatar window (4 or 400) and the list of stages (3 or 12).
   FaqPicker: the first few questions are chips that wrap (never a sideways scroll); the rest are found under "More questions" with search and topics.
   StageList: up to 4 stages are cards; more than 4 show the current stage in full, finished stages folded, and the next ones as short rows. Sample content. */
(function () {
const {useState} = React;
const BASE = [
  ['Which helmet should I buy?', 'Helmets'], ['Can my child sit in front?', 'Family and children'], ['How often should I check tyre pressure?', 'Tyres and brakes'], ['How do I check my brakes?', 'Tyres and brakes'],
  ['How do I know my helmet still fits?', 'Helmets'], ['When should I replace my helmet?', 'Helmets'], ['What is the right way to carry a child?', 'Family and children'], ['Is it safe to carry luggage on a bike?', 'Your bike'],
  ['How do I ride safely in the rain?', 'Weather and night'], ['How do I ride safely at night?', 'Weather and night'], ['What does the red warning light mean?', 'Your bike'], ['How often should I service my bike?', 'Your bike'],
  ['What papers must I carry?', 'Rules and papers'], ['What is the fine for no helmet?', 'Rules and papers'], ['Why does my bike skid when I brake hard?', 'Tyres and brakes'], ['How deep should the tyre tread be?', 'Tyres and brakes'],
  ['How do I use both brakes together?', 'Tyres and brakes'], ['Is a half helmet enough?', 'Helmets'], ['Can two adults and a child ride together?', 'Family and children'], ['How do I ride on a ghat road?', 'Weather and night'],
  ['What should I check before a long ride?', 'Your bike'], ['What does the ABS light mean?', 'Your bike'], ['What is the speed limit near a school?', 'Rules and papers'], ['How do I overtake safely?', 'Rules and papers']];
const TOPICS = ['Helmets', 'Family and children', 'Tyres and brakes', 'Weather and night', 'Your bike', 'Rules and papers'];
window.genFaqs = n => { const a = BASE.slice(0, n).map(x => ({q: x[0], topic: x[1]})); for (let k = a.length + 1; a.length < n; k++) a.push({q: 'Sample road-safety question ' + k + '?', topic: TOPICS[k % TOPICS.length]}); return a; };
window.FAQ_TOPICS = TOPICS;
const chipStyle = {all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 44, padding: '8px 14px', display: 'inline-flex', alignItems: 'center', gap: 6, border: '1.5px solid var(--c-red)', borderRadius: 999, color: 'var(--c-red-dark)', font: '600 14px/1.3 Inter', background: '#fff', textAlign: 'left'};
function FaqPicker({faqs, first = 6, onPick, disabled}) {
  const [open, setOpen] = useState(false); const [q, setQ] = useState(''); const [topic, setTopic] = useState('All topics'); const [shown, setShown] = useState(6);
  const topics = ['All topics'].concat(Array.from(new Set(faqs.map(f => f.topic))));
  const pinned = faqs.slice(0, first); const rest = faqs.length - pinned.length;
  const list = faqs.filter(f => (topic === 'All topics' || f.topic === topic) && (!q.trim() || f.q.toLowerCase().includes(q.trim().toLowerCase())));
  const pick = t => { if (disabled) return; onPick(t); setOpen(false); };
  return <div style={{display: 'flex', flexDirection: 'column', gap: 10}} aria-label="Suggested questions">
    <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
      {pinned.map(f => <button key={f.q} type="button" onClick={() => pick(f.q)} style={chipStyle}>{f.q}</button>)}
      {rest > 0 && <button type="button" onClick={() => { setOpen(!open); setShown(6); }} aria-expanded={open} style={{...chipStyle, background: open ? 'var(--c-red)' : 'var(--c-tint)', color: open ? '#fff' : 'var(--c-red-dark)'}}><Ic name={open ? 'chevron-up' : 'list'} size={16}/>{open ? 'Hide questions' : 'More questions (' + rest + ')'}</button>}</div>
    {open && <div style={{border: '1px solid var(--c-line)', borderRadius: 14, background: '#fff', padding: 12, display: 'flex', flexDirection: 'column', gap: 10}}>
      <label style={{display: 'flex', alignItems: 'center', gap: 8, minHeight: 46, padding: '0 12px', border: '1.5px solid var(--c-ctl)', borderRadius: 12}}><Ic name="search" size={18} color="#5A5D62"/>
        <input value={q} onChange={e => { setQ(e.target.value); setShown(6); }} placeholder={'Search ' + faqs.length + ' questions'} aria-label="Search the questions" style={{all: 'unset', flex: 1, font: '400 15.5px Inter'}}/>
        {q && <button type="button" aria-label="Clear the search" onClick={() => setQ('')} style={{all: 'unset', cursor: 'pointer', display: 'grid', placeItems: 'center', width: 28, height: 28}}><Ic name="x" size={16}/></button>}</label>
      {topics.length > 1 && (topics.length <= 7
        ? <div style={{display: 'flex', gap: 6, flexWrap: 'wrap'}} role="tablist" aria-label="Topics">{topics.map(t => <button key={t} type="button" role="tab" aria-selected={topic === t} onClick={() => { setTopic(t); setShown(6); }} style={{all: 'unset', cursor: 'pointer', minHeight: 36, padding: '4px 12px', display: 'inline-flex', alignItems: 'center', borderRadius: 999, font: '600 13px Inter', background: topic === t ? 'var(--c-text)' : '#ECEDEF', color: topic === t ? '#fff' : 'var(--c-text)'}}>{t}</button>)}</div>
        : <select value={topic} onChange={e => { setTopic(e.target.value); setShown(6); }} aria-label="Topic" style={{minHeight: 44, border: '1.5px solid var(--c-ctl)', borderRadius: 12, padding: '0 10px', font: '500 15px Inter', background: '#fff'}}>{topics.map(t => <option key={t}>{t}</option>)}</select>)}
      <div role="list" style={{display: 'flex', flexDirection: 'column', maxHeight: 300, overflowY: 'auto'}}>
        {list.slice(0, shown).map(f => <button key={f.q} role="listitem" type="button" onClick={() => pick(f.q)} style={{all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 48, padding: '8px 6px', borderBottom: '1px solid var(--c-line)', display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between'}}>
          <span style={{font: '500 15px/1.35 Inter'}}>{f.q}</span><span style={{font: '500 12px Inter', color: 'var(--c-sec)', flex: 'none'}}>{f.topic}</span></button>)}
        {list.length === 0 && <div style={{padding: '14px 6px', font: '400 14.5px/1.5 Inter', color: 'var(--c-sec)'}}>No question matches "{q}". Type your question in the box below and I will try to answer it.</div>}</div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap'}}>
        <span style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Showing {Math.min(shown, list.length)} of {list.length}</span>
        {list.length > shown && <button type="button" onClick={() => setShown(shown + 8)} style={{all: 'unset', cursor: 'pointer', minHeight: 40, padding: '0 14px', display: 'inline-flex', alignItems: 'center', font: '600 14px Inter', color: 'var(--c-red-dark)', border: '1.5px solid var(--c-red)', borderRadius: 999}}>Show 8 more</button>}</div></div>}
  </div>;
}
const NAMES = ['Awareness', 'Education', 'Assessment', 'Hazard perception', 'Vehicle care', 'Family safety', 'Night riding', 'Riding in rain', 'Rules and papers', 'Refresher'];
window.genStages = (n, doneCount = 0) => Array.from({length: n}, (_, i) => ({n: i + 1, name: i < NAMES.length ? NAMES[i] : 'Stage ' + (i + 1), lessons: ['Lesson A', 'Lesson B', 'Lesson C'].slice(0, 2 + (i % 2)), done: i < doneCount ? 99 : i === doneCount ? 1 : 0, state: i < doneCount ? 'done' : i === doneCount ? 'open' : 'locked', to: 'WF-06'}));
function StageCard({s, i, prev, onOpen}) {
  const lock = s.state === 'locked', done = s.state === 'done'; const pct = done ? 1 : s.done / s.lessons.length; const r = 20, c = 2 * Math.PI * r;
  return <div role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.click(); }} onClick={() => lock ? wfToast('warn', 'Finish ' + (prev || 'the stage before') + ' first.') : onOpen(s)} style={{cursor: 'pointer', border: `1.5px solid ${lock ? 'var(--c-line)' : 'var(--c-red)'}`, background: lock ? 'var(--c-surface)' : '#fff', borderRadius: 16, padding: 14, display: 'flex', gap: 12, alignItems: 'center', opacity: lock ? .85 : 1}}>
    <svg width="52" height="52" viewBox="0 0 52 52" style={{flex: 'none'}}><circle cx="26" cy="26" r={r} fill="none" stroke="#E3E4E7" strokeWidth="6"/><circle cx="26" cy="26" r={r} fill="none" stroke={done ? '#08B44A' : '#E31B22'} strokeWidth="6" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 26 26)"/>
      <text x="26" y="31" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="Inter">{done ? '✓' : s.n}</text></svg>
    <div style={{flex: 1, minWidth: 0}}><div style={{font: '700 16.5px Inter'}}>{s.name}</div><div style={{font: '400 13.5px/1.45 Inter', color: 'var(--c-sec)', marginTop: 2}}>{s.lessons.join(' · ')}</div></div>
    {lock ? <Ic name="lock" size={20}/> : <Ic name="chevron-right" size={22}/>}</div>;
}
function StageRow({s, onOpen}) {
  const lock = s.state === 'locked';
  return <div role="button" tabIndex={0} onClick={() => lock ? wfToast('warn', 'Finish the stages before it first.') : onOpen(s)} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, minHeight: 48, padding: '6px 12px', border: '1px solid var(--c-line)', borderRadius: 12, background: lock ? 'var(--c-surface)' : '#fff'}}>
    <span style={{width: 26, height: 26, borderRadius: '50%', background: s.state === 'done' ? '#08B44A' : '#E3E4E7', color: s.state === 'done' ? '#fff' : 'var(--c-text)', display: 'grid', placeItems: 'center', font: '700 12.5px Inter', flex: 'none'}}>{s.state === 'done' ? '✓' : s.n}</span>
    <span style={{flex: 1, font: '600 15px Inter'}}>{s.name}</span><span style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>{s.lessons.length} parts</span>{lock ? <Ic name="lock" size={16}/> : <Ic name="chevron-right" size={18}/>}</div>;
}
function StageList({stages, onOpen = s => WFGo(s.to || 'WF-06')}) {
  const [showDone, setShowDone] = useState(false); const [showAll, setShowAll] = useState(false);
  if (stages.length <= 4) return <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>{stages.map((s, i) => <StageCard key={s.n} s={s} i={i} prev={stages[i - 1] && stages[i - 1].name} onOpen={onOpen}/>)}</div>;
  const done = stages.filter(s => s.state === 'done'); const cur = stages.find(s => s.state === 'open'); const next = stages.filter(s => s.state === 'locked');
  const nextShown = showAll ? next : next.slice(0, 3);
  return <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
    {done.length > 0 && <div><button type="button" onClick={() => setShowDone(!showDone)} aria-expanded={showDone} style={{all: 'unset', cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center', gap: 8, font: '600 14.5px Inter', color: 'var(--c-ok-text)'}}><Ic name={showDone ? 'chevron-down' : 'chevron-right'} size={18}/><Ic name="check-circle" size={18}/>Completed stages ({done.length} of {stages.length})</button>
      {showDone && <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>{done.map(s => <StageRow key={s.n} s={s} onOpen={onOpen}/>)}</div>}</div>}
    {cur && <div><div style={{font: '700 12px Inter', letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--c-sec)', margin: '2px 0 6px'}}>Your next stage</div><StageCard s={cur} i={0} onOpen={onOpen}/></div>}
    {next.length > 0 && <div><div style={{font: '700 12px Inter', letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--c-sec)', margin: '2px 0 6px'}}>Coming up ({next.length})</div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>{nextShown.map(s => <StageRow key={s.n} s={s} onOpen={onOpen}/>)}</div>
      {next.length > 3 && <button type="button" onClick={() => setShowAll(!showAll)} style={{all: 'unset', cursor: 'pointer', minHeight: 44, display: 'inline-flex', alignItems: 'center', font: '600 14px Inter', color: 'var(--c-red-dark)'}}>{showAll ? 'Show fewer' : 'Show all ' + next.length + ' coming up'}</button>}</div>}
  </div>;
}
Object.assign(window, {FaqPicker, StageList});
})();
