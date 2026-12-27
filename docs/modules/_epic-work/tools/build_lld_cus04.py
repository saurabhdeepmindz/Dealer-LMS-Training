# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CUS-04-avatar-card-window-v0.1.md. Run: python -I build_lld_cus04.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import lld_cus0304_lib, lld_cus04_data as D
lld_cus0304_lib.build(D, sys.argv[1])
