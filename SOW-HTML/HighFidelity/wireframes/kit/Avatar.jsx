/* Avatar parts for the customer avatar window (WF-10, WF-47) and the tenant screens that show its picture (WF-31, WF-48).
   MitraFigure is the DEFAULT placeholder character ("Mitra", a friendly helmeted buddy) shown until a tenant supplies its own picture.
   AvatarStage is the shared frame: the idle animation and the answer video sit in one frame and fade into each other (no layout shift). Sample only. */
(function () {
const {useState} = React;
if (!document.getElementById('mitra-css')) {
  const st = document.createElement('style'); st.id = 'mitra-css';
  st.textContent = `
  .m-eye{transform-box:fill-box;transform-origin:center;animation:m-blink 4.2s infinite}
  .m-wave{transform-box:view-box;transform-origin:150px 180px;animation:m-wave 1.3s ease-in-out infinite}
  .m-bob{transform-box:view-box;transform-origin:100px 232px;animation:m-bob 3.2s ease-in-out infinite}
  .m-bob-fast{transform-box:view-box;transform-origin:100px 232px;animation:m-bob 1.4s ease-in-out infinite}
  .m-talk{transform-box:fill-box;transform-origin:center;animation:m-talk .34s ease-in-out infinite alternate}
  .m-talk2{transform-box:fill-box;transform-origin:center;animation:m-talk .22s ease-in-out infinite alternate-reverse}
  .m-arc{animation:m-arc 1.1s ease-out infinite}
  .m-dot{animation:m-dot 1.2s ease-in-out infinite}
  .m-spin{animation:m-spin .9s linear infinite}
  .m-tilt{transform-box:view-box;transform-origin:100px 150px;transform:rotate(-5deg)}
  @keyframes m-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
  @keyframes m-wave{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(14deg)}}
  @keyframes m-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  @keyframes m-talk{from{transform:scaleY(.2)}to{transform:scaleY(1)}}
  @keyframes m-arc{0%{opacity:0}30%{opacity:.9}100%{opacity:0;transform:translateX(-6px)}}
  @keyframes m-dot{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}
  @keyframes m-spin{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion: reduce){.m-eye,.m-wave,.m-bob,.m-bob-fast,.m-talk,.m-talk2,.m-arc,.m-dot{animation:none}}`;
  document.head.appendChild(st);
}
const SKIN = '#F6C9A5', RED = '#E31B22', DRED = '#B3101A';
/* mode: idle (waving) | listening | thinking | talking (speaking, lips moving) */
function MitraFigure({mode = 'idle', alt = 'Mitra, the assistant', style}) {
  const talk = mode === 'talking', think = mode === 'thinking', listen = mode === 'listening', idle = mode === 'idle';
  const px = think ? 3 : 0, py = think ? -4 : 0;
  return <svg role="img" aria-label={alt} viewBox="0 0 200 240" preserveAspectRatio="xMidYMax meet" style={{width: '100%', height: '100%', display: 'block', ...style}}>
    <ellipse cx="100" cy="233" rx="58" ry="7" fill="rgba(0,0,0,.13)"/>
    <g className={talk ? 'm-bob-fast' : 'm-bob'}>
      <g className={listen ? 'm-tilt' : undefined}>
        {/* body */}
        <path d="M40 233 C40 180 62 160 100 160 C138 160 160 180 160 233 Z" fill={RED}/>
        <path d="M80 161 L100 192 L120 161 Z" fill="#fff"/><path d="M88 161 L100 180 L112 161 Z" fill="#F1F2F3"/>
        <path d="M128 182 l13 4 v11 c0 8 -6 13 -13 16 c-7 -3 -13 -8 -13 -16 v-11 z" fill="#fff" stroke="#C00014" strokeWidth="2"/>
        <path d="M122 196 l5 5 l9 -10" fill="none" stroke="#08B44A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
        {/* arms */}
        <path d="M50 182 C40 196 38 212 40 224" stroke={RED} strokeWidth="22" strokeLinecap="round" fill="none"/>
        <circle cx="40" cy="228" r="10.5" fill={SKIN}/>
        {idle ? <g className="m-wave"><path d="M152 182 L176 130" stroke={RED} strokeWidth="21" strokeLinecap="round" fill="none"/><circle cx="178" cy="120" r="11.5" fill={SKIN}/>
            <path d="M172 112 l-2 -8 M178 109 l0 -9 M184 112 l2 -8" stroke={SKIN} strokeWidth="4.5" strokeLinecap="round"/></g>
          : <g><path d="M150 182 C162 196 164 212 160 224" stroke={RED} strokeWidth="22" strokeLinecap="round" fill="none"/><circle cx="160" cy="228" r="10.5" fill={SKIN}/></g>}
        {/* neck and head */}
        <rect x="90" y="138" width="20" height="28" rx="6" fill="#E8B48C"/>
        <circle cx="52" cy="110" r="9" fill="#F0B88F"/><circle cx="148" cy="110" r="9" fill="#F0B88F"/>
        <circle cx="100" cy="106" r="50" fill={SKIN}/>
        {/* helmet */}
        <path d="M46 104 C42 56 70 34 100 34 C130 34 158 56 154 104 C140 90 120 85 100 85 C80 85 60 90 46 104 Z" fill={RED} stroke={DRED} strokeWidth="2"/>
        <path d="M94 34.5 L106 34.5 L106 86 L94 86 Z" fill="#fff" opacity=".92"/>
        <path d="M56 82 C70 62 130 62 144 82 L144 88 C130 74 70 74 56 88 Z" fill="rgba(150,212,255,.8)" stroke="#6AB7EE" strokeWidth="1.5"/>
        <path d="M50 104 C54 134 70 150 88 156" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 104 C146 134 130 150 112 156" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity=".9"/>
        {/* face */}
        <path d="M68 100 Q80 93 92 99" stroke="#5A3B2A" strokeWidth="3.2" fill="none" strokeLinecap="round"/><path d="M108 99 Q120 93 132 100" stroke="#5A3B2A" strokeWidth="3.2" fill="none" strokeLinecap="round"/>
        <g className="m-eye"><ellipse cx="80" cy="112" rx="9.5" ry="10.5" fill="#fff"/><circle cx={80 + px} cy={113 + py} r="5.6" fill="#2B2B2B"/><circle cx={82 + px} cy={110.5 + py} r="1.9" fill="#fff"/></g>
        <g className="m-eye"><ellipse cx="120" cy="112" rx="9.5" ry="10.5" fill="#fff"/><circle cx={120 + px} cy={113 + py} r="5.6" fill="#2B2B2B"/><circle cx={122 + px} cy={110.5 + py} r="1.9" fill="#fff"/></g>
        <circle cx="68" cy="130" r="7" fill="#F29C9C" opacity=".55"/><circle cx="132" cy="130" r="7" fill="#F29C9C" opacity=".55"/>
        <path d="M97 120 Q100 127 103 120" stroke="#D9966B" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
        {talk ? <g><ellipse cx="100" cy="138" rx="12" ry="9" fill="#7A1F24" className="m-talk"/><ellipse cx="100" cy="142" rx="6.5" ry="3.2" fill="#E8737B" className="m-talk2"/></g>
          : think ? <path d="M90 140 Q100 138 110 141" stroke="#8B2C2C" strokeWidth="3.2" fill="none" strokeLinecap="round"/>
          : listen ? <ellipse cx="100" cy="139" rx="6" ry="4.5" fill="#7A1F24"/>
          : <path d="M85 133 Q100 148 115 133" stroke="#8B2C2C" strokeWidth="3.4" fill="none" strokeLinecap="round"/>}
      </g>
    </g>
    {listen && <g fill="none" stroke="#E31B22" strokeWidth="3.2" strokeLinecap="round"><path className="m-arc" d="M34 96 q-8 12 0 24"/><path className="m-arc" style={{animationDelay: '.3s'}} d="M24 88 q-14 20 0 40"/><path className="m-arc" style={{animationDelay: '.6s'}} d="M14 80 q-20 28 0 56"/></g>}
    {think && <g><rect x="132" y="12" width="52" height="26" rx="13" fill="#fff" stroke="#E0E2E5"/><circle className="m-dot" cx="146" cy="25" r="4" fill="#E31B22"/><circle className="m-dot" style={{animationDelay: '.2s'}} cx="158" cy="25" r="4" fill="#E31B22"/><circle className="m-dot" style={{animationDelay: '.4s'}} cx="170" cy="25" r="4" fill="#E31B22"/></g>}
  </svg>;
}
const fmt = s => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0');
function Chip({children, tone = '#fff', ink = 'var(--c-text)', style}) {
  return <span style={{display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: tone, color: ink, font: '600 12.5px Inter', boxShadow: '0 1px 3px rgba(0,0,0,.12)', ...style}}>{children}</span>;
}
/* One frame for the idle animation and the answer video. Both layers fill the same box, so nothing moves when they swap. */
function AvatarStage({mode = 'idle', showVideo = false, height = 440, stateText, bubble, bubbleTalking, caption, playing, progress = 0, duration = 12, sound = true, onSound, onPlay, onReplay, autoplayBlocked, loading, loadText, compact, label = 'AI assistant', name = 'Mitra', speakingNote}) {
  const ctl = (icon, aria, fn, on) => <button type="button" aria-label={aria} aria-pressed={on} onClick={fn} style={{all: 'unset', cursor: 'pointer', width: 40, height: 40, display: 'grid', placeItems: 'center', color: '#fff', borderRadius: 8}}><Ic name={icon} size={20}/></button>;
  return <div style={{position: 'relative', width: '100%', height, borderRadius: compact ? 14 : 18, overflow: 'hidden', background: 'linear-gradient(180deg,#FFF3F2 0%,#FDE9E8 55%,#F6D2D0 100%)', border: '1px solid #F4C3C1'}}>
    {/* road motif */}
    <div aria-hidden="true" style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '22%', background: 'linear-gradient(180deg,#8A8E95,#6E7176)'}}><div style={{position: 'absolute', left: 0, right: 0, top: '48%', borderTop: '3px dashed rgba(255,255,255,.75)'}}/></div>
    {/* idle layer */}
    <div style={{position: 'absolute', inset: 0, padding: compact ? '16px 0 0' : '28px 0 0', opacity: showVideo ? 0 : 1, transition: 'opacity .7s ease'}}><MitraFigure mode={mode === 'speaking' ? 'talking' : mode === 'listening' ? 'listening' : mode === 'thinking' || mode === 'loading' ? 'thinking' : 'idle'} alt={name + ', ' + label}/></div>
    {/* video layer */}
    <div style={{position: 'absolute', inset: 0, opacity: showVideo ? 1 : 0, transition: 'opacity .7s ease', background: 'linear-gradient(180deg,#EAF5FF,#CFE6FB)', pointerEvents: showVideo ? 'auto' : 'none'}} aria-hidden={!showVideo}>
      <div style={{position: 'absolute', inset: 0, padding: compact ? '16px 0 0' : '28px 0 0'}}><MitraFigure mode={playing ? 'talking' : 'idle'} alt={name + ' speaking'}/></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.7))', padding: '28px 12px 8px'}}>
        {caption && <div style={{textAlign: 'center', font: `600 ${compact ? 13.5 : 16}px/1.4 Inter`, color: '#fff', textShadow: '0 1px 3px rgba(0,0,0,.6)', marginBottom: 6}}>{caption}</div>}
        <div style={{display: 'flex', alignItems: 'center', gap: 4}}>
          {ctl(playing ? 'pause' : 'play', playing ? 'Pause the video' : 'Play the video', onPlay)}
          <div role="progressbar" aria-label="Video progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin="0" aria-valuemax="100" style={{flex: 1, height: 5, borderRadius: 3, background: 'rgba(255,255,255,.35)'}}><div style={{width: progress * 100 + '%', height: '100%', borderRadius: 3, background: '#fff'}}/></div>
          <span style={{font: '500 12px Inter', color: '#fff', minWidth: 78, textAlign: 'center'}}>{fmt(progress * duration)} / {fmt(duration)}</span>
          {ctl('rotate-ccw', 'Replay the answer', onReplay)}{ctl(sound ? 'volume-2' : 'volume-x', sound ? 'Sound on' : 'Sound off', onSound, sound)}</div></div>
      {autoplayBlocked && !playing && <button type="button" onClick={onPlay} aria-label="Play the answer" style={{all: 'unset', cursor: 'pointer', position: 'absolute', left: '50%', top: '42%', transform: 'translate(-50%,-50%)', width: 76, height: 76, borderRadius: '50%', background: 'rgba(227,27,34,.95)', color: '#fff', display: 'grid', placeItems: 'center', boxShadow: '0 4px 14px rgba(0,0,0,.3)'}}><Ic name="play" size={34}/></button>}</div>
    {/* labels */}
    <div style={{position: 'absolute', left: 12, top: 12, display: 'flex', gap: 8, flexWrap: 'wrap'}}>
      {stateText && <Chip>{(mode === 'listening') && <span style={{width: 8, height: 8, borderRadius: '50%', background: '#E31B22'}}/>}{(mode === 'thinking' || mode === 'loading') && <span className="m-spin" style={{width: 12, height: 12, borderRadius: '50%', border: '2px solid #E0E2E5', borderTopColor: '#E31B22'}}/>}{stateText}</Chip>}</div>
    <div style={{position: 'absolute', right: 12, top: 12}}><Chip tone="#101112" ink="#fff"><Ic name="sparkles" size={13}/>{label}</Chip></div>
    {/* what the avatar says while it waits */}
    {bubble && <div role="status" aria-live="polite" style={{position: 'absolute', left: 10, right: 10, bottom: showVideo ? 70 : (compact ? 10 : 24), display: 'flex', justifyContent: 'center'}}><div style={{width: 'fit-content', maxWidth: '100%', background: '#fff', border: '1px solid var(--c-line)', borderRadius: 16, padding: compact ? '8px 12px' : '10px 14px', font: `500 ${compact ? 13.5 : 14.5}px/1.4 Inter`, color: 'var(--c-text)', boxShadow: '0 4px 14px rgba(0,0,0,.14)', display: 'flex', gap: 8, alignItems: 'flex-start'}}>
      <Ic name={bubbleTalking ? 'volume-2' : 'message-circle'} size={16} color="#E31B22" style={{marginTop: 2, flex: 'none'}}/><span>{bubble}</span></div></div>}
    {speakingNote && <div style={{position: 'absolute', left: 12, bottom: 10}}><Chip tone="#FFF4D6" ink="#8A5A00">{speakingNote}</Chip></div>}
    {loading && <div role="status" style={{position: 'absolute', left: 0, right: 0, bottom: 0}}><div style={{height: 4, background: 'rgba(255,255,255,.5)'}}><div style={{width: '40%', height: '100%', background: '#E31B22', animation: 'm-load 1.4s ease-in-out infinite'}}/></div>
      <style>{'@keyframes m-load{0%{margin-left:-40%}100%{margin-left:100%}}'}</style></div>}
  </div>;
}
Object.assign(window, {MitraFigure, AvatarStage, fmtTime: fmt});
})();
