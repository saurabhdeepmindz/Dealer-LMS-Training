from hfkit import *
from tenhelp import *

# WF-33 Branding. T-D7: Hero supplies the certificate wording, the tenant administrator can edit it here (CQ-44).
BODY = 'This certifies that {name} has completed the {programme} road-safety programme with {tenant}.'


def ratio(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 1.05 / (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] + 0.05)


def view(k, color='#E31B22', cerr='', logo=True, warn=''):
    cls = 'field invalid' if cerr else 'field'
    shown = color if len(color) == 7 and color.startswith('#') and all(c in '0123456789abcdefABCDEF' for c in color[1:]) else '#E31B22'
    logo_slot = ('<div class="logo-slot has" data-logo>hero-logo.png</div>' if logo else '<div class="logo-slot" data-logo>No logo</div>')
    logo_help = '' if logo else alert('info', 'No logo yet', 'Customers see the first letter of the tenant name in a coloured square until a logo is added.', 'info')
    shown = color if len(color) == 7 and color.startswith('#') and all(c in '0123456789abcdefABCDEF' for c in color[1:]) else '#E31B22'
    form = (card('Names and logo', '<div class="stack">'
                 + fi('tn', 'Tenant name', 'Hero MotoCorp', type='text', name='tn') + fi('pn', 'Programme name', 'Suraksha Mitra', type='text', name='pn')
                 + '<div><span style="font-weight:600;font-size:var(--fs-2)">Logo</span><div class="row-inline" style="margin-top:6px;align-items:center">'
                 + logo_slot + '<button class="btn btn-neutral" type="button" data-logo-pick>' + ic('upload', 'sm') + (' Replace logo' if logo else ' Choose logo') + '</button>'
                 + ('<button class="btn btn-text sm" type="button" data-logo-rm>Remove</button>' if logo else '') + '</div>'
                 + '<span class="help" style="margin-top:6px">PNG or SVG with a transparent background.</span></div>' + logo_help + '</div>')
            + card('Primary colour', '<div class="stack">'
                   + f'<div class="row-inline"><div class="field" style="flex:0 0 auto"><label>Pick</label><input type="color" aria-label="Pick primary colour" data-pick value="{shown}" style="width:56px;height:42px;padding:2px;border:1px solid var(--stroke-200);border-radius:var(--radius-sm);background:var(--neutral-0)"></div>'
                   + f'<div class="{cls}" style="flex:1 1 200px;max-width:240px"><label for="col-{k}">Colour code<span class="req">*</span></label><input class="input mono" id="col-{k}" data-col value="{color}" data-rule="req"><span class="err">{ic("alertC", "sm")}<span>{cerr}</span></span></div>'
                   + (f'<span class="badge b-success" data-contrast>Contrast with white text {ratio(color):.1f}:1</span></div>' if shown == color and ratio(color) >= 4.5 else (f'<span class="badge b-danger" data-contrast>Contrast with white text {ratio(color):.1f}:1</span></div>' if shown == color else '<span class="badge b-danger" data-contrast>Not a valid colour</span></div>'))
                   + warn + '</div>')
            + card('Certificate wording', '<div class="stack">' + fi('ct', 'Certificate title', 'Safety Ready', type='text', hint='Hero supplies the wording; the tenant administrator can edit it here (T-D7).')
                   + fld('cb-' + k, 'Wording (use {name}, {programme} and {tenant})', BODY, help='Placeholders are filled in on each certificate.') + '</div>')
            + card('Language', '<div class="stack">' + sel('dl', 'Language shown first', ['English', 'Hindi'], 'English')
                   + chk('sw', 'Customers can switch between English and Hindi', True) + '</div>'))
    preview = (card('Live preview', f'<div class="stack" data-prev style="--brand:{shown}">'
                    + '<div class="phone" style="width:100%"><div class="phone-body"><div class="phone-top"><span class="mk" data-mk>' + ('' if logo else 'H') + ('<span style="font-size:10px">logo</span>' if logo else '') + '</span><div><b data-pp>Suraksha Mitra</b><small data-pt>Hero MotoCorp</small></div></div>'
                    + '<div style="font-size:var(--fs-3)">Namaste! Let us learn to ride safe together.</div><span class="cbtn">Get started</span><span class="brand-link">Link and highlight colour</span></div></div>'
                    + '<div class="cert"><div class="t" data-ct1>Hero MotoCorp</div><div class="h" data-ch>Safety Ready</div><div class="b" data-cb>This certifies that Amit Verma has completed the Suraksha Mitra road-safety programme with Hero MotoCorp.</div><div class="s">SR-2027-000123 · 11 Jan 2027</div></div></div>',
                    'Updates as you type. Customer app header, button and certificate.'))
    acts = ('<button class="btn btn-neutral" type="button" data-discard>Discard changes</button><button class="btn btn-primary" type="button" data-save>' + ic('check', 'sm') + ' Save branding</button>')
    return head('Branding', 'How the customer app looks for your programme.', acts) + f'<div class="split"><div>{form}</div><aside class="sticky-col">{preview}</aside></div>'


