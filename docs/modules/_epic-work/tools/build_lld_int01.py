# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-INT-01 from lld_int01_data.py. Run:  python -I build_lld_int01.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_int01_data as D
import lld_int_build as B
B.build(D, sys.argv[1])
