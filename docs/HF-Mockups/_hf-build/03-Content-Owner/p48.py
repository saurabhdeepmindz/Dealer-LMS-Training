from cntkit import *

# WF-48 Answer videos.
V = [('Which helmet should I buy?', 'A-04', 'Frequently asked', 'Helmets', 'English', 42, 'Published', 1), ('Can my child sit in front?', 'A-05', 'Frequently asked', 'Family and children', 'English', 38, 'Published', 1),
     ('How often should I check tyre pressure?', 'A-02', 'Frequently asked', 'Tyres and brakes', 'English', 45, 'Published', 1), ('Is it safe to ride without a helmet?', 'A-07', 'Frequently asked', 'Helmets', 'English', 36, 'Published', 1),
     ('What does the amber ABS light mean?', 'A-08', 'Frequently asked', 'Your bike', 'English', 40, 'Published', 1), ('How do I brake safely on a gravel road?', 'A-09', 'Frequently asked', 'Weather and night', 'English', 52, 'Published', 1),
     ('How do I check my brakes?', 'A-06', 'Frequently asked', 'Tyres and brakes', 'English', 41, 'In review', 0), ('Which helmet should I buy? (Hindi)', 'A-04', 'Frequently asked', 'Helmets', 'Hindi', 44, 'Draft', 0),
     ('Why does my bike skid in the rain?', 'A-03', 'Frequently asked', 'Weather and night', 'English', 55, 'Draft', 0), ('Night riding tips', '', 'Frequently asked', 'Weather and night', 'English', 48, 'Draft', 0),
     ('Walk round your Splendor+', '', 'Education', '', 'English', 58, 'Published', 0), ('Know your bike: tyres and brakes', '', 'Education', '', 'English', 60, 'Published', 0)]
TOPICS = ['All topics', 'Helmets', 'Family and children', 'Tyres and brakes', 'Weather and night', 'Your bike', 'Rules and papers']
CATS = ['Frequently asked', 'Awareness', 'Education', 'Assessment']
ANS = ['', 'A-02 How do I check my tyre pressure?', 'A-03 Why does my bike skid in the rain?', 'A-04 Which helmet should I buy?', 'A-05 Can my child sit in front?', 'A-06 How do I check my brakes?']
_n = [0]


def uid(p):
    _n[0] += 1
    return f'{p}{_n[0]}'


def vrows(vs):
    out = ''
    for t, a, c, tp, lg, ln, s, sug in vs:
        out += (f'<tr><td><span class="cnt-vt"><span class="cnt-thumb">{ic("eye")}</span><span>{t}</span></span></td><td>{"<span class=mono>" + a + "</span>" if a else (badge("Not linked", "b-warning") if c == "Frequently asked" else "-")}</td>'
                f'<td>{c}</td><td>{tp or "-"}</td><td>{lg}</td><td class="num">{ln} s</td><td>{status(s)}</td>'
                f'<td><label class="check"><input type="checkbox"{" checked" if sug else ""} data-sug="{E(t)}" data-ok="{int(bool(a) and s == "Published")}" aria-label="Show first: {E(t)}"></label></td>'
                f'<td class="act">{toast_btn("Preview", "info", "Preview", "The video plays here with subtitles on.", icon="eye")}'
                f'{toast_btn("Retire" if s == "Published" else "Publish", "success" if s != "Published" else "info", "Retired" if s == "Published" else "Published", "The avatar no longer uses it." if s == "Published" else "Link it to an approved answer first if it is not linked.")}</td></tr>')
    return out


HEAD = ['Video', 'Answer', 'Category', 'Topic', 'Language', 'num:Length', 'Status', 'Show first', 'act:']


def vtbl(vs):
    th = ''.join(f'<th{" class=num" if h.startswith("num:") else " class=act" if h.startswith("act:") else ""}>{h.split(":", 1)[1] if ":" in h else h}</th>' for h in HEAD)
    return f'<div class="table-wrap"><table class="tbl"><thead><tr>{th}</tr></thead><tbody>{vrows(vs)}</tbody></table></div>'


