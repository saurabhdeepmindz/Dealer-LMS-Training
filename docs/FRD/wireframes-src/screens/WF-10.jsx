(function () {
const {useState, useRef, useEffect} = React;
const AGENT_LABEL = 'Agent response';      // tenant setting, default "Agent response"
const VOICE_TOTAL = 300;                    // platform default 5 minutes; a tenant can change it
const WELCOME = 'Your one-minute safety check. Walk around your motorcycle. Check tyre condition and pressure, test both brakes, check lights and indicators.';
// Sample content: the suggested questions are approved answers that have a recorded video
const FAQ = [
  {q: 'Which helmet should I buy?', a: 'Choose a full-face or open-face helmet with an ISI mark that fits snugly. It should not move when you shake your head. Replace it after any hard knock.', dur: 14, src: 'Helmet tips'},
  {q: 'Can my child sit in front?', a: 'No. A child should sit behind the rider, with feet on the foot-rests and a helmet that fits. Never put a child in front of the rider.', dur: 12, src: 'Family safety'},
  {q: 'How often should I check tyre pressure?', a: 'Check it at least once every two weeks and before a long ride, when the tyres are cold. Use the pressure on the sticker or in the owner\'s manual.', dur: 13, src: 'Safety tip 2'},
  {q: 'How do I check my brakes?', a: 'Press both brakes before you move off. They should feel firm, not soft. If a brake feels soft, see your dealer before riding.', dur: 11, src: 'Safety tip 3'}];
const WAIT_VIDEO = [[3, 'Let me think about that.'], [8, 'Still working on it. Thank you for waiting.'], [15, 'This is taking longer than usual. You can read the answer as text while the video loads.'], [30, 'Sorry, this is taking too long. Please try again.']];
const WAIT_LLM = [[3, 'Let me think about that.'], [8, 'Still working on it. Thank you for waiting.'], [15, 'I am still putting the answer together. Thank you for your patience.'], [30, 'Sorry, this is taking too long. Please try again.']];
const ALL = genFaqs(24);      // sample: 24 questions in the tenant's list; the real list can be hundreds
function route(q) {
  const s = q.toLowerCase();
  const ex = ALL.find(f => f.q.toLowerCase() === s);
  if (ex && !FAQ.find(f => f.q === ex.q)) return {kind: 'video', q: ex.q, a: 'This is the approved answer to "' + ex.q + '" (sample text).', dur: 12, src: ex.topic, topic: ex.topic};
  const hit = FAQ.find(f => f.q.toLowerCase() === s) || FAQ.find(f => (/helmet/.test(s) && /helmet/.test(f.q.toLowerCase())) || (/child|kid/.test(s) && /child/.test(f.q.toLowerCase())) || (/tyre|tire|pressure/.test(s) && /tyre/.test(f.q.toLowerCase())) || (/brake/.test(s) && /brake/.test(f.q.toLowerCase())));
  if (hit) return {kind: 'video', ...hit, topic: (ALL.find(f => f.q === hit.q) || {}).topic};
  if (/\b(stupid|idiot|fool|shut up|useless|hate you|bloody)\b/.test(s)) return {kind: 'abuse'};
  if (/(.)\1{4,}/.test(s) || /^[^aeiou\u0900-\u097F]*$/.test(s.replace(/[^a-z\u0900-\u097F]/g, ''))) return {kind: 'garble'};
  if (/complain|refund|payment|not received|did not get|didn't get|certificate (is )?(not|missing|wrong)|cancel my/.test(s)) return {kind: 'person'};
  if (/price|emi|finance|loan|discount|offer|buy a|on-road/.test(s)) return {kind: 'sales'};
  if (/cricket|match|movie|politic|weather|joke|song|stock|recipe/.test(s)) return {kind: 'guard'};
  if (/rain|wet|skid|night|fog|overtak|curve|turn|warning light|ghat|highway|luggage/.test(s)) return {kind: 'llm', text: 'Keep a longer gap, slow down before the turn and avoid sudden braking. Ride at a speed that lets you stop within what you can see.', src: 'Safety tips 1 to 5'};
  return {kind: 'none', text: 'Sorry, I could not answer that. I have noted your question so the team can add an answer.'};
}
const TAGS = {approved: ['Approved answer', '#1E8E3E', '#E8F5EC'], llm: [AGENT_LABEL, '#8A5A00', '#FFF4D6'], none: ['Could not answer', '#B3261E', '#FDECEA'], guard: ['Only road safety', '#555B66', '#ECEDEF'], sales: ['Ask the salesperson', '#555B66', '#ECEDEF'], person: ['Ask your dealer', '#555B66', '#ECEDEF'], abuse: ['Only road safety', '#555B66', '#ECEDEF'], garble: ['Not understood', '#555B66', '#ECEDEF'], text: ['Approved answer', '#1E8E3E', '#E8F5EC']};
function Bubble({m, onWatch}) {
  if (m.role === 'user') return <div style={{alignSelf: 'flex-end', maxWidth: '88%', padding: '11px 15px', borderRadius: '16px 16px 4px 16px', background: 'var(--c-red)', color: '#fff', font: '500 15px/1.45 Inter'}}>{m.mic && <Ic name="mic" size={13} style={{marginRight: 6, verticalAlign: '-2px'}}/>}{m.text}</div>;
  const t = TAGS[m.kind] || TAGS.none;
  return <div style={{alignSelf: 'flex-start', maxWidth: '94%', padding: '11px 15px', borderRadius: '16px 16px 16px 4px', background: 'var(--c-tint)', border: '1px solid #F4C3C1'}}>
    <span style={{display: 'inline-block', padding: '2px 10px', borderRadius: 999, background: t[2], color: t[1], font: '700 12px Inter', marginBottom: 6}}>{t[0]}</span>
    <div style={{font: '400 15px/1.55 Inter'}}>{m.text}</div>
    {m.src && <div style={{font: '500 12px Inter', color: 'var(--c-sec)', marginTop: 6}}>{m.kind === 'llm' ? 'Written from approved content: ' + m.src + '. Checked later by the safety team.' : 'From: ' + m.src}</div>}
    {m.video && <button type="button" onClick={() => onWatch(m)} style={{all: 'unset', cursor: 'pointer', marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6, font: '600 13px Inter', color: 'var(--c-red-dark)', minHeight: 32}}><Ic name="play-circle" size={16}/>Watch again ({fmtTime(m.dur)})</button>}
    {m.note && <div style={{font: '500 12.5px Inter', color: '#8A5A00', marginTop: 6}}>{m.note}</div>}</div>;
}
function Screen() {
  const {size, annotated} = useWF();
  const wide = size !== 'mobile';
  const [chat, setChat] = useStore('avatarChat', []);
  const [mode, setMode] = useState('idle');         // idle | listening | thinking | loading | playing | speaking
  const [showVideo, setShowVideo] = useState(false);
  const [progress, setProgress] = useState(0); const [dur, setDur] = useState(12); const [playing, setPlaying] = useState(false);
  const [caption, setCaption] = useState('');
  const [bubble, setBubble] = useState(''); const [bTalk, setBTalk] = useState(false);
  const [offer, setOffer] = useState(null);         // {text, retry}
  const [snd, setSnd] = useState(true); const [txt, setTxt] = useState('');
  const [blocked, setBlocked] = useState(false);
  const [voiceLeft, setVoiceLeft] = useState(VOICE_TOTAL); const [voiceOn, setVoiceOn] = useState(false);
  const [sim, setSim] = useState({slowVideo: false, slowLlm: false, videoFail: false, offline: false, micBlocked: false, noMic: false, heard: 'normal', autoplay: false});
  const [micNote, setMicNote] = useState('');
  const MAXT = avSet('maxText', 300), OFFN = avSet('offRepeat', 2), RUDEN = avSet('rudeRepeat', 3);
  const offRun = useRef(0); const rude = useRef(0);
  const busy = useRef(false); const tms = useRef([]); const iv = useRef(null); const warned = useRef(false);
  const end = useRef(null); const simR = useRef(sim); simR.current = sim;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); tms.current.push(t); return t; };
  const stopAll = () => { tms.current.forEach(clearTimeout); tms.current = []; clearInterval(iv.current); busy.current = false; };
  useEffect(() => () => stopAll(), []);
  useEffect(() => { if (end.current && end.current.scrollIntoView) end.current.scrollIntoView({block: 'nearest'}); }, [chat.length, offer]);
  useEffect(() => { if (!voiceOn) return; const t = setInterval(() => setVoiceLeft(v => Math.max(0, v - 1)), 1000); return () => clearInterval(t); }, [voiceOn]);
  useEffect(() => { if (voiceOn && voiceLeft <= 30 && voiceLeft > 0 && !warned.current) { warned.current = true; say('About 30 seconds of voice time are left. You can go on by typing, or start a new chat.', 6000); } }, [voiceLeft, voiceOn]);
  const say = (text, ms = 3500) => { setBubble(text); setBTalk(snd); later(() => { setBubble(b => b === text ? '' : b); setBTalk(false); }, ms); };
  const reset = () => { stopAll(); setMode('idle'); setShowVideo(false); setPlaying(false); setProgress(0); setCaption(''); setBubble(''); setOffer(null); setBlocked(false); setMicNote(''); };
  const newChat = () => { reset(); setChat([]); setTxt(''); setVoiceLeft(VOICE_TOTAL); setVoiceOn(false); warned.current = false; wfToast('info', 'New chat. The conversation is cleared.'); };
  const close = () => { reset(); WFGo(wfStoreGet('chatFrom', 'WF-05')); };
  const playVideo = (r, fromReplay) => {
    setDur(r.dur); setProgress(0); setCaption(r.a); setShowVideo(true); setMode('playing');
    if (simR.current.autoplay && !fromReplay) { setPlaying(false); setBlocked(true); return; }
    setBlocked(false); setPlaying(true);
    clearInterval(iv.current); const t0 = Date.now();
    iv.current = setInterval(() => { const p = Math.min(1, (Date.now() - t0) / (r.dur * 1000)); setProgress(p);
      if (p >= 1) { clearInterval(iv.current); setPlaying(false); busy.current = false; later(() => { setShowVideo(false); setMode('idle'); setCaption(''); }, 600); } }, 120);
  };
  const onPlay = () => { if (blocked || !playing && progress < 1) { if (blocked) { setBlocked(false); } const r = {dur, a: caption}; setPlaying(true); clearInterval(iv.current); const t0 = Date.now() - progress * dur * 1000;
      iv.current = setInterval(() => { const p = Math.min(1, (Date.now() - t0) / (dur * 1000)); setProgress(p); if (p >= 1) { clearInterval(iv.current); setPlaying(false); busy.current = false; later(() => { setShowVideo(false); setMode('idle'); setCaption(''); }, 600); } }, 120); }
    else { clearInterval(iv.current); setPlaying(false); } };
  const watch = m => { if (busy.current) return wfToast('warn', 'Please wait until the current answer has finished.'); busy.current = true; setOffer(null); playVideo({dur: m.dur, a: m.text}, true); };
  const waits = (list, label, textReady) => {         // the avatar never stays silent while it waits
    const t0 = Date.now(); let last = -1;
    const run = setInterval(() => { const e = (Date.now() - t0) / 1000; let k = -1; list.forEach((x, i) => { if (e >= x[0]) k = i; });
      if (k > last) { last = k; setBubble(list[k][1]); setBTalk(simR.current && true); later(() => setBTalk(false), 2600);
        if (k === 2 && textReady) setOffer({kind: 'text'}); if (k === 3) setOffer({kind: 'retry'}); } }, 400);
    return () => clearInterval(run);
  };
  const ask = (q, viaMic) => {
    q = (q || '').trim(); if (!q) { say(avMsg('silent'), 5000); return wfToast('warn', 'Type or say your question first.'); }
    if (busy.current) return wfToast('warn', 'One moment. I am still answering your last question.');
    if (q.length > MAXT) { say(avMsg('tooLongText'), 5000); return wfToast('warn', 'Please keep your question under ' + MAXT + ' characters. It is ' + q.length + ' now.'); }
    busy.current = true; setOffer(null); setBubble(''); setTxt('');
    setChat(prev => prev.concat([{role: 'user', text: q, mic: viaMic}]));
    const s = simR.current;
    if (s.offline) { setMode('idle'); busy.current = false; say('I cannot reach the internet. Your question is saved. Please check your connection and try again.', 6000); setOffer({kind: 'retry', q}); return; }
    const r = route(q); const done = [];
    if (r.kind === 'guard' || r.kind === 'sales') offRun.current += 1; else if (r.kind !== 'none') offRun.current = 0;
    if (r.kind === 'abuse') rude.current += 1;
    if (r.kind === 'video') {
      setMode('thinking'); const stop = waits(WAIT_VIDEO, 'video', true); done.push(stop);
      later(() => { setMode('loading'); }, 1200);
      const wait = s.slowVideo ? 34000 : 3200;
      later(() => { stop(); setBubble(''); setOffer(null);
        if (simR.current.videoFail) { setMode('speaking'); setChat(p => p.concat([{role: 'bot', kind: 'approved', text: r.a, src: r.src, note: 'The video is not available right now, so here is the answer in writing.'}])); say('The video is not available right now. Here is the answer in writing.', 3500); later(() => { setMode('idle'); busy.current = false; }, 6000); return; }
        setChat(p => p.concat([{role: 'bot', kind: 'approved', text: r.a, src: r.src, video: true, dur: r.dur, topic: r.topic, q}])); playVideo(r); }, wait);
    } else if (r.kind === 'llm') {
      setMode('thinking'); const stop = waits(WAIT_LLM, 'llm', false);
      later(() => { stop(); setBubble(''); setOffer(null); setMode('speaking'); setChat(p => p.concat([{role: 'bot', kind: 'llm', text: r.text, src: r.src}])); say('Here is what I found. I am reading it aloud.', 2500); later(() => { setMode('idle'); busy.current = false; }, 7000); }, s.slowLlm ? 34000 : 3600);
    } else {
      setMode('thinking'); later(() => { setMode('speaking');
        const key = r.kind === 'guard' ? (offRun.current >= OFFN ? 'guardRepeat' : 'guard') : r.kind === 'abuse' ? (rude.current >= RUDEN ? 'abuseRepeat' : 'abuse') : r.kind === 'garble' ? 'lang' : r.kind === 'sales' ? 'price' : null;
        setChat(p => p.concat([{role: 'bot', kind: r.kind, text: key ? avMsg(key) : r.text}])); later(() => { setMode('idle'); busy.current = false; }, 4200); }, 900);
    }
  };
  const mic = () => {
    if (voiceOn && voiceLeft === 0) return wfToast('warn', 'Voice time is over. Type your question or start a new chat.');
    if (mode === 'listening') { stopAll(); setMode('idle'); return; }
    if (busy.current) return wfToast('warn', 'One moment. I am still answering your last question.');
    if (simR.current.micBlocked) { setMicNote('blocked'); say(avMsg('micBlocked'), 7000); return; }
    if (simR.current.noMic) { setMicNote('nomic'); say(avMsg('noMic'), 6000); return; }
    setMicNote(''); setVoiceOn(true); setMode('listening'); busy.current = true;
    later(() => { busy.current = false; const h = simR.current.heard; setMode('idle');
      const bad = {silent: ['silent', 'silent'], unclear: ['unclear', 'unclear'], lang: ['lang', 'lang'], long: ['long', 'tooLongVoice']}[h];
      if (bad) { setMicNote(bad[0]); say(avMsg(bad[1]), 6000); return; }
      const said = {offtopic: 'Who won the cricket match yesterday?', rude: 'You are stupid', person: 'My payment failed and I want a refund'}[h] || 'How often should I check tyre pressure?';
      ask(said, true); }, 3200);
  };
  const stateText = {idle: 'Ready for your question', listening: 'Listening...', thinking: 'Thinking...', loading: 'Getting the video ready...', playing: 'Answering', speaking: 'Reading the answer aloud'}[mode];
  const stage = <AvatarStage mode={mode} showVideo={showVideo} height={wide ? 470 : 250} compact={!wide} stateText={stateText} bubble={bubble} bubbleTalking={bTalk} caption={caption} playing={playing} progress={progress} duration={dur}
    sound={snd} onSound={() => setSnd(!snd)} onPlay={onPlay} onReplay={() => { const last = [...chat].reverse().find(m => m.video); if (last) watch(last); else wfToast('info', 'There is no answer video to replay yet.'); }} autoplayBlocked={blocked} loading={mode === 'loading'}
    speakingNote={mode === 'speaking' ? 'Speaking animation. This answer has no video.' : ''} name={CT.assistant} label={CT.label}/>;
  const bar = <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
    <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
      <button type="button" onClick={mic} aria-label={mode === 'listening' ? 'Stop listening' : 'Speak your question'} aria-pressed={mode === 'listening'} style={{all: 'unset', cursor: 'pointer', width: 52, height: 52, borderRadius: 12, display: 'grid', placeItems: 'center', background: mode === 'listening' ? 'var(--c-red-dark)' : 'var(--c-red)', color: '#fff', flex: 'none', boxShadow: mode === 'listening' ? '0 0 0 5px rgba(227,27,34,.25)' : 'none'}}><Ic name={mode === 'listening' ? 'square' : 'mic'} size={22}/></button>
      <input value={txt} aria-label="Your question" onChange={e => { const v = e.target.value; if (v.length > MAXT) { setTxt(v.slice(0, MAXT)); say(avMsg('tooLongText'), 5000); } else setTxt(v); }} onKeyDown={e => { if (e.key === 'Enter') ask(txt); }} placeholder={mode === 'listening' ? 'Listening...' : 'Type your question'} style={{all: 'unset', boxSizing: 'border-box', flex: 1, minHeight: 52, padding: '0 14px', border: '1.5px solid var(--c-ctl)', borderRadius: 12, font: '400 16px Inter', background: '#fff'}}/>
      <button type="button" onClick={() => ask(txt)} aria-label="Send" style={{all: 'unset', cursor: 'pointer', width: 52, height: 52, borderRadius: 12, display: 'grid', placeItems: 'center', background: 'var(--c-red)', color: '#fff', flex: 'none'}}><Ic name="send" size={20}/></button><Mark n={3}/></div>
    {txt.length >= MAXT * 0.8 && <div role="status" style={{font: '600 13px Inter', color: txt.length >= MAXT ? 'var(--c-red-dark)' : 'var(--c-sec)', textAlign: 'right'}}>{txt.length} of {MAXT} characters{txt.length >= MAXT ? '. Please keep your question short.' : ''}</div>}
    {(() => { const t = txt.trim().toLowerCase(); const m = t.length >= 2 ? ALL.filter(f => f.q.toLowerCase().includes(t) && f.q.toLowerCase() !== t).slice(0, 3) : []; return m.length > 0 && <div role="listbox" aria-label="Matching questions" style={{border: '1px solid var(--c-line)', borderRadius: 12, background: '#fff', overflow: 'hidden'}}>{m.map(f => <button key={f.q} role="option" type="button" onClick={() => ask(f.q)} style={{all: 'unset', cursor: 'pointer', display: 'flex', width: '100%', boxSizing: 'border-box', minHeight: 44, padding: '8px 12px', alignItems: 'center', gap: 8, font: '500 14.5px Inter', borderBottom: '1px solid var(--c-line)'}}><Ic name="search" size={14} color="#5A5D62"/>{f.q}</button>)}</div>; })()}
    {micNote && <div role="status" style={{display: 'flex', gap: 8, alignItems: 'flex-start', padding: '10px 12px', borderRadius: 12, background: micNote === 'blocked' || micNote === 'nomic' ? '#FFF4D6' : '#ECEDEF', color: micNote === 'blocked' || micNote === 'nomic' ? '#6B4600' : 'inherit', font: '500 13.5px/1.45 Inter'}}><Ic name={micNote === 'blocked' || micNote === 'nomic' ? 'mic-off' : 'ear'} size={18}/><span>{avMsg({blocked: 'micBlocked', nomic: 'noMic', unclear: 'unclear', silent: 'silent', lang: 'lang', long: 'tooLongVoice'}[micNote])}</span></div>}
  </div>;
  const chips = <div><FaqPicker faqs={ALL} first={wide ? 6 : 4} onPick={q => ask(q)} disabled={false}/><Mark n={2}/></div>;
  const mm = (m, k) => m.role === 'bot' && chat.findIndex(x => x.kind === m.kind && x.role === 'bot') === k ? ({llm: <Mark n={7}/>, guard: <Mark n={8}/>, sales: <Mark n={8}/>, person: <Mark n={8}/>, abuse: <Mark n={8}/>, garble: <Mark n={8}/>}[m.kind] || (m.note ? <Mark n={6}/> : null)) : null;
  const transcript = <div style={{display: 'flex', flexDirection: 'column', gap: 10, maxHeight: wide ? 300 : undefined, overflowY: wide ? 'auto' : 'visible', padding: '2px'}} aria-live="polite">
    {chat.length === 0 && <div style={{display: 'flex', flexDirection: 'column', gap: 8}}><div style={{alignSelf: 'flex-start', maxWidth: '94%', padding: '11px 15px', borderRadius: '16px 16px 16px 4px', background: 'var(--c-tint)', border: '1px solid #F4C3C1'}}><span style={{display: 'inline-block', padding: '2px 10px', borderRadius: 999, background: '#ECEDEF', color: '#555B66', font: '700 12px Inter', marginBottom: 6}}>Welcome</span><div style={{font: '400 15px/1.55 Inter'}}>{WELCOME}</div></div>
      <div style={{font: '400 14px/1.5 Inter', color: 'var(--c-sec)'}}>Tap a suggested question or use the microphone. Your questions and the answers will appear here.</div></div>}
    {chat.map((m, k) => { const mk = mm(m, k); const box = <div style={{display: 'flex', flexDirection: 'column'}}><Bubble m={m} onWatch={watch}/>{mk && <div style={{alignSelf: 'flex-start'}}>{mk}</div>}</div>;
      if (mk && m.kind === 'llm') return <Ask key={k} id="CQ-15">{box}</Ask>; if (mk && (m.kind === 'guard' || m.kind === 'sales' || m.kind === 'person' || m.kind === 'abuse' || m.kind === 'garble')) return <Ask key={k} id="CQ-16">{box}</Ask>; return <div key={k}>{box}</div>; })}
    {(() => { const lastBot = [...chat].reverse().find(m => m.role === 'bot'); if (!lastBot || !lastBot.topic || busy.current) return null; const asked = chat.filter(m => m.role === 'user').map(m => m.text); const rel = ALL.filter(f => f.topic === lastBot.topic && !asked.includes(f.q)).slice(0, 2); return rel.length > 0 && <div><div style={{font: '600 12.5px Inter', color: 'var(--c-sec)', margin: '2px 0 6px'}}>Related questions<Mark n={11}/></div><div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>{rel.map(f => <button key={f.q} type="button" onClick={() => ask(f.q)} style={{all: 'unset', cursor: 'pointer', minHeight: 40, padding: '6px 12px', display: 'inline-flex', alignItems: 'center', border: '1.5px solid var(--c-red)', borderRadius: 999, color: 'var(--c-red-dark)', font: '600 13.5px Inter', background: '#fff'}}>{f.q}</button>)}</div></div>; })()}
    {offer && offer.kind === 'text' && <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}><CBtn variant="secondary" style={{minHeight: 44, width: 'auto', padding: '0 16px'}} onClick={() => { const r = route(chat.filter(c => c.role === 'user').slice(-1)[0].text); setOffer(null); setChat(p => p.concat([{role: 'bot', kind: 'approved', text: r.a || r.text, src: r.src, note: 'Shown in writing while the video is slow.'}])); }}>Read the answer as text</CBtn></div>}
    {offer && offer.kind === 'retry' && <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}><CBtn style={{minHeight: 44, width: 'auto', padding: '0 16px'}} onClick={() => { const q = offer.q || chat.filter(c => c.role === 'user').slice(-1)[0].text; stopAll(); setOffer(null); setBubble(''); setMode('idle'); setChat(p => p.slice(0, -1)); setSim({...sim, offline: false, slowVideo: false, slowLlm: false}); simR.current = {...simR.current, offline: false, slowVideo: false, slowLlm: false}; later(() => ask(q), 100); }}>Try again</CBtn><CBtn variant="secondary" style={{minHeight: 44, width: 'auto', padding: '0 16px'}} onClick={() => { stopAll(); setOffer(null); setBubble(''); setMode('idle'); }}>Cancel</CBtn></div>}
    <div ref={end}/></div>;
  const top = <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, minWidth: 0}}><div style={{width: 40, height: 40, borderRadius: '50%', background: '#FDE9E8', overflow: 'hidden', flex: 'none'}}><MitraFigure mode="idle" alt=""/></div>
      <div style={{minWidth: 0}}><div style={{font: '700 17px/1.2 Inter'}}>{CT.assistant} <span style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>· {CT.label}</span></div><div style={{font: '500 12.5px Inter', color: 'var(--c-sec)'}}>Guide and transcript</div></div></div>
    <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
      {voiceOn && <span title="Voice conversation time left" style={{display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 999, background: voiceLeft <= 30 ? '#FFF4D6' : '#ECEDEF', font: '600 12.5px Inter'}}><Ic name="timer" size={13}/>{fmtTime(voiceLeft)}<Mark n={10}/></span>}
      <button type="button" onClick={() => setSnd(!snd)} aria-label={snd ? 'Sound on' : 'Sound off'} aria-pressed={snd} style={{all: 'unset', cursor: 'pointer', width: 44, height: 44, display: 'grid', placeItems: 'center'}}><Ic name={snd ? 'volume-2' : 'volume-x'} size={21}/></button>
      <button type="button" onClick={newChat} style={{all: 'unset', cursor: 'pointer', minHeight: 44, padding: '0 12px', display: 'inline-flex', alignItems: 'center', gap: 6, font: '600 14px Inter', color: 'var(--c-red-dark)'}}><Ic name="plus" size={16}/>New chat</button>
      <button type="button" onClick={close} aria-label="Close" style={{all: 'unset', cursor: 'pointer', width: 44, height: 44, display: 'grid', placeItems: 'center'}}><Ic name="x" size={22}/></button><Mark n={9}/></div></div>;
  const aid = <details open={annotated || undefined} style={{border: '1px dashed var(--c-ctl)', borderRadius: 12, padding: '10px 14px', background: '#FAFAFA', marginTop: 8}}>
    <summary style={{cursor: 'pointer', font: '600 13px Inter', color: 'var(--c-sec)'}}>Review aid: make things go wrong (not part of the real window)</summary>
    <div style={{display: 'flex', flexWrap: 'wrap', gap: '4px 18px', marginTop: 8, font: '500 13px Inter'}}>
      {[['slowVideo', 'Video is slow to load'], ['slowLlm', 'Language model is slow'], ['videoFail', 'Video cannot be loaded'], ['autoplay', 'Sound blocked by the browser'], ['offline', 'No connection'], ['micBlocked', 'Microphone blocked'], ['noMic', 'No microphone on the device']].map(([k, l]) =>
        <label key={k} style={{display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 32, cursor: 'pointer'}}><input type="checkbox" checked={sim[k]} onChange={e => { setSim({...sim, [k]: e.target.checked}); setMicNote(''); }}/>{l}</label>)}
      <label style={{display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 32}}>When the microphone is used, it hears:<select value={sim.heard} onChange={e => { setSim({...sim, heard: e.target.value}); setMicNote(''); }} style={{minHeight: 32, font: '500 13px Inter'}}>{[['normal', 'A road-safety question'], ['offtopic', 'A question outside road safety'], ['rude', 'Rude words'], ['person', 'A complaint or payment problem'], ['silent', 'Nothing (silence)'], ['unclear', 'Unclear speech'], ['lang', 'Another language'], ['long', 'A very long question']].map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
      <button type="button" onClick={() => { setVoiceOn(true); setVoiceLeft(31); warned.current = false; }} style={{all: 'unset', cursor: 'pointer', font: '600 13px Inter', color: 'var(--c-red-dark)', minHeight: 32}}>Jump to the last 30 seconds of voice time</button></div></details>;
  if (!wide) return <CShell back onBack={close} assistant={<div style={{position: 'sticky', top: 0, zIndex: 4, background: '#fff', paddingBottom: 6, display: 'flex', flexDirection: 'column', gap: 8}}>{top}<div>{stage}</div></div>} action={bar}>
    <div>{chips}</div>{transcript}{aid}</CShell>;
  return <CShell back onBack={close}>
    {top}
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0,1.35fr) minmax(0,1fr)', gap: 24, alignItems: 'start'}}>
      <div><div style={{position: 'relative'}}>{stage}<div style={{position: 'absolute', left: 14, top: 50}}><Mark n={1}/></div><div style={{position: 'absolute', right: 14, top: 50}}><Mark n={5}/></div></div>
        <div style={{marginTop: 6, font: '500 12.5px Inter', color: 'var(--c-sec)'}}>The avatar and the video share one frame. The idle animation fades into the video and back.<Mark n={4}/></div></div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>{chips}{transcript}{bar}</div></div>
    {aid}
  </CShell>;
}
WFScreen('WF-10', Screen);
})();
