# Decisions log, Sprint S02 (made during /dev, smallest sensible choice)

| Task | Choice | Why |
|---|---|---|
| 0 (PRD) | The `.gitkeep` of `source-code/backend/config` was removed; the copy script was run with `--only backend/` for 014 and 016 and found nothing to copy for 015 (all its cards are pipeline and script files) | The structure check (G5) forbids a `.gitkeep` in a folder that has files; 015 has no back-end pseudo-code |
