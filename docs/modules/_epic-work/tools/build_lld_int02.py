# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-INT-02 from lld_int02_data.py. Run:  python -I build_lld_int02.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_int02_data as D
import lld_int_build as B
B.build(D, sys.argv[1])