main = crumbs('Branding') + views(
    main=view('m'),
    invalid=view('i', color='#E31B2', cerr='Enter a colour like #E31B22: a hash sign and six letters or digits.'),
    low=view('l', color='#F2B01E', warn=alert('warning', 'Hard to read', 'White text on this colour has a contrast of <strong>' + f'{ratio("#F2B01E"):.1f}' + ':1</strong>; at least 4.5:1 is needed. Choose a darker colour. Saving is blocked until then.', 'alert')),
    nologo=view('n', logo=False))

modals = modal('disM', 'Discard changes?', '<p style="margin:0">The form goes back to the last saved branding.</p>',
               '<button class="btn btn-neutral" type="button" data-close="disM">Keep editing</button><button class="btn btn-danger" type="button" id="disGo">Discard</button>')

js = r"""
function lum(h){var c=[1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)/255}).map(function(v){return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2];}
var HEX=/^#[0-9A-Fa-f]{6}$/;
function fill(s,v){return s.replace('{name}','Amit Verma').replace('{programme}',v.pn||'...').replace('{tenant}',v.tn||'...');}
[].forEach.call(document.querySelectorAll('[data-view]'), function (v) {
  var col=v.querySelector('[data-col]'), pick=v.querySelector('[data-pick]'), badge=v.querySelector('[data-contrast]'), prev=v.querySelector('[data-prev]');
  if (!col) return;
  function upd(){
    var ok=HEX.test(col.value), r=ok?1.05/(lum(col.value)+0.05):0, f=col.closest('.field');
    if(ok) prev.style.setProperty('--brand', col.value);
    badge.className='badge '+(ok&&r>=4.5?'b-success':'b-danger'); badge.textContent= ok ? 'Contrast with white text '+r.toFixed(1)+':1' : 'Not a valid colour';
    f.classList.toggle('invalid', !ok || r<4.5);
    f.querySelector('.err span').textContent = !ok ? 'Enter a colour like #E31B22: a hash sign and six letters or digits.' : (r<4.5 ? 'Contrast is too low ('+r.toFixed(1)+':1). Choose a darker colour.' : '');
    col.dataset.ok = (ok && r>=4.5) ? '1' : '';
    var t=v.querySelector('[name=tn]').value, p=v.querySelector('[name=pn]').value;
    v.querySelector('[data-pp]').textContent=p||'Programme'; v.querySelector('[data-pt]').textContent=t||'Tenant'; v.querySelector('[data-ct1]').textContent=t||'Tenant';
    var ct=v.querySelector('#'+v.querySelector('[id^=ct-]').id), cb=v.querySelector('textarea');
    v.querySelector('[data-ch]').textContent=ct.value||'Certificate'; v.querySelector('[data-cb]').textContent=fill(cb.value,{pn:p,tn:t});
  }
  col.addEventListener('input', upd); pick.addEventListener('input', function(){col.value=pick.value.toUpperCase(); upd();});
  v.addEventListener('input', upd);
  v.querySelector('[data-save]').addEventListener('click', function(){ upd(); if(col.dataset.ok!=='1'){A.toast('danger','Please fix the highlighted fields');return;} A.toast('success','Branding saved','Customers see it the next time they open the app.'); });
  v.querySelector('[data-discard]').addEventListener('click', function(){ A.open('disM'); });
  v.querySelector('[data-logo-pick]').addEventListener('click', function(){ A.toast('info','Sample logo attached','Real upload is not part of this mock-up.'); });
});
$('disGo').onclick=function(){A.close('disM'); A.state('main'); A.toast('info','Changes discarded');};
window.onState = function (s, v) { };
"""
page('HF-TEN-33-branding.html', 'Branding', 'branding', sid('33'), 'wf-33-branding.html',
     states(('main', 'Main view'), ('invalid-colour-code', 'Invalid colour code', 'invalid'), ('low-contrast-colour', 'Low contrast colour', 'low'),
            ('no-logo', 'No logo', 'nologo')), main, modals, js,
     desc='Logo, name, primary colour and certificate wording.')
