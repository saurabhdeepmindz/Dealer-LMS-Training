from hfkit import *
from pltdata import *

# WF-45 Models and avatar: platform default set and each tenant's mapping
OPT = dict(
    ae=['Approved answers first, language model as fallback', 'Approved answers only'],
    si=['Cloud speech to text (to be named)', 'Tenant own speech service'],
    so=['Cloud text to speech (to be named)', 'Tenant own speech service'],
    av=['Illustrated character (Mitra)', 'Licensed persona (later)'])
fields = ('<div class="form-grid">' + fld('ae', 'Answer engine', OPT['ae'][0], False, '', 'select', OPT['ae'])
          + fld('si', 'Speech to text (customer speaks)', OPT['si'][0], False, '', 'select', OPT['si'])
          + fld('so', 'Text to speech (assistant speaks)', OPT['so'][0], False, '', 'select', OPT['so'])
          + fld('av', 'Avatar', OPT['av'][0], False, 'Mitra is the avatar name for Hero MotoCorp.', 'select', OPT['av'])
          + fld('vl', 'Voice conversation length (seconds)', '300', False, 'Default 300 seconds (5 minutes). A tenant can set its own. From 30 to 1800.', 'input', type='number') + '</div>'
          '<p class="muted" style="margin:12px 0 0;font-size:var(--fs-2)">Whatever the set, the assistant answers only from the tenant\'s approved content, says it is an AI and always shows subtitles.</p>')
rows = [f'<tr><td><b>{t["name"]}</b>{note_badge(t["note"])}</td><td>{badge("Platform default", "b-neutral")}</td><td>5 min</td>'
        f'<td class="act"><button class="btn btn-neutral sm" type="button" data-open="mapD" data-tn="{t["name"]}">Change</button></td></tr>' for t in TENANTS]
actions = ('<button class="btn btn-neutral" type="button" id="disc" disabled>Discard changes</button><button class="btn btn-primary" type="button" id="sv" disabled>Save defaults</button>')
main = crumbs('Models and avatar') + head('Models and avatar', 'The set every tenant uses unless it is mapped to its own.', actions) + views(
    main='<div id="dirty" hidden>' + alert('warning', 'You have unsaved changes', 'Tenants on the default set use them only after you save.', 'alert') + '<div style="height:24px"></div></div>'
         + card('Platform default set', fields, sub='Chosen from the catalogue of engines, speech services and avatars')
         + card('Tenants', table(['Tenant', 'Models and avatar', 'Voice length', 'act:Mapping'], rows), sub='Each tenant uses the default set or its own', pad=False))
drawer_ = drawer('mapD', 'Mapping for <span id="mapN">Hero MotoCorp</span>',
                 '<p class="muted" style="margin-top:0">Takes effect from the tenant\'s next session.</p><div style="display:grid;gap:14px">'
                 + fld('mu', 'Use', 'Platform default set', False, '', 'select', ['Platform default set', "This tenant's own set"])
                 + '<div id="mdef">' + alert('info', 'Platform default set', 'Approved answers first, language model as fallback. Illustrated character (Mitra). Voice length 5 minutes unless the tenant sets its own.') + '</div>'
                 '<div id="mown" hidden>' + alert('info', 'The tenant\'s own set', 'Its own engines, speech services and avatar are picked from the catalogue and its own keys are stored in the secrets store. The pick list is not drawn in this sample.') + '</div></div>',
                 '<button class="btn btn-neutral" type="button" data-close="mapD">Cancel</button><button class="btn btn-primary" type="button" id="mapGo">Apply</button>')
js = r"""
var base = {}; ['ae', 'si', 'so', 'av', 'vl'].forEach(function (k) { base[k] = $(k).value; });
function dirty() { return ['ae', 'si', 'so', 'av', 'vl'].some(function (k) { return $(k).value !== base[k]; }); }
function sync() { var d = dirty(); $('dirty').hidden = !d; $('sv').disabled = !d; $('disc').disabled = !d; }
function vcheck() {
  var n = Number($('vl').value), bad = !Number.isInteger(n) || n < 30 || n > 1800, f = $('vl').closest('.field');
  f.classList.toggle('invalid', bad); if (bad) f.querySelector('.err span').textContent = 'Enter seconds from 30 to 1800.'; return !bad;
}
['ae', 'si', 'so', 'av', 'vl'].forEach(function (k) { $(k).addEventListener('input', function () { if (k === 'vl') vcheck(); sync(); }); $(k).addEventListener('change', sync); });
$('sv').onclick = function () {
  if (!vcheck()) { A.toast('danger', 'Some settings need a change'); return; }
  ['ae', 'si', 'so', 'av', 'vl'].forEach(function (k) { base[k] = $(k).value; }); sync(); A.toast('success', 'Platform defaults saved', 'Tenants on the default set use them from their next session.');
};
$('disc').onclick = function () { ['ae', 'si', 'so', 'av', 'vl'].forEach(function (k) { $(k).value = base[k]; }); vcheck(); sync(); };
document.addEventListener('click', function (e) { var b = e.target.closest('[data-tn]'); if (b) $('mapN').textContent = b.dataset.tn; });
$('mu').onchange = function () { var o = $('mu').selectedIndex === 1; $('mdef').hidden = o; $('mown').hidden = !o; };
$('mapGo').onclick = function () { A.close('mapD'); A.toast('success', $('mapN').textContent + ' now uses ' + ($('mu').selectedIndex === 1 ? 'its own set.' : 'the platform default set.')); };
window.onState = function (s, v) {
  if (s === 'main' || s === 'mapping') { $('disc').click(); }
  if (s === 'unsaved-changes') { $('disc').click(); $('ae').value = OPT1; $('ae').dispatchEvent(new Event('change')); }
  if (s === 'voice-length-out-of-range') { $('disc').click(); $('vl').value = '20'; $('vl').dispatchEvent(new Event('input')); }
};
var OPT1 = 'Approved answers only';
"""
page(MODELS_PG, 'Models and avatar', 'models', sid('45'), 'wf-45-models-and-avatar.html',
     states(('main', 'Main view', 'main'), ('unsaved-changes', 'Unsaved changes', 'main'), ('voice-length-out-of-range', 'Voice length out of range', 'main'),
            ('mapping', 'Mapping drawer', 'main', 'mapD')), main, drawer_, js,
     desc="The platform default set and each tenant's mapping.")
