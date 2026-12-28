# StartStopScript: Dealer-LMS-Training (Suraksha Mitra)

Windows batch scripts that publish the documents site to Vercel and take it offline. Each run writes a timestamped log to [logs/](logs/).

| | |
|---|---|
| **Live URL** | https://dealer-lms-training-sow.vercel.app (password protected) |
| **Vercel project** | `dealer-lms-training-sow` (team `saurabh-kumar-vermas-projects`) |
| **Deployed folder** | `SOW-HTML/` in the project root |
| **Password gate** | `SOW-HTML/middleware.js`; the password is the `PASSWORD` setting of the Vercel project |

## Which file do I run?

Not sure? Double-click **`vercel-menu.bat`**.

| I want to... | Run | What happens |
|---|---|---|
| Publish the site as it is | `start-vercel.bat` | Deploys `SOW-HTML` and checks that the site answers 401 without the password |
| Rebuild the documents first, then publish | `start-vercel.bat rebuild` | Runs `build/rebuild_site.py` (copies the latest html, png, docx and csv from `docs/` and `ToDo/` into `SOW-HTML/Delivery`, rebuilds the landing page, checks links), then deploys |
| Take the site offline for a while | `pause-vercel.bat` | Visitors see "This review site is paused". Nothing is deleted |
| Bring it back after a pause | `start-vercel.bat` | The full site is published again at the same URL |

There is no delete script on purpose. Deleting the project is done in the Vercel dashboard.

## Run the application on this computer

These run the code in `source-code/`, not the documents site.

| I want to... | Run |
|---|---|
| Start it | `start-local.bat` (or `start-local.bat 3210` for another port) |
| See whether it is running | `status-local.bat` |
| Stop it | `stop-local.bat` |

| Address | What it shows |
|---|---|
| <http://localhost:3200/preview> | Screens built so far and the delivery status, read again on every load |
| <http://localhost:3200/?dealerToken=preview> | The application, from the welcome screen |

- Needs Node.js 22 or newer. The first run installs the libraries if they are missing. Docker is not needed. The next port (3201) is used too.
- `stop-local.bat` stops only what `start-local.bat` started. Each start writes its output to `logs/local-web-<date>.log`.
- New screens appear on `/preview` by themselves. Code changes show without a restart (restart after changing `preview-server.mjs`).

**All data is sample data** (checked on 28 Dec 2026)

- No back end runs yet: every `main.ts` under `source-code/backend/apps/` is an empty skeleton. `preview-server.mjs` answers the screens' API calls with fixed samples, so nothing is checked or saved. A new screen that calls a new API needs a sample added there.
- The web application runs in development mode, because `next build` fails on the `/consent` page. In this mode the browser console shows content security policy errors.

When the back end gets its startable programs, replace the samples with the real API, database and cache in `local-app.ps1`.

## Token and password

- The scripts read `VERCEL_TOKEN` from `.env` in the project root, and fall back to `SOW-HTML/.env`.
- The token is passed as an environment variable. It is never put on a command line and the log shows only its first six characters.
- The site password is not used by these scripts. Do not put it in any script or log.
- `.env` files must stay out of the deployment (`SOW-HTML/.vercelignore`).

## Rebuild needs

`start-vercel.bat rebuild` needs Python on PATH. The build scripts are in `build/`. The page renderer is the one in the shared skills folder (`create-epic-lld/scripts/render_md.py`).

## Notes

- Keep CRLF line endings in the `.bat` files, otherwise `cmd.exe` fails with "The system cannot find the batch label specified".
- First run on a new computer: install Node.js; the script installs the Vercel CLI if it is missing.
