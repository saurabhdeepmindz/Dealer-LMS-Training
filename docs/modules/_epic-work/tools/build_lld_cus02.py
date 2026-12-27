# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CUS-02-session-menu-states-v0.1.md (cites the register of LLD-EPIC-CUS-01).
Run: python -I build_lld_cus02.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_cus0102_common as C
import lld_cus01_data as D1
import lld_cus02_data as D
reg1 = {}
for sl in D1.SLICES:
    for r in sl["rows"]:
        if r[6]:
            reg1[r[2]] = [m.strip() for m in r[3].split(",")]
C.build(D, sys.argv[1], registers_extra={"LLD-EPIC-CUS-01": reg1})
