# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CUS-01-registration-signin-v0.1.md. Run: python -I build_lld_cus01.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_cus0102_common as C
import lld_cus01_data as D
C.build(D, sys.argv[1])
