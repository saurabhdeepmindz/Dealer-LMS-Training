from hfkit import *
from cb import *

# WF-49 How the screens grow: suggested questions (4 to 400) and learning stages (3 to 15). K-D2: only lesson tips and quiz questions are driven by data; this page shows how the layout copes if lists grow.
def seg(id_, opts, on):
    return f'<div class="cb-seg {id_}" role="group">' + ''.join(f'<button type="button" class="{"on" if o == on else ""}" aria-pressed="{str(o == on).lower()}">{o}</button>' for o in opts) + '</div>'


def qsec():
    return ('<section style="display:flex;flex-direction:column;gap:12px"><h2 class="cx-title" style="font-size:20px">1. Suggested questions in the avatar window</h2>'
            f'<div class="cb-ctl-row"><span>Questions in the list</span>{seg("sq", [4, 10, 30, 100, 400], 30)}<span>Screen</span>{seg("sd", ["Phone", "Kiosk or computer"], "Phone")}</div>'
            '<p class="cx-note" data-k="qtxt" style="font-size:14px"></p><div class="cb-frame" data-k="qframe"><div class="cx-chips" data-k="qchips"></div><div data-k="qmore"></div></div></section>')


def ssec():
    return ('<section style="display:flex;flex-direction:column;gap:12px"><h2 class="cx-title" style="font-size:20px">2. Learning stages on the home screen</h2>'
            f'<div class="cb-ctl-row"><span>Stages in the programme</span>{seg("ss", [3, 6, 10, 15], 6)}</div>'
            '<p class="cx-note" data-k="stxt" style="font-size:14px"></p><div class="cb-frame" data-k="sframe" style="width:360px"><div class="cb-stack" data-k="slist"></div></div></section>')


intro = (f'<h1 class="cx-title">How the screens grow</h1><p class="cx-sub" style="font-size:15px">A review page. The number of suggested questions and the number of learning stages are not fixed. Change the numbers to see what the customer would see. Nothing here scrolls sideways.</p>'
         f'<p class="cx-note">K-D2 assumes only lesson tips and quiz questions are driven by data; this page shows how the layout copes if the other lists grow {ref("K-D2")}</p>')
