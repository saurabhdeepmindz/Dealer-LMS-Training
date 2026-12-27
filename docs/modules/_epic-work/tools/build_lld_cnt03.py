# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CNT-03-lessons-content-v0.1.md. Run:  python -I -X utf8 build_lld_cnt03.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_cnt_lib as L
import lld_cnt03_data as D
E = L.Epic(sys.argv[1], "CNT03", "EPIC-CNT-03", "assistant-knowledge", "assistant-knowledge", "Assistant knowledge")
D.slices(E)
E.build(D)
