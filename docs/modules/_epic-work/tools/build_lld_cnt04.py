# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CNT-04-lessons-content-v0.1.md. Run:  python -I -X utf8 build_lld_cnt04.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_cnt_lib as L
import lld_cnt04_data as D
E = L.Epic(sys.argv[1], "CNT04", "EPIC-CNT-04", "answer-videos", "answer-videos", "Answer videos")
D.slices(E)
E.build(D)