both = (intro + qsec() + ssec(), '')
js = r"""
var BASE = [['Which helmet should I buy?','Helmets'],['Can my child sit in front?','Family and children'],['How often should I check tyre pressure?','Tyres and brakes'],['How do I check my brakes?','Tyres and brakes'],
['How do I know my helmet still fits?','Helmets'],['When should I replace my helmet?','Helmets'],['What is the right way to carry a child?','Family and children'],['Is it safe to carry luggage on a bike?','Your bike'],
['How do I ride safely in the rain?','Weather and night'],['How do I ride safely at night?','Weather and night'],['What does the red warning light mean?','Your bike'],['How often should I service my bike?','Your bike'],
['What papers must I carry?','Rules and papers'],['What is the fine for no helmet?','Rules and papers'],['Why does my bike skid when I brake hard?','Tyres and brakes'],['How deep should the tyre tread be?','Tyres and brakes'],
['How do I use both brakes together?','Tyres and brakes'],['Is a half helmet enough?','Helmets'],['Can two adults and a child ride together?','Family and children'],['How do I ride on a ghat road?','Weather and night'],
['What should I check before a long ride?','Your bike'],['What does the ABS light mean?','Your bike'],['What is the speed limit near a school?','Rules and papers'],['How do I overtake safely?','Rules and papers']];
var TOP = ['Helmets','Family and children','Tyres and brakes','Weather and night','Your bike','Rules and papers'];
function genFaqs(n){var a=BASE.slice(0,n).map(function(x){return {q:x[0],t:x[1]};});for(var k=a.length+1;a.length<n;k++)a.push({q:'Sample road-safety question '+k+'?',t:TOP[k%TOP.length]});return a;}
var NM = ['Awareness','Education','Assessment','Hazard perception','Vehicle care','Family safety','Night riding','Riding in rain','Rules and papers','Refresher'];
function V(q){return document.querySelector('[data-view]:not([hidden]) '+q);}
function VA(q){return document.querySelectorAll('[data-view]:not([hidden]) '+q);}
var st = {nq:30, dev:'Phone', ns:6, open:false, q:'', topic:'All topics', shown:6, showDone:false, showAll:false};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function drawQ(){
  if(!V('[data-k=qchips]'))return;
  var phone = st.dev==='Phone', first = phone?4:6, f = genFaqs(st.nq), rest = Math.max(0, f.length-first);
  VA('[data-k=qframe]').forEach(function(fr){fr.style.width = phone?'360px':'100%';});
  VA('[data-k=qtxt]').forEach(function(t){t.textContent = 'The first '+Math.min(first,st.nq)+' are shown as buttons that wrap onto new lines.'+(st.nq>first?' The other '+(st.nq-first)+' are one tap away under "More questions", with a search box'+(st.nq>6?' and topics':'')+'.':' With so few, no "More questions" button is needed.')+' Typing in the question box also suggests matching questions.';});
  var h = f.slice(0,first).map(function(x){return '<button type="button" class="cx-chip">'+esc(x.q)+'</button>';}).join('');
  if (rest>0) h += '<button type="button" class="cx-chip more qtoggle">'+(st.open?'Hide questions':'More questions ('+rest+')')+'</button>';
  V('[data-k=qchips]').innerHTML = h;
  var m = '';
  if (st.open && rest>0){
    var topics = ['All topics'].concat(f.map(function(x){return x.t;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
    var list = f.filter(function(x){return (st.topic==='All topics'||x.t===st.topic)&&(!st.q.trim()||x.q.toLowerCase().indexOf(st.q.trim().toLowerCase())>=0);});
    m = '<div class="cb-more"><label class="s"><input class="qsearch" placeholder="Search '+f.length+' questions" aria-label="Search the questions" value="'+esc(st.q)+'"></label>'+
      (topics.length>1?'<div class="cb-topics" class="qtopics">'+topics.map(function(t){return '<button type="button" class="'+(t===st.topic?'on':'')+'">'+esc(t)+'</button>';}).join('')+'</div>':'')+
      '<div style="max-height:300px;overflow:auto">'+list.slice(0,st.shown).map(function(x){return '<div class="li"><span>'+esc(x.q)+'</span><span>'+esc(x.t)+'</span></div>';}).join('')+(list.length===0?'<p class="cx-note">No question matches. Type your question in the box and I will try to answer it.</p>':'')+'</div>'+
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span class="cx-note">Showing '+Math.min(st.shown,list.length)+' of '+list.length+'</span>'+(list.length>st.shown?'<button type="button" class="cx-chip sm qmoreb" >Show 8 more</button>':'')+'</div></div>';
  }
  V('[data-k=qmore]').innerHTML = m;
}
function drawS(){
  if(!V('[data-k=slist]'))return;
  var n = st.ns, doneN = n>3?2:0, stg = [];
  for (var i=0;i<n;i++) stg.push({n:i+1,name:i<NM.length?NM[i]:'Stage '+(i+1),parts:2+(i%2),state:i<doneN?'done':i===doneN?'open':'locked'});
  V('[data-k=stxt]').textContent = (n<=4?'Up to four stages are shown as cards, as on the home screen today.':'More than four: the next stage is shown in full, finished stages are folded into one line, and the stages after it are short rows (three at first, the rest under "Show all").')+' The names (Awareness, Education, Assessment) are only the first three.';
  function card(s){var lk=s.state==='locked';return '<div class="cx-stage'+(lk?' locked':'')+(s.state==='done'?' done':'')+'"><span class="cx-avatar sm" style="background:'+(s.state==='done'?'var(--success-default)':lk?'var(--neutral-200);color:var(--text-muted)':'var(--primary-500)')+'">'+(s.state==='done'?'&#10003;':s.n)+'</span><span class="g"><b>'+esc(s.name)+'</b><small>'+s.parts+' parts</small></span>'+(lk?'&#128274;':'&rsaquo;')+'</div>';}
  function row(s){return '<div class="cx-stage-row"><span class="n'+(s.state==='done'?' ok':'')+'">'+(s.state==='done'?'&#10003;':s.n)+'</span><span class="g">'+esc(s.name)+'</span><small>'+s.parts+' parts</small>'+(s.state==='locked'?'&#128274;':'')+'</div>';}
  var h = '';
  if (n<=4) h = stg.map(card).join('');
  else {
    var d = stg.filter(function(s){return s.state==='done';}), c = stg.filter(function(s){return s.state==='open';})[0], x = stg.filter(function(s){return s.state==='locked';});
    if (d.length) h += '<div><button type="button" class="cx-link sdone">'+(st.showDone?'&#9662; ':'&#9656; ')+'Completed stages ('+d.length+' of '+n+')</button>'+(st.showDone?'<div class="cb-stack">'+d.map(row).join('')+'</div>':'')+'</div>';
    if (c) h += '<div><div class="cx-eyebrow">Your next stage</div>'+card(c)+'</div>';
    if (x.length) h += '<div><div class="cx-eyebrow">Coming up ('+x.length+')</div><div class="cb-stack">'+(st.showAll?x:x.slice(0,3)).map(row).join('')+'</div>'+(x.length>3?'<button type="button" class="cx-link sall">'+(st.showAll?'Show fewer':'Show all '+x.length+' coming up')+'</button>':'')+'</div>';
  }
  V('[data-k=slist]').innerHTML = h;
}
function setSeg(id, val){VA('.'+id+' button').forEach(function(b){b.classList.toggle('on', b.textContent==String(val));b.setAttribute('aria-pressed', b.textContent==String(val));});}
document.addEventListener('click', function(e){
  var b = e.target.closest('.sq button'); if (b){st.nq=+b.textContent;st.open=false;st.q='';st.topic='All topics';st.shown=6;setSeg('sq',st.nq);drawQ();return;}
  b = e.target.closest('.sd button'); if (b){st.dev=b.textContent;st.open=false;setSeg('sd',st.dev);drawQ();return;}
  b = e.target.closest('.ss button'); if (b){st.ns=+b.textContent;st.showDone=false;st.showAll=false;setSeg('ss',st.ns);drawS();return;}
  if (e.target.closest('.qtoggle')){st.open=!st.open;st.shown=6;drawQ();return;}
  if (e.target.closest('.qmoreb')){st.shown+=8;drawQ();return;}
  b = e.target.closest('.qtopics button'); if (b){st.topic=b.textContent;st.shown=6;drawQ();return;}
  if (e.target.closest('.sdone')){st.showDone=!st.showDone;drawS();return;}
  if (e.target.closest('.sall')){st.showAll=!st.showAll;drawS();return;}
});
document.addEventListener('input', function(e){ if (e.target.classList.contains('qsearch')){st.q=e.target.value;st.shown=6;var p=e.target.selectionStart;drawQ();var i=V('.qsearch');i.focus();i.setSelectionRange(p,p);} });
"""
# the three views share one working page: the controls are live, so each state is the same controls set up for that part
js += r"""
var ST0 = {main:[30,6], 's-4-10-30-100-and-400-questions':[100,6], 's-3-6-10-and-15-stages':[30,15]};
(function () { var o = window.onState; window.onState = function (s, v) { if (o) o(s, v); var p = ST0[s]; if (!p) return;
  st.nq = p[0]; st.ns = p[1]; st.open = false; st.showDone = false; st.showAll = false; setSeg('sq', st.nq); setSeg('ss', st.ns); drawQ(); drawS(); }; })();
drawQ(); drawS();
"""
qonly = (intro + qsec(), '')
sonly = (intro + ssec(), '')
cxpage(49, 'How the screens grow: more questions and more stages', 'how-the-scre', 'wf-49-how-the-screens-grow-more-questions-and-more.html',
       [('main', 'Main view', *both), ('s-4-10-30-100-and-400-questions', '4, 10, 30, 100 and 400 questions', *qonly), ('s-3-6-10-and-15-stages', '3, 6, 10 and 15 stages', *sonly)],
       'A review page that shows the suggested questions and the learning stages with 4 to 400 questions and 3 to 15 stages.', ask=False, back=L(10), js=js)
