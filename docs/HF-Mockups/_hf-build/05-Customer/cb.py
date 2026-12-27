"""cb.py - parts for customer pages WF-10, 15-24, 47, 49 (part B). Markup matches assets/customer-b.css (classes cb-*) and reuses cx.py / customer.css.
Holds the avatar window data (25 states, 14 messages) so that WF-10 and WF-47 draw the same thing."""
from cx import *  # noqa: F401,F403 (L, I, avatar, asst, btn, link, note, ref, alert, ring, cxpage ...)
import cx
import hfkit
from hfkit import E

CUST = 'Amit Verma'
FIRST = 'Amit'
SERIAL = 'SR-2027-000123'
ISSUED = '18 January 2027'
ISSUED_HI = '18 जनवरी 2027'
LINK = 'mitra.example/check/' + SERIAL

_X = {
    'sparkles': '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
    'mic': '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
    'micoff': '<path d="m2 2 20 20"/><path d="M9 9v2a3 3 0 0 0 5.1 2.1M15 9.3V5a3 3 0 0 0-5.7-1.3"/><path d="M5 11a7 7 0 0 0 11.2 5.6M19 11a7 7 0 0 1-.6 2.8M12 18v4"/>',
    'stop': '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    'send': '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    'timer': '<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>', 'x': '<path d="M18 6 6 18M6 6l12 12"/>',
    'replay': '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    'playc': '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
    'chat': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'ear': '<path d="M6 8.5a6 6 0 0 1 12 0c0 3-2 4-3 6s0 5-3 5a3 3 0 0 1-3-3"/><path d="M9 9a3 3 0 0 1 6 0"/>',
    'list': '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    'wifioff': '<path d="m2 2 20 20"/><path d="M8.5 16.4a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 4.2-2.7M10.7 5.1A15 15 0 0 1 22 8.8M5 12.9a10 10 0 0 1 5.2-2.7M16.8 11.2a10 10 0 0 1 2.2 1.7M12 20h.01"/>',
    'server': '<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
    'inbox': '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
    'hourglass': '<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4A2 2 0 0 0 17 6.2V2"/>',
    'msgx': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="m9.5 7.5 5 5M14.5 7.5l-5 5"/>',
    'mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    'copy': '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    'dots': '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
    'msg': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    'phone': '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/>',
    'badge': '<path d="M3.9 12a4 4 0 0 1 1.5-3.2 4 4 0 0 1 4-3.7 4 4 0 0 1 5.2 0 4 4 0 0 1 4 3.7A4 4 0 0 1 20.1 12a4 4 0 0 1-1.5 3.2 4 4 0 0 1-4 3.7 4 4 0 0 1-5.2 0 4 4 0 0 1-4-3.7A4 4 0 0 1 3.9 12z"/><path d="m9 12 2 2 4-4"/>',
    'circlex': '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
    'langs': '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    'chart': '<path d="M12 20V10M18 20V4M6 20v-4"/>',
    'logout': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    'right': '<path d="m9 6 6 6-6 6"/>', 'check': '<path d="M20 6 9 17l-5-5"/>', 'lock': '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    'award': '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    'refresh': '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    'info': '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    'alert': '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    'volume': '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>',
    'play': '<path d="m6 3 14 9-14 9z"/>', 'pause': '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
}


def K(name, size=20, color=''):
    st = f' style="color:{color}"' if color else ''
    return f'<svg class="ic" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"{st}>{_X[name]}</svg>'


def hi(en, hindi):
    return f'<span data-hi="{E(hindi)}">{en}</span>'


