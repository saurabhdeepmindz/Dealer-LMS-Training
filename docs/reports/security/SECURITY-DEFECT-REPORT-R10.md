# Security defect report up to R10

Written by `security_report.py` from `DEFECT-REGISTER.csv`. Do not edit by hand. Every security-related defect is listed, whichever test, tool or person found it. **OWASP** means the weakness is one of the OWASP Top 10 classes (2021 codes are the spine, the 2025 name is in brackets); **Other** is a security matter outside the Top 10.

## Summary

| Item | Count |
|---|---|
| Security-related defects | 2 (of 47 in the register) |
| OWASP | 2 |
| Other | 0 |
| Open | 1 |

### By OWASP class

| OWASP class | Defects |
|---|---|
| - | 2 |

### Found per release

| Release | OWASP | Other |
|---|---|---|
| R9 | 1 | 0 |
| R10 | 1 | 0 |

## The defects

| Defect | Title | Severity | Status | OWASP or Other | OWASP class | Weakness | Root cause | Why it was missed (RCA) | Prevention recommendation | Artifacts to update | Sprint and tasks | Prevention status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DEF-CUS-035 | A request refused for want of a sign-in (401) wrote no security-log entry, though AC-SEC-CUS-10-01 asks for one | S3 | Closed | OWASP | - | - | - | - | - | - | - | - |
| DEF-CUS-043 | The 30-second limit of a voice clip is checked only for WAV; a WebM, Ogg, MP4 or MP3 clip is bounded by file size only (AC-SEC-CUS-10-05) | S3 | Open | OWASP | - | - | - | - | - | - | - | - |
