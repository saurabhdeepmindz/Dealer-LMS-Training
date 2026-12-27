# -*- coding: utf-8 -*-
"""Builds the LLD of EPIC-STF-01.  Run:  python -I build_lld_stf01.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_stf_tnt_common as C
import lld_stf01_data as D
C.build(D, sys.argv[1])