# ---------------------------------------------------------------- the 14 avatar messages (Msgs.jsx, sample wording; tenant edits them, FR-054)
MSGS = {m[0]: m for m in [
    ('guard', 'A typed or spoken question outside road safety and the vehicle', 'I can only help with road safety and your vehicle. Please ask me something about riding safely.', 'मैं केवल सड़क सुरक्षा और आपके वाहन में मदद कर सकता हूँ। कृपया सुरक्षित सवारी के बारे में पूछें।'),
    ('guardRepeat', 'Two outside questions in a row; shows examples', 'I can help with questions like these: "Which helmet should I buy?", "How do I check my brakes?" or "How often should I check tyre pressure?"', 'मैं ऐसे सवालों में मदद कर सकता हूँ: "कौन सा हेलमेट लूँ?", "ब्रेक कैसे जाँचूँ?" या "टायर का दबाव कितनी बार जाँचूँ?"'),
    ('price', 'A question about price, finance or offers', 'For price and finance, please ask the salesperson at the showroom. Road safety does not depend on buying anything.', 'कीमत और फाइनेंस के लिए कृपया शोरूम में सेल्सपर्सन से पूछें। सड़क सुरक्षा कुछ खरीदने पर निर्भर नहीं करती।'),
    ('person', 'A complaint, payment, refund or certificate problem', 'This needs a person to help. Please speak to your dealer or contact support. I can help with road safety questions.', 'इसके लिए किसी व्यक्ति की मदद चाहिए। कृपया अपने डीलर से बात करें या सहायता से संपर्क करें। मैं सड़क सुरक्षा के सवालों में मदद कर सकता हूँ।'),
    ('abuse', 'Rude or unsafe wording (the words are not repeated)', 'Let us keep this friendly. I am happy to help with road safety.', 'आइए बातचीत को सभ्य रखें। मैं सड़क सुरक्षा में खुशी से मदद करूँगा।'),
    ('abuseRepeat', 'Rude wording again and again in one session', 'Let us get back to road safety. Here are some questions you can tap.', 'चलिए सड़क सुरक्षा पर लौटते हैं। ये कुछ सवाल हैं जिन्हें आप छू सकते हैं।'),
    ('silent', 'The microphone heard nothing, or the text box was empty', 'I did not hear anything. Tap the microphone and ask again, or type your question.', 'मुझे कुछ सुनाई नहीं दिया। माइक्रोफ़ोन दबाकर फिर पूछें, या अपना सवाल लिखें।'),
    ('unclear', 'Speech was heard but not clear', 'Sorry, I could not hear that clearly. Please say it again, or type your question.', 'क्षमा करें, मैं साफ़ नहीं सुन पाया। कृपया फिर से बोलें, या अपना सवाल लिखें।'),
    ('lang', 'Another language, or text that cannot be read', 'I could not understand that. Please try again in English or Hindi.', 'मैं इसे समझ नहीं पाया। कृपया अंग्रेज़ी या हिंदी में फिर से कोशिश करें।'),
    ('tooLongText', 'A typed question longer than the limit', 'Please keep your question short.', 'कृपया अपना सवाल छोटा रखें।'),
    ('tooLongVoice', 'A spoken question longer than the limit', 'That was a long question. Please keep it short and ask again.', 'यह सवाल लंबा था। कृपया छोटा रखकर फिर पूछें।'),
    ('micBlocked', 'The browser blocks the microphone', 'I cannot hear you because the microphone is blocked. Please allow it in your browser, or type your question.', 'माइक्रोफ़ोन बंद होने के कारण मैं सुन नहीं पा रहा। कृपया ब्राउज़र में अनुमति दें, या अपना सवाल लिखें।'),
    ('noMic', 'No microphone on the device', 'I cannot use a microphone on this device. You can type your question instead.', 'इस डिवाइस पर माइक्रोफ़ोन नहीं है। आप अपना सवाल लिख सकते हैं।'),
    ('tooSlow', 'No answer after the longest waiting time', 'Sorry, this is taking too long. Please try again.', 'क्षमा करें, इसमें बहुत समय लग रहा है। कृपया फिर कोशिश करें।')]}


def msg(k):
    m = MSGS[k]
    return hi(E(m[2]), m[3])


# ---------------------------------------------------------------- avatar picture (the default placeholder character "Mitra")
SKIN, RED, DRED = '#F6C9A5', '#E31B22', '#B3101A'


