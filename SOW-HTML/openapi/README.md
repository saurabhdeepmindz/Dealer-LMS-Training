# openapi

The API contract of Suraksha Mitra (step S40, 27 Dec 2026). Contract-first: the files are the source; code and stories follow them.

| File | What |
|---|---|
| `customer.v1.json`, `admin.v1.json`, `public.v1.json` | OpenAPI 3.1 contract, one file per base path (HLD 5.5); 120 operations with permanent IDs `API-<AREA>-nn` |
| `CONTRACT-REGISTER.md` / `.html` | one row per operation: ID, group, method, path, status, owner story, consumers; facts and open points |
| `API-RULES-v1.md` / `.html` | versions, breaking changes, deprecation, order of change, contract test |
| `index.html`, `vendor/` | offline Swagger page of the three files (swagger-ui-dist, Apache-2.0); never served by production |
| `_build/make_contract.py` | writes the three files from one list of operations (not published) |

Make again after a change: `python docs/openapi/_build/make_contract.py`, then `check_contract.py` for each file (`--base /api/customer/v1`, `/api/admin/v1`, `/api/public/v1 --allow-path /health/live /health/ready`), then `render_openapi_page.py --folder docs/openapi --files customer.v1.json admin.v1.json public.v1.json`.