def sugcard(vs):
    sg = [v for v in vs if v[7]]
    if not sg:
        return card('Shown first in the avatar window (up to 8)', empty('eye', 'No suggested questions yet', 'Switch one on in the table below.'))
    body = '<div style="display:grid;gap:6px">' + ''.join(f'<div class="cnt-seq"><span class="n">{i + 1}</span><span class="t">{v[0]}</span>{toast_btn("Up", "info", "Order changed") if i else ""}{toast_btn("Down", "info", "Order changed") if i < len(sg) - 1 else ""}</div>' for i, v in enumerate(sg)) + '</div>'
    return card('Shown first in the avatar window (up to 8)', body, sub='Published videos linked to an approved answer, in this order. Every other published question stays under More questions, with search and topics (C-D9: one video for each of 6 to 8 suggested questions at launch).')


def bar():
    return toolbar(search(uid('s'), 'Search title or answer'), fsel(uid('c'), ['All categories'] + CATS, None, 'Category'), fsel(uid('t'), TOPICS, None, 'Topic'), fsel(uid('l'), ['All languages', 'English', 'Hindi'], None, 'Language'),
                   fsel(uid('u'), ['All statuses', 'Draft', 'In review', 'Published', 'No linked answer'], None, 'Status'))


def stats(vs):
    return tiles(kpi('Videos', str(len(vs)), 'English and Hindi', 'eye'), kpi('Published', str(sum(1 for v in vs if v[6] == 'Published')), 'Used by the avatar', 'checkC', 'ok'),
                 kpi('Shown first', str(sum(v[7] for v in vs)), 'Up to 8; the rest under More questions', 'star'), kpi('FAQ videos not linked', str(sum(1 for v in vs if not v[1] and v[2] == 'Frequently asked')), 'Link before publishing', 'alert', 'warn'))


NOTE = alert('info', 'Videos are recorded outside the platform', 'Hero or Deepmindz produces them offline, English first and Hindi when the texts arrive (C-D9). None is made while a customer waits. Upload here, link each to an approved answer, then publish.')


def prog(name, pct, txt):
    return f'<div class="cnt-seq"><span class="t"><span class="mono">{name}</span><br><span class="cnt-tag">{txt}</span></span><div class="cnt-bar" role="progressbar" aria-valuenow="{pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:{pct}%"></i></div><span class="mono">{pct}%</span></div>'


def body(vs, extra=''):
    return stats(vs) + NOTE + '<div style="height:16px"></div>' + extra + sugcard(vs) + card('Videos', bar() + vtbl(vs), pad=False)


acts = btn('Upload many files', 'btn-neutral', 'upload', 'data-open=bulkD', False) + btn('Upload one video', 'btn-primary', 'plus', 'data-open=oneD', False)
up_card = card('Upload in progress', '<div style="display:grid;gap:8px">' + prog('helmet-which-to-buy_en.mp4', 100, 'Done, checking') + prog('child-sit-in-front_hi.mp4', 62, 'Uploading, 7 MB of 11 MB') +
               prog('tyre-pressure_en.mp4', 18, 'Uploading, 2 MB of 11 MB') + prog('night-riding-tips_en.mp4', 0, 'Waiting') + '</div>'
               '<p class="help" style="margin-top:12px">Keep this page open until every file is done. Files that pass the check are loaded as drafts.</p>',
               right=btn('Cancel upload', 'btn-neutral', '', 'data-toast="info|Upload cancelled|Files already done stay as drafts."'))
main = crumbs('Content', 'Answer videos') + head('Answer videos', 'The recorded answer videos, one by one or in bulk, and the suggested questions of the avatar window.', acts) + views(**{
    'main': body(V),
    'no-videos-yet': stats([]) + NOTE + '<div style="height:16px"></div>' + sugcard([]) + card('Videos', empty('eye', 'No videos yet', 'Upload the first answer video, or many files at once. Videos are recorded outside the platform (C-D9).',
        '<span style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">' + btn('Upload one video', 'btn-primary', 'plus', 'data-open=oneD') + btn('Upload many files', 'btn-neutral', 'upload', 'data-open=bulkD') + '</span>'), pad=False),
    'upload-in-progress': body(V, up_card),
    'file-refused': body(V)})