def figure(mode='idle', alt='Mitra, the assistant'):
    talk, think, listen, idle = mode == 'talking', mode == 'thinking', mode == 'listening', mode == 'idle'
    px, py = (3, -4) if think else (0, 0)
    if idle:
        arm = (f'<path d="M152 182 L176 130" stroke="{RED}" stroke-width="21" stroke-linecap="round" fill="none"/><circle cx="178" cy="120" r="11.5" fill="{SKIN}"/>'
               f'<path d="M172 112 l-2 -8 M178 109 l0 -9 M184 112 l2 -8" stroke="{SKIN}" stroke-width="4.5" stroke-linecap="round"/>')
    else:
        arm = f'<path d="M150 182 C162 196 164 212 160 224" stroke="{RED}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="160" cy="228" r="10.5" fill="{SKIN}"/>'
    if talk:
        mouth = '<ellipse cx="100" cy="138" rx="12" ry="9" fill="#7A1F24"/><ellipse cx="100" cy="142" rx="6.5" ry="3.2" fill="#E8737B"/>'
    elif think:
        mouth = '<path d="M90 140 Q100 138 110 141" stroke="#8B2C2C" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
    elif listen:
        mouth = '<ellipse cx="100" cy="139" rx="6" ry="4.5" fill="#7A1F24"/>'
    else:
        mouth = '<path d="M85 133 Q100 148 115 133" stroke="#8B2C2C" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
    extra = ''
    if listen:
        extra = '<g fill="none" stroke="#E31B22" stroke-width="3.2" stroke-linecap="round"><path d="M34 96 q-8 12 0 24" opacity=".9"/><path d="M24 88 q-14 20 0 40" opacity=".6"/><path d="M14 80 q-20 28 0 56" opacity=".35"/></g>'
    if think:
        extra = '<g><rect x="132" y="12" width="52" height="26" rx="13" fill="#fff" stroke="#E0E2E5"/><circle cx="146" cy="25" r="4" fill="#E31B22" opacity=".4"/><circle cx="158" cy="25" r="4" fill="#E31B22" opacity=".7"/><circle cx="170" cy="25" r="4" fill="#E31B22"/></g>'
    tilt = ' transform="rotate(-5 100 150)"' if listen else ''
    return (f'<svg role="img" aria-label="{E(alt)}" viewBox="0 0 200 240" preserveAspectRatio="xMidYMax meet" class="cb-fig-svg">'
            f'<ellipse cx="100" cy="233" rx="58" ry="7" fill="rgba(0,0,0,.13)"/><g{tilt}>'
            f'<path d="M40 233 C40 180 62 160 100 160 C138 160 160 180 160 233 Z" fill="{RED}"/><path d="M80 161 L100 192 L120 161 Z" fill="#fff"/><path d="M88 161 L100 180 L112 161 Z" fill="#F1F2F3"/>'
            f'<path d="M128 182 l13 4 v11 c0 8 -6 13 -13 16 c-7 -3 -13 -8 -13 -16 v-11 z" fill="#fff" stroke="#C00014" stroke-width="2"/><path d="M122 196 l5 5 l9 -10" fill="none" stroke="#08B44A" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M50 182 C40 196 38 212 40 224" stroke="{RED}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="40" cy="228" r="10.5" fill="{SKIN}"/>{arm}'
            f'<rect x="90" y="138" width="20" height="28" rx="6" fill="#E8B48C"/><circle cx="52" cy="110" r="9" fill="#F0B88F"/><circle cx="148" cy="110" r="9" fill="#F0B88F"/><circle cx="100" cy="106" r="50" fill="{SKIN}"/>'
            f'<path d="M46 104 C42 56 70 34 100 34 C130 34 158 56 154 104 C140 90 120 85 100 85 C80 85 60 90 46 104 Z" fill="{RED}" stroke="{DRED}" stroke-width="2"/><path d="M94 34.5 L106 34.5 L106 86 L94 86 Z" fill="#fff" opacity=".92"/>'
            f'<path d="M56 82 C70 62 130 62 144 82 L144 88 C130 74 70 74 56 88 Z" fill="rgba(150,212,255,.8)" stroke="#6AB7EE" stroke-width="1.5"/>'
            f'<path d="M50 104 C54 134 70 150 88 156" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/><path d="M150 104 C146 134 130 150 112 156" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>'
            f'<path d="M68 100 Q80 93 92 99" stroke="#5A3B2A" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M108 99 Q120 93 132 100" stroke="#5A3B2A" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
            f'<ellipse cx="80" cy="112" rx="9.5" ry="10.5" fill="#fff"/><circle cx="{80 + px}" cy="{113 + py}" r="5.6" fill="#2B2B2B"/><circle cx="{82 + px}" cy="{110.5 + py}" r="1.9" fill="#fff"/>'
            f'<ellipse cx="120" cy="112" rx="9.5" ry="10.5" fill="#fff"/><circle cx="{120 + px}" cy="{113 + py}" r="5.6" fill="#2B2B2B"/><circle cx="{122 + px}" cy="{110.5 + py}" r="1.9" fill="#fff"/>'
            f'<circle cx="68" cy="130" r="7" fill="#F29C9C" opacity=".55"/><circle cx="132" cy="130" r="7" fill="#F29C9C" opacity=".55"/><path d="M97 120 Q100 127 103 120" stroke="#D9966B" stroke-width="2.4" fill="none" stroke-linecap="round"/>{mouth}</g>{extra}</svg>')


