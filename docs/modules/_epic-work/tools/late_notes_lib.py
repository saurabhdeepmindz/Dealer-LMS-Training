# -*- coding: utf-8 -*-
"""Small helper for the notes scripts of the later-phase epics (RWD, DLR, INT).
A notes script builds the dict N with cls(); write(N, __file__, "pseudo_x_notes.json") writes the json that build_pseudo.py --notes reads.
A method value is a list of steps, or a tuple (plain words, list of steps). A line that is a guess is marked (suggested);
the values behind such lines are listed in docs/modules/_epic-work/PSEUDO-SUBTASK-NOTES-LATE.md."""
import json
from pathlib import Path


def make():
    N = {}

    def cls(name, plain=None, todo=None, **methods):
        d = {}
        if plain:
            d["plain"] = plain
        if todo:
            d["todo"] = todo
        if methods:
            d["methods"] = {}
            for m, v in methods.items():
                if isinstance(v, tuple):
                    d["methods"][m] = {"plain": v[0], "todo": v[1]}
                else:
                    d["methods"][m] = {"todo": v}
        N[name] = d
    return N, cls


def write(N, script, name):
    Path(script).with_name(name).write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
    print("notes for", len(N), "classes")
