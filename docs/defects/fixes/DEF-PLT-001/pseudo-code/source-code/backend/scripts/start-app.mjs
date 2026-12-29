// @fix DEF-PLT-001
// Starts one built application: node scripts/start-app.mjs <name>
import './register-libs.mjs';

const APPS = ['admin-api', 'background-worker', 'control-panel', 'customer-api', 'file-services', 'scheduler-job', 'voice-gateway'];
const name = process.argv[2];
if (!APPS.includes(name)) {
  console.error(`usage: start-app.mjs <${APPS.join('|')}>`);
  process.exit(2);
}
await import(`../dist/apps-build/apps/${name}/src/main.js`);
