# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md.  Run:  python -I build_lld_ten01.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_ten_lib as lib
import lld_ten01_data as cfg

cfg.REG_ACTION = {"SettingsSaveService": "epic-specific", "TenantSettingsReader": "epic-specific", "AssistantSettingsService": "epic-specific"}
lib.build(cfg, sys.argv[1])
