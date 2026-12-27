# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-CUS-07-certificate-v0.1.md. Run:  python -I build_lld_cus07.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_cus567_lib as lib
import lld_cus07_data as D
lib.build(D, sys.argv[1])
