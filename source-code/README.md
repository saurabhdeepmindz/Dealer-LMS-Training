# Suraksha Mitra: source code

All code of the project is in this folder (`frontend/`, `backend/`). Documents, to-do lists and the review site are outside it, in `docs/`.

- Structure and rules: `docs/ProjectStructure/DLMS_Project-Structure-v0.6.md`
- Check everything: `make check` (or `bash scripts/check.sh`); structure only: `npm run lint:structure` in `frontend/` and `backend/`
- Screens to build: `docs/HF-Mockups/HighFidelity`
- Security rules: `docs/foundation/SECURITY-BASELINE-v0.1.md`

State on 27 Dec 2026 (step S14): folders and checkers only; no features built. `backend/src/` is the Nest starter and is replaced by `apps/` when the first app is built. Libraries are in layers (see `backend/structure.config.json`).