BULK = [('helmet-which-to-buy_en.mp4', 'ok', 'Matched to answer A-04, English, 42 s'), ('child-sit-in-front_hi.mp4', 'ok', 'Matched to answer A-05, Hindi, 38 s'), ('tyre-pressure_en.mp4', 'ok', 'Matched to answer A-02, English, 45 s'),
        ('night-riding-tips_en.mp4', 'warn', 'No approved answer with this name. It is loaded as an unlinked draft and cannot be used by the avatar until it is linked.'),
        ('brake-check_en.mov', 'bad', 'File type .mov is not accepted. Use .mp4.'), ('rain-skid_en.mp4', 'bad', 'The file is larger than 200 MB.')]
rep = '<div class="cnt-rep">' + ''.join(f'<div class="{t}">{ic({"ok": "checkC", "warn": "alert", "bad": "alertC"}[t])}<span class="mono">{n}<small style="font-family:var(--font-body)">{m}</small></span></div>' for n, t, m in BULK) + '</div>'
bulk = drawer('bulkD', 'Upload many files', '<div style="display:grid;gap:16px"><p class="muted" style="margin:0">Every file is checked before anything is saved. Name each file after its answer and language, for example helmet-which-to-buy_en.mp4. Accepted: .mp4, up to 200 MB.</p>'
              + sel('bk', 'What are you uploading', ['Answer videos', 'Documents (PDF, spreadsheet)'], 'Answer videos') +
              f'<div class="dz">{ic("upload")}<b>Choose files or a folder</b><span>or drop them here</span></div>'
              '<div><b id="rptT">Check report: 3 ready, 1 to link later, 2 refused</b></div>' + rep + '</div>',
              '<button class="btn btn-neutral" type="button" data-close="bulkD">Cancel</button><button class="btn btn-primary" type="button" id="bulkGo">Load accepted files as drafts</button>')
one = drawer('oneD', 'Upload one video', '<form id="oneF" onsubmit="return false" novalidate style="display:grid;gap:16px"><p class="muted" style="margin:0">Saved as a draft until it is reviewed and published.</p>'
             f'<div class="dz">{ic("upload")}<b>Choose a video</b><span>.mp4, up to 200 MB</span></div>' + fld('vt', 'Title', '', True, '', 'input') + sel('vc', 'Category', CATS, 'Frequently asked') + sel('vp', 'Topic (groups the question under More questions)', TOPICS[1:]) +
             sel('vl', 'Language', ['English', 'Hindi'], 'English') + sel('va', 'Approved answer it explains', ANS) + '</form>',
             '<button class="btn btn-neutral" type="button" data-close="oneD">Cancel</button><button class="btn btn-primary" type="button" id="oneGo">Upload</button>')
js = COMMON_JS + r"""
$('oneGo').onclick = function () { if (!A.validate($('oneF'))) return; A.close('oneD'); A.toast('success', 'Video uploaded as a draft'); };
$('bulkGo').onclick = function () { A.close('bulkD'); A.toast('success', '4 files loaded as drafts', '2 were refused.'); };
document.addEventListener('change', function (e) {
  var c = e.target.closest('[data-sug]'); if (!c || !c.checked) return;
  if (c.dataset.ok !== '1') { c.checked = false; A.toast('danger', 'Only published videos linked to an approved answer can be shown first'); return; }
  A.toast('success', 'Added to the first list', 'Up to 8 questions can be shown first.');
});
window.onState = function (s) { };
"""
page('HF-CNT-48-answer-videos.html', 'Answer videos', 'videos', sid('48'), 'wf-48-answer-videos.html',
     states(('main', 'Main view'), ('no-videos-yet', 'No videos yet'), ('upload-in-progress', 'Upload in progress'), ('file-refused', 'File refused', 'file-refused', 'bulkD')), main, bulk + one, js,
     desc='The recorded answer videos, one by one or in bulk, and the suggested questions of the avatar window.')
