# Pseudo-code and sub-task notes, EPIC-PLT-02 (S18 pass 2, S19)

Result: 103 pseudo-code files, 12 sub-task documents (.md and .html), 103 cards. All checks pass (pseudo allfiles, OWASP --require --pseudo, check_subtasks --require-owasp for US-PLT02-001 to 012). No screens, so no HF parts.
Run: `bash docs/modules/_epic-work/tools/run_pseudo_subtasks_plt02.sh` (tools: build_pseudo_plt02.py, build_subtasks_plt02.py, pseudo_plt02_notes.py).

## What was learned
- 17 LLD file rows named a folder, not a file (`infra/terraform/modules/`, `libs/queues/src/repositories/job-status/`). The builder wrote a file named like the folder, then failed on the sub-folders. Fixed at the source: `build_lld_plt02.py` now names `main.tf` or `<name>.repository.ts`; the LLD md and html were rebuilt (backup of the old md kept in the session scratchpad).
- Method lists such as `compose (dev, uat, production)` were split on the commas inside brackets. The PLT-02 copy of the pseudo builder now keeps only the method name before the bracket. Other epic copies still have the old split.
- The default plain-words text for infrastructure files says "raises an alarm"; the notes script gives the right text for each infrastructure class.
- Notes script covers 20 classes (13 with steps, 7 plain text only): Terraform modules, pipeline stages, Jenkinsfile, three repositories. Other back-end classes keep the LLD steps or the control sentence.
