from hfkit import *
from cb import *

# WF-21 Are you still there? Idle rule: 90 s, then a 20 s notice (K-D4, FR-012). The counter really counts down in the main state.
def view(secs, red=False):
    ghost = '<div class="cb-ghost" aria-hidden="true"><i style="height:150px;border-radius:16px"></i><i style="width:80%"></i><i style="width:60%"></i><i style="height:52px;border-radius:12px"></i></div>'
    cnt = f'<div class="cb-count-n{" red" if red else ""}" aria-live="polite"><span class="cdn">{secs}</span><small data-hi=" सेकंड"> s</small></div>'
    dlg = (f'<div class="cb-scrim"><div class="cb-dlg" role="alertdialog" aria-modal="true" aria-label="Are you still there?"><h2 data-hi="क्या आप वहाँ हैं?">Are you still there?</h2>'
           f'<p data-hi="आपके विवरण सुरक्षित रखने के लिए यह सत्र जल्द ही समाप्त हो जाएगा।">This session will end soon to keep your details safe.</p>{cnt}'
           f'{btn("I am still here", L(5), hi="मैं यहीं हूँ")}{btn("Exit session", L(22), sec=True, hi="सत्र समाप्त करें")}</div></div>')
    body = (f'<h1 class="cx-title">Hazard scenarios</h1><div class="cb-over">{ghost}{dlg}</div>'
            f'<p class="cx-note">After 90 seconds without a touch this notice appears for 20 seconds, then the session ends {ref("K-D4")}</p>')
    return body, ''


js = r"""
var live = true;
(function () {
  var n = 20, t = null;
  function run() {
    clearInterval(t); n = 20; var el = document.querySelector('[data-view="main"] .cdn'); if (el) el.textContent = n;
    t = setInterval(function () { n--; if (el) el.textContent = Math.max(n, 0); if (n <= 0) { clearInterval(t); location.href = '""" + L(22) + r"""'; } }, 1000);
  }
  var o = window.onState; window.onState = function (s, v) { if (o) o(s, v); clearInterval(t); if (s === 'main') run(); };
  if (location.hash === '' || location.hash === '#main') run();
})();
"""
cxpage(21, 'Are you still there?', 'are-you-stil', 'wf-21-are-you-still-there.html',
       [('main', 'Main view', *view(20)), ('counter-in-the-last-5-seconds-red', 'Counter in the last 5 seconds (red)', *view(4, True)), ('hindi-text', 'Hindi text', *view(20))],
       'The notice that appears before an idle session ends.', ask=False, js=js)
