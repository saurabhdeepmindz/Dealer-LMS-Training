# -*- coding: utf-8 -*-
"""Builds the LLD of EPIC-TNT-02.  Run:  python -I build_lld_tnt02.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_stf_tnt_common as C
import lld_tnt02_data as D
C.build(D, sys.argv[1])
