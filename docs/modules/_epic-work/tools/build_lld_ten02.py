# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md.  Run:  python -I build_lld_ten02.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_ten_lib as lib
import lld_ten02_data as cfg

cfg.REG_ACTION = {"DealerScopeFilter": "add to platform", "DealerRepository": "epic-specific", "DealerTokenService": "epic-specific"}
lib.build(cfg, sys.argv[1])
