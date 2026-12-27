# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CNT-02-lessons-content-v0.1.md. Run:  python -I -X utf8 build_lld_cnt02.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_cnt_lib as L
import lld_cnt02_data as D
E = L.Epic(sys.argv[1], "CNT02", "EPIC-CNT-02", "quiz-bank-import", "quiz-bank-import", "Quiz question bank and import")
D.slices(E)
E.build(D)
