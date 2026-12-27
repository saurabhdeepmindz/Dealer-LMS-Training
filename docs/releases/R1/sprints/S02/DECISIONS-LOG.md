# Decisions log, Sprint S02 (made during /dev, smallest sensible choice)

| Task | Choice | Why |
|---|---|---|
| 0 (PRD) | The `.gitkeep` of `source-code/backend/config` was removed; the copy script was run with `--only backend/` for 014 and 016 and found nothing to copy for 015 (all its cards are pipeline and script files) | The structure check (G5) forbids a `.gitkeep` in a folder that has files; 015 has no back-end pseudo-code |
| 7 (done first) | Task 7 (ConfigInvalidException) was built before Task 2 and Task 3. ConfigInvalidException(setting, 'missing' or 'invalid', cause?) = BaseException, status 500, code CONFIG_INVALID, message 'The setting <NAME> is missing.' or '... is invalid.', field = setting name; a name that is not plain capitals, digits and underscores becomes UNKNOWN; the cause is kept for the log only | SecurityConfig and EnvSchema must throw it and the card order puts it last (same reason as decision 25 in S01). The LLD names no status; start-up is not a caller error, so 500. A free-text name would let text into a log line. |
