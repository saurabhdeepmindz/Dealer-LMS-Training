"""Small helpers shared by the Tenant Administrator page modules (IA 02). Not a page."""
from hfkit import *
import itertools
_c = itertools.count(1)


def _u(id):
    return f'{id}-{next(_c)}'


def fi(id, label, val='', hint='', err='', type='number', req=True, mono=False, ph='', dis=False, name=''):
    """A text/number field with its own error text (shown when err is given) and a help line."""
    id = _u(id)
    cls = 'field invalid' if err else 'field'
    rule = ' data-rule="req"' if req else ''
    rq = '<span class="req">*</span>' if (req and label) else ''
    hp = f'<span class="help">{ic("info", "sm")}{hint}</span>' if hint else ''
    return (f'<div class="{cls}"><label for="{id}">{label}{rq}</label>'
            f'<input class="input{" mono" if mono else ""}" id="{id}" name="{name or id}" type="{type}" value="{E(str(val))}"{rule}{" disabled" if dis else ""}{" placeholder=" + chr(34) + E(ph) + chr(34) if ph else ""}>'
            f'<span class="err">{ic("alertC", "sm")}<span>{err}</span></span>{hp}</div>')


def sel(id, label, options, val='', hint='', req=False, dis=False):
    """options: list of str or (value, label)."""
    id = _u(id)
    opts = ''
    for o in options:
        v, l = (o if isinstance(o, tuple) else (o, o))
        opts += f'<option value="{E(v)}"{" selected" if v == val else ""}>{l}</option>'
    hp = f'<span class="help">{ic("info", "sm")}{hint}</span>' if hint else ''
    rq = '<span class="req">*</span>' if req else ''
    return f'<div class="field"><label for="{id}">{label}{rq}</label><select class="select" id="{id}"{" disabled" if dis else ""}>{opts}</select>{hp}</div>'


def chk(id, label, on=True, dis=False, hint=''):
    id = _u(id)
    h = f'<span class="help" style="margin-left:26px">{hint}</span>' if hint else ''
    return f'<div class="field"><label class="check" style="font-weight:500"><input type="checkbox" id="{id}"{" checked" if on else ""}{" disabled" if dis else ""}> {label}</label>{h}</div>'


def bar(pct, tone=''):
    return f'<div class="bar {tone}" role="progressbar" aria-valuenow="{pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:{min(pct, 100)}%"></i></div>'


def note(title, body=''):
    return f'<div class="note-box"><b>{title}</b>{body}</div>'


def qr(seed, size=200):
    """A sample picture that looks like a QR code (deterministic); it is not a working code."""
    n = 21
    h = 7
    for ch in seed:
        h = (h * 31 + ord(ch)) & 0xFFFFFFFF
    r = h
    cells = ''
    for y in range(n):
        for x in range(n):
            r = (r * 1103515245 + 12345) & 0xFFFFFFFF
            finder = (x < 7 and y < 7) or (x > n - 8 and y < 7) or (x < 7 and y > n - 8)
            if finder:
                a = x if x < 7 else x - (n - 7)
                b = y if y < 7 else y - (n - 7)
                on = a in (0, 6) or b in (0, 6) or (2 <= a <= 4 and 2 <= b <= 4)
            else:
                on = (r >> 16) & 1 == 1
            if on:
                cells += f'<rect x="{x}" y="{y}" width="1" height="1"/>'
    return (f'<svg class="qr" role="img" aria-label="Sample QR code for {E(seed)}" width="{size}" height="{size}" viewBox="-1 -1 {n + 2} {n + 2}">'
            f'<rect x="-1" y="-1" width="{n + 2}" height="{n + 2}" fill="#fff"/><g fill="#101112">{cells}</g></svg>')


def phone(inner, label='What the customer sees'):
    return f'<div class="phone"><div class="phone-lbl">{label}</div><div class="phone-body">{inner}</div></div>'


def skel(h=18, w='100%'):
    return f'<div class="skel" style="height:{h}px;width:{w}"></div>'


# the one dealer list used on every TEN page (25 pilot dealers in all; these are the examples)
DEALERS = [
    # name, city, code, group, customers, active
    ('Singh Motors', 'Jaipur', 'HM-RJ-0142', 'Large', 168, True),
    ('Gupta Wheels', 'Lucknow', 'HM-UP-0087', 'Large', 143, True),
    ('Patel Auto', 'Surat', 'HM-GJ-0063', 'Large', 131, True),
    ('Reddy Hero', 'Hyderabad', 'HM-TG-0031', 'Large', 121, True),
    ('Kumar Motors', 'Pune', 'HM-MH-0118', 'Small', 96, True),
    ('Mehta Wheels', 'Ahmedabad', 'HM-GJ-0074', 'Small', 88, True),
    ('Iyer Two-Wheelers', 'Chennai', 'HM-TN-0052', 'Small', 54, True),
    ('Das Automobiles', 'Kolkata', 'HM-WB-0054', 'Small', 32, False),
]
