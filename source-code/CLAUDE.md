# <PROJECT NAME>: read first

Fill in the angle-bracket parts. Keep this file short; it is read at the start of every session.

**Service map** (what runs, who calls it):
- `backend/apps/<app>`: <what it serves and who signs in to it>
- `frontend/`: <the user interface and its roles>

**Gate:** `make check` runs every check (structure, lint, types, tests, secret scan). Run it before saying done.

**Rules:** libraries are reached only through their `__init__.py` (or `index.ts`); dependencies run downward through the layers; routers (controllers) are thin; settings only from `config/`; no secrets in source or images (`.env.example` only).

**Contract files to read first:** `docs/openapi/` (if the project has an API), the FRD and HLD under `docs/`.

**Structure:** `structure.profile.json` at the root; new files go where `create-project-structure` puts them.
