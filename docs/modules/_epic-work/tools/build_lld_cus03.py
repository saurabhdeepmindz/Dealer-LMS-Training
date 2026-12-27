# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CUS-03-learning-stages-v0.1.md. Run: python -I build_lld_cus03.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import lld_cus0304_lib, lld_cus03_data as D
lld_cus0304_lib.build(D, sys.argv[1])
