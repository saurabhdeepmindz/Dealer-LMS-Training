from cb import *

# WF-10 Avatar conversation window: 25 states, one view each (ids and labels from the wireframe handover). Decisions K-D1 (no Ask button on this window), K-D16, K-D17.
vs = []
for s in S:
    body, bar = window_view(s)
    vs.append((s['id'], s['label'], body, bar))
js = r"""
document.querySelectorAll('.cb-mic:not(.off)').forEach(function (b) { b.addEventListener('click', function () { HF.state(b.classList.contains('on') ? 'main' : 'listening'); }); });
document.querySelectorAll('.cb-send').forEach(function (b) { b.addEventListener('click', function () {
  var i = b.parentNode.querySelector('.cb-input'); HF.state(i && i.value.trim() ? 'thinking-after-about-3-seconds' : 'nothing-heard-or-empty-text'); }); });
"""
cxpage(10, 'Avatar conversation window', 'avatar-conve', 'wf-10-avatar-conversation-window.html', vs,
       'The window with the avatar: suggested questions, microphone, answer videos, transcript and waiting messages. The Ask button is not shown on this window (K-D1).',
       ask=False, back=L(5), js=js)