def fmt(s):
    return '%d:%02d' % (int(s // 60), round(s % 60))


def stage(s, height=250):
    """One avatar stage (idle animation, answer video, chips, waiting message) for state spec s."""
    mode = s['m']
    fm = {'speaking': 'talking', 'listening': 'listening', 'thinking': 'thinking', 'loading': 'thinking'}.get(mode, 'idle')
    spin = '<span class="cb-spin"></span>' if mode in ('thinking', 'loading') else ''
    dot = '<span class="cb-rec"></span>' if mode == 'listening' else ''
    video = s.get('video')
    out = f'<div class="cb-stage" style="height:{height}px"><div class="cb-road" aria-hidden="true"></div>'
    out += f'<div class="cb-fig" style="opacity:{0 if video else 1}">{figure(fm)}</div>'
    if video:
        pr = s.get('p', 0)
        ctl = (f'<span class="cb-vbtn">{K("pause" if s.get("playing") else "play", 18)}</span><div class="cb-prog" role="progressbar" aria-label="Video progress" aria-valuenow="{round(pr * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:{pr * 100:.0f}%"></i></div>'
               f'<span class="cb-time">{fmt(pr * 13)} / {fmt(13)}</span><span class="cb-vbtn">{K("replay", 18)}</span><span class="cb-vbtn">{K("volume", 18)}</span>')
        big = f'<span class="cb-bigplay" aria-label="Play the answer">{K("play", 32)}</span>' if s.get('blocked') else ''
        out += (f'<div class="cb-video"><div class="cb-fig">{figure("talking" if s.get("playing") else "idle", "Mitra speaking")}</div>'
                f'<div class="cb-vbar"><div class="cb-cap">{E(s.get("cap", ""))}</div><div class="cb-ctl">{ctl}</div></div>{big}</div>')
    out += f'<div class="cb-chiprow"><span class="cb-chip">{dot}{spin}{E(s["st"])}</span></div><span class="cb-chip dark cb-ai">{K("sparkles", 13)}AI assistant</span>'
    b = s.get('bubble')
    if b:
        txt = msg(b[1]) if isinstance(b, tuple) else E(b)
        out += f'<div class="cb-bubble-wrap{" up" if video else ""}" role="status"><div class="cb-say">{K("volume" if s.get("talk") else "chat", 16, "var(--primary-500)")}<span>{txt}</span></div></div>'
    if s.get('note'):
        out += f'<span class="cb-chip warn cb-note-chip">{E(s["note"])}</span>'
    if s.get('loading'):
        out += '<div class="cb-load"><i></i></div>'
    return out + '</div>'


# ---------------------------------------------------------------- the 25 states of the avatar window (ids and labels from hf-handover.json)
Q_TYRE = 'How often should I check tyre pressure?'
A_TYRE = "Check it at least once every two weeks and before a long ride, when the tyres are cold. Use the pressure on the sticker or in the owner's manual."
CAP = 'Check it every two weeks, when the tyres are cold.'
Q_RAIN = 'How do I ride safely in the rain?'
A_RAIN = 'Keep a longer gap, slow down before the turn and avoid sudden braking. Ride at a speed that lets you stop within what you can see.'
Q_CRIC = 'Who won the cricket match yesterday?'


def U(t, mic=False):
    return ('u', t, mic)


def Bo(kind, text, src='', dur=0, note='', textkey=''):
    return ('b', kind, text, src, dur, note, textkey)


APPROVED = Bo('approved', A_TYRE, 'Safety tip 2', 13)
S = [
    dict(id='main', label='Ready for a question (first view)', m='idle', st='Ready for your question', talk=True, d='The window has just opened. The avatar waves, the welcome message is shown and spoken, and the suggested questions are below.',
         bubble='Your one-minute safety check. Walk around your motorcycle. Check tyre condition and pressure, test both brakes, check lights and indicators.', chat=[]),
    dict(id='listening', label='Listening', m='listening', st='Listening...', d='The customer tapped the microphone. The avatar tilts its head and shows sound waves. Tapping the microphone again stops it.', mic='listen', chat=[]),
    dict(id='thinking-after-about-3-seconds', label='Thinking (after about 3 seconds)', m='thinking', st='Thinking...', bubble='Let me think about that.', talk=True, d="The question is sent and the avatar says it is working on it. The customer's question stays in the transcript.", chat=[U(Q_TYRE)]),
    dict(id='still-working-after-about-8-seconds', label='Still working (after about 8 seconds)', m='thinking', st='Thinking...', bubble='Still working on it. Thank you for waiting.', talk=True, d='Same state, a second message. Used for a slow video and for a slow language-model answer.', chat=[U(Q_TYRE)]),
    dict(id='video-is-slow-after-about-15-seconds', label='Video is slow (after about 15 seconds)', m='loading', st='Getting the video ready...', bubble='This is taking longer than usual. You can read the answer as text while the video loads.', talk=True, loading=True, offer='text',
         d='The idle avatar stays in view with a loading bar. A button offers the written answer.', chat=[U(Q_TYRE)]),
    dict(id='answer-video-playing', label='Answer video playing', m='playing', st='Answering', video=True, playing=True, p=.45, cap=CAP, d='The idle animation has faded into the video in the same frame. Subtitles are on; replay and sound are in the bar.', chat=[U(Q_TYRE), APPROVED]),
    dict(id='sound-blocked-by-the-browser', label='Sound blocked by the browser', m='playing', st='Answering', video=True, playing=False, p=0, blocked=True, cap=CAP, d='The browser did not allow the video to start by itself, so a play button is shown on the avatar.', chat=[U(Q_TYRE), APPROVED]),
    dict(id='answer-finished', label='Answer finished', m='idle', st='Ready for your question', d='The video has faded back to the idle animation. The answer stays in the transcript with "Watch again". The window is ready for the next question.', chat=[U(Q_TYRE), APPROVED], related=['How do I use both brakes together?', 'Why does my bike skid when I brake hard?']),
    dict(id='language-model-answer-no-video', label='Language-model answer (no video)', m='speaking', st='Reading the answer aloud', note='Speaking animation. This answer has no video.', bubble='Here is what I found. I am reading it aloud.', talk=True, refs='K-D16 (CQ-15)',
         d='The answer appears as text with the tenant\'s label ("Agent response") and is read aloud. The avatar moves but is not lip-synced.', chat=[U(Q_RAIN), Bo('llm', A_RAIN, 'Safety tips 1 to 5')]),
    dict(id='outside-the-guardrails-typed-or-spoken', label='Outside the guardrails (typed or spoken)', m='speaking', st='Reading the answer aloud', bubble=('mk', 'guard'), talk=True, refs='K-D17 (CQ-16)',
         d='Politely declined, in the customer\'s language. Price and finance questions are sent to the salesperson in the same way. Nothing reaches the language model.', chat=[U(Q_CRIC), Bo('guard', '', textkey='guard')]),
    dict(id='microphone-blocked', label='Microphone blocked', m='idle', st='Ready for your question', bubble=('mk', 'micBlocked'), talk=True, mic='blocked', notekey='micBlocked', d='The avatar says how to allow the microphone and offers typing instead.', chat=[]),
    dict(id='speech-not-clear', label='Speech not clear', m='idle', st='Ready for your question', bubble=('mk', 'unclear'), talk=True, notekey='unclear', d='Empty or unclear speech never becomes a question. The avatar asks again.', chat=[]),
    dict(id='video-cannot-be-loaded', label='Video cannot be loaded', m='speaking', st='Reading the answer aloud', bubble='The video is not available right now. Here is the answer in writing.', talk=True,
         d='The answer is shown as text and read aloud, with a short message. The customer is never left without an answer.', chat=[U(Q_TYRE), Bo('approved', A_TYRE, 'Safety tip 2', 0, 'The video is not available right now, so here is the answer in writing.')]),
    dict(id='no-connection', label='No connection', m='idle', st='Ready for your question', bubble='I cannot reach the internet. Your question is saved. Please check your connection and try again.', talk=True, offer='retry', d='The question is kept. A Try again button sends it again.', chat=[U(Q_TYRE)]),
    dict(id='too-slow-after-about-30-seconds', label='Too slow (after about 30 seconds)', m='thinking', st='Thinking...', bubble=('mk', 'tooSlow'), talk=True, offer='retry', d='The avatar apologises and offers Try again or Cancel.', chat=[U(Q_TYRE)]),
    dict(id='voice-time-almost-over', label='Voice time almost over', m='idle', st='Ready for your question', bubble='About 30 seconds of voice time are left. You can go on by typing, or start a new chat.', talk=True, voice='0:30',
         d='A 5-minute voice conversation (a tenant setting). At zero the microphone is switched off; typing still works.', chat=[]),
    dict(id='nothing-heard-or-empty-text', label='Nothing heard, or empty text', m='idle', st='Ready for your question', bubble=('mk', 'silent'), talk=True, notekey='silent',
         d='The microphone heard nothing, or the customer sent a blank text box. Nothing is sent as a question and the microphone returns to ready.', chat=[]),
    dict(id='another-language-or-unreadable', label='Another language, or unreadable', m='idle', st='Ready for your question', bubble=('mk', 'lang'), talk=True, notekey='lang',
         d='The words are not English or Hindi, or are not words at all. The avatar asks again and names the languages it understands.', chat=[]),
    dict(id='typed-question-too-long', label='Typed question too long', m='idle', st='Ready for your question', bubble=('mk', 'tooLongText'), talk=True, counter=300,
         d='The text box stops at the limit (300 characters, a tenant setting) and shows "300 of 300 characters". Pasted text is cut at the limit and the customer is told.', chat=[]),
    dict(id='spoken-question-too-long', label='Spoken question too long', m='idle', st='Ready for your question', bubble=('mk', 'tooLongVoice'), talk=True, notekey='tooLongVoice',
         d='Listening stops after the limit (30 seconds, a tenant setting). The avatar asks for a shorter question; nothing is sent.', chat=[]),
    dict(id='spoken-question-outside-the-guardrails', label='Spoken question outside the guardrails', m='speaking', st='Reading the answer aloud', bubble=('mk', 'guard'), talk=True, refs='K-D17 (CQ-16)',
         d='The speech is turned into text first, shown in the transcript as the customer\'s question ("Who won the cricket match yesterday?"), and checked like typed text. It is declined and never reaches the language model. The audio is not kept.', chat=[U(Q_CRIC, True), Bo('guard', '', textkey='guard')]),
    dict(id='outside-questions-again-and-again', label='Outside questions again and again', m='speaking', st='Reading the answer aloud', bubble=('mk', 'guardRepeat'), talk=True, refs='K-D17 (CQ-16)',
         d='After two outside questions in a row (a tenant setting) the avatar stops repeating the refusal and gives examples of what it can help with, shown as tappable questions.',
         chat=[U(Q_CRIC), Bo('guard', '', textkey='guard'), U('Tell me a joke'), Bo('guard', '', textkey='guardRepeat')], examples=['Which helmet should I buy?', 'How do I check my brakes?', 'How often should I check tyre pressure?']),
    dict(id='rude-or-unsafe-wording', label='Rude or unsafe wording', m='speaking', st='Reading the answer aloud', bubble=('mk', 'abuse'), talk=True,
         d='A calm reply that never repeats the words. After three in one session (a tenant setting) the avatar says "Let us get back to road safety" and shows the suggested questions again. Typed and spoken are handled the same way.', chat=[U('You are stupid'), Bo('guard', '', textkey='abuse')]),
    dict(id='needs-a-person', label='Needs a person', m='speaking', st='Reading the answer aloud', bubble=('mk', 'person'), talk=True,
         d='A complaint, payment, refund or certificate problem is not a road-safety question. The avatar points to the dealer or support contact the tenant has set.', chat=[U('My payment failed and I want a refund'), Bo('person', '', textkey='person')]),
    dict(id='no-microphone-on-the-device', label='No microphone on the device', m='idle', st='Ready for your question', bubble=('mk', 'noMic'), talk=True, mic='nomic', notekey='noMic',
         d='The microphone button is greyed and the text box stays ready. Different from state 11, where the microphone exists but is blocked.', chat=[]),
]
for _i, _s in enumerate(S):
    _s['n'] = _i + 1

TAGS = {'approved': ('Approved answer', 'ok'), 'llm': ('Agent response', 'warn'), 'guard': ('Only road safety', 'mute'), 'person': ('Ask your dealer', 'mute')}
TAGS_HI = {'Approved answer': 'मंज़ूर उत्तर', 'Only road safety': 'केवल सड़क सुरक्षा', 'Ask your dealer': 'अपने डीलर से पूछें'}
# the tag of a decline shown for price (not drawn as a state of its own) would be "Ask the salesperson"; the abuse reply uses "Only road safety" as in the wireframe
FAQ_CHIPS = ['Which helmet should I buy?', 'Can my child sit in front?', 'How often should I check tyre pressure?', 'How do I check my brakes?']


def bubble_html(c, jump=True):
    if c[0] == 'u':
        mic = f'<span class="cb-mic-in">{K("mic", 13)}</span>' if c[2] else ''
        return f'<div class="cx-bubble me cb-me">{mic}{E(c[1])}</div>'
    _, kind, text, src, dur, note, tk = c
    lab, tone = TAGS[kind]
    labh = f' data-hi="{E(TAGS_HI[lab])}"' if lab in TAGS_HI else ''
    body = msg(tk) if tk else E(text)
    s = ''
    if src:
        s = (f'<div class="cb-src">Written from approved content: {E(src)}. Checked later by the safety team.</div>' if kind == 'llm' else f'<div class="cb-src">From: {E(src)}</div>')
    w = f'<a class="cb-watch" href="#" onclick="HF.state(\'answer-video-playing\');return false">{K("playc", 16)}Watch again ({fmt(dur)})</a>' if dur and jump else (f'<span class="cb-watch">{K("playc", 16)}Watch again ({fmt(dur)})</span>' if dur else '')
    n = f'<div class="cb-warn-note">{E(note)}</div>' if note else ''
    return f'<div class="cx-bubble cb-bot"><span class="cx-pill {tone}"{labh}>{lab}</span><div class="cb-text">{body}</div>{s}{w}{n}</div>'


def window_view(s):
    """(body html, action html) of the avatar window for state spec s."""
    voice = (f'<span class="cb-timer{" warn" if s.get("voice") else ""}" title="Voice conversation time left">{K("timer", 13)}{s["voice"]}</span>' if s.get('voice') else '')
    top = (f'<div class="cb-top"><span class="cb-mini"><span class="cx-avatar sm">M</span></span><div class="g"><b>Mitra <small>· AI assistant</small></b><small>Guide and transcript</small></div>{voice}'
           f'<button type="button" class="cx-iconbtn" aria-label="Sound on" aria-pressed="true">{K("volume", 21)}</button>'
           f'<button type="button" class="cb-newchat">{K("plus", 16)}New chat</button>'
           f'<a class="cx-iconbtn" href="{L(5)}" aria-label="Close">{K("x", 22)}</a></div>')
    chips = ''.join(f'<button type="button" class="cx-chip" onclick="HF.state(\'thinking-after-about-3-seconds\')">{E(q)}</button>' for q in FAQ_CHIPS)
    chips += f'<button type="button" class="cx-chip more">{K("list", 16)}More questions (20)</button>'
    ch = ''
    if not s['chat']:
        ch = ('<div class="cx-bubble cb-bot"><span class="cx-pill">Welcome</span><div class="cb-text">Your one-minute safety check. Walk around your motorcycle. Check tyre condition and pressure, test both brakes, check lights and indicators.</div></div>'
              '<p class="cx-note" style="font-size:14px">Tap a suggested question or use the microphone. Your questions and the answers will appear here.</p>')
    ch += ''.join(bubble_html(c) for c in s['chat'])
    if s.get('related'):
        ch += '<div><div class="cx-eyebrow" style="text-transform:none;letter-spacing:0">Related questions</div><div class="cx-chips">' + ''.join(f'<button type="button" class="cx-chip sm">{E(q)}</button>' for q in s['related']) + '</div></div>'
    if s.get('examples'):
        ch += '<div class="cx-chips">' + ''.join(f'<button type="button" class="cx-chip sm" onclick="HF.state(\'thinking-after-about-3-seconds\')">{E(q)}</button>' for q in s['examples']) + '</div>'
    if s.get('offer') == 'text':
        ch += '<button type="button" class="cx-btn sec cb-small">Read the answer as text</button>'
    if s.get('offer') == 'retry':
        ch += '<div class="cb-pair"><button type="button" class="cx-btn cb-small">Try again</button><button type="button" class="cx-btn sec cb-small">Cancel</button></div>'
    notes = ''
    if s.get('notekey'):
        bad = s['notekey'] in ('micBlocked', 'noMic')
        notes = f'<div class="cb-micnote{" warn" if bad else ""}" role="status">{K("micoff" if bad else "ear", 18)}<span>{msg(s["notekey"])}</span></div>'
    mic = s.get('mic', '')
    micbtn = {'listen': f'<button type="button" class="cb-mic on" aria-label="Stop listening" aria-pressed="true">{K("stop", 22)}</button>',
              'blocked': f'<button type="button" class="cb-mic off" aria-label="Microphone blocked">{K("micoff", 22)}</button>',
              'nomic': f'<button type="button" class="cb-mic off" aria-label="No microphone" disabled>{K("mic", 22)}</button>'}.get(mic, f'<button type="button" class="cb-mic" aria-label="Speak your question">{K("mic", 22)}</button>')
    if s.get('counter'):
        val = ('How often should I check my tyre pressure, and what should I do if one tyre looks softer than the other, and is it safe to ride to the dealer like that or should I call for help first, and also ' * 3)[:s['counter']]
        field = f'<input class="cb-input" aria-label="Your question" value="{E(val)}">'
        cnt = f'<div class="cb-count" role="status">{s["counter"]} of 300 characters. Please keep your question short.</div>'
    else:
        field = f'<input class="cb-input" aria-label="Your question" placeholder="{"Listening..." if mic == "listen" else "Type your question"}">'
        cnt = ''
    bar = f'<div class="cb-bar-in">{micbtn}{field}<button type="button" class="cb-send" aria-label="Send">{K("send", 20)}</button></div>{cnt}'
    refs = f' {ref(s["refs"])}' if s.get('refs') else ''
    review = (f'<div class="cb-review"><b>State {s["n"]} of 25: {E(s["label"])}</b>{refs}<p>{E(s["d"])}</p>'
              f'<a class="cx-link" href="{L(47)}">See every state on one page (WF-47)</a></div>')
    body = f'<div class="cb-sticky">{top}{stage(s, 250)}</div><div class="cx-chips">{chips}</div><div class="cb-chat" aria-live="polite">{ch}</div>{notes}{review}'
    return body, bar


# ---------------------------------------------------------------- certificate
def qr(size=84):
    n, c = 9, size / 9
    cells = ''
    for i in range(n):
        for j in range(n):
            finder = (i < 3 and j < 3) or (i < 3 and j > 5) or (i > 5 and j < 3)
            if finder or (i * 7 + j * 13 + i * j) % 3 == 0:
                cells += f'<rect x="{j * c:.2f}" y="{i * c:.2f}" width="{c:.2f}" height="{c:.2f}" fill="#101112"/>'
    return (f'<div class="cb-qr"><svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" role="img" aria-label="QR code placeholder">{cells}</svg><span>QR placeholder</span></div>')


def cert(name='Amit Verma', name_hi='अमित वर्मा', compact=True):
    return (f'<div class="cb-cert{" compact" if compact else ""}"><span class="cb-cert-logo"><span class="cx-logo-mark">H</span><span class="cx-logo-text"><b>Suraksha Mitra</b><small>Hero MotoCorp</small></span></span>'
            f'<div class="cb-cert-k" data-hi="प्रमाणपत्र">Certificate</div><div class="cb-cert-t" data-hi="सुरक्षा के लिए तैयार">Safety Ready</div>'
            f'<div class="cb-cert-s" data-hi="यह प्रमाणित किया जाता है कि">This certifies that</div><div class="cb-cert-n" data-hi="{E(name_hi)}">{E(name)}</div>'
            f'<div class="cb-cert-s" data-hi="ने सुरक्षा मित्र सड़क सुरक्षा कार्यक्रम पूरा किया और प्रश्नोत्तरी पास की है।">has completed the Suraksha Mitra road-safety programme and passed the quiz.</div>'
            f'<div class="cb-cert-row"><div class="cb-cert-f"><div><span data-hi="तारीख़">Date</span>: <b data-hi="{ISSUED_HI}">{ISSUED}</b></div><div><span data-hi="क्रम संख्या">Serial no.</span>: <b>{SERIAL}</b></div><div><span data-hi="जारीकर्ता">Issued by</span>: <b>Hero MotoCorp</b></div></div>{qr(76 if compact else 96)}</div>'
            f'<div class="cb-cert-x">Sample content: the wording and layout are placeholders until Hero approves them.</div></div>')


JS_TOAST = "function T(t,b){HF.toast('info',t,b||'');}"
