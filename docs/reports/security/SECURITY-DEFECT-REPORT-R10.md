# Security defect report up to R10

Written by `security_report.py` from `DEFECT-REGISTER.csv`. Do not edit by hand. Every security-related defect is listed, whichever test, tool or person found it. **OWASP** means the weakness is one of the OWASP Top 10 classes (2021 codes are the spine, the 2025 name is in brackets); **Other** is a security matter outside the Top 10.

## Summary

| Item | Count |
|---|---|
| Security-related defects | 1 (of 45 in the register) |
| OWASP | 1 |
| Other | 0 |
| Open | 0 |

### By OWASP class

| OWASP class | Defects |
|---|---|
| - | 1 |

### Found per release

| Release | OWASP | Other |
|---|---|---|
| R9 | 1 | 0 |

## The defects

| Defect | Title | Severity | Status | OWASP or Other | OWASP class | Weakness | Root cause | Why it was missed (RCA) | Prevention recommendation | Artifacts to update | Sprint and tasks | Prevention status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| DEF-CUS-035 | A request refused for want of a sign-in (401) wrote no security-log entry, though AC-SEC-CUS-10-01 asks for one | S3 | Closed | OWASP | - | - | - | - | - | - | - | - |
