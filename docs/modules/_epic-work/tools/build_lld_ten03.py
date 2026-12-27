# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-TEN-03-results-v0.1.md.  Run:  python -I build_lld_ten03.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_ten_lib as lib
import lld_ten03_data as cfg

cfg.REG_ACTION = {"CsvCellPolicy": "add to platform", "CertificateStatusTransitions": "epic-specific", "TemplateApprovalPolicy": "epic-specific"}
lib.build(cfg, sys.argv[1])
