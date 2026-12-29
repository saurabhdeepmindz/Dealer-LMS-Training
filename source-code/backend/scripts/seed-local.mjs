// Seeds a LOCAL database with the synthetic consent notice the sign-in screen needs (DEF-PLT-001): npm run db:seed:local.
// Settings come from the environment. It refuses every environment but local, runs as the app role inside the one local
// tenant, and adds nothing that is already there.
import { randomUUID } from 'node:crypto';
import pg from 'pg';

const env = process.env;
const fail = (message) => {
  console.error(message);
  process.exit(1);
};
if (env.APP_ENV !== 'local') fail('seed-local runs only with APP_ENV=local');
for (const name of ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_APP_PASSWORD', 'LOCAL_TENANT_ID']) if (!env[name]) fail(`${name} is not set`);

const CHOICES = [
  { key: 'learning-record', required: true, label: 'Learning record', text: 'Synthetic text: needed to keep your progress.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Synthetic text: reminders by text message.' },
  { key: 'improve-lessons', required: false, label: 'Improve lessons', text: 'Synthetic text: helps make lessons better.' },
];

const client = new pg.Client({ host: env.DB_HOST, port: Number(env.DB_PORT), database: env.DB_NAME, user: 'dealer_app', password: env.DB_APP_PASSWORD });
await client.connect();
try {
  await client.query('begin');
  await client.query("select set_config('app.tenant_id', $1, true)", [env.LOCAL_TENANT_ID]);
  let added = 0;
  for (const language of ['en', 'hi']) {
    const result = await client.query(
      `insert into consent_notice (id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at)
       values ($1, $2, $3, 'local-1', 'Synthetic notice of the local tenant.', $4, 'Synthetic note: nothing about children is kept.', 'Synthetic full text.', '2026-01-01T00:00:00Z')
       on conflict (tenant_id, language, version) do nothing`,
      [randomUUID(), env.LOCAL_TENANT_ID, language, JSON.stringify(CHOICES)],
    );
    added += result.rowCount;
  }
  await client.query('commit');
  console.log(added ? `${added} consent notices added` : 'nothing to do');
} finally {
  await client.end();
}
