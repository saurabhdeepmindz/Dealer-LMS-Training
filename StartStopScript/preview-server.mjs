// Local preview of the release built so far.
// One address serves three things:
//   /preview   what is built (read from the delivery status on every load) and links to the screens
//   /api/...   SAMPLE answers, because the back end has no startable program yet
//   anything else is passed to the real web application (next dev) on the next port
// Usage: node preview-server.mjs <port>
import { createServer, request } from 'node:http';
import { connect } from 'node:net';
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.argv[2] || 3200);
const APP_PORT = PORT + 1;
const HOST = '127.0.0.1';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const frontend = join(root, 'source-code', 'frontend');
const statusFile = join(root, 'docs', 'Pipeline', 'DELIVERY-STATUS.md');

const app = spawn(process.execPath, [join('node_modules', 'next', 'dist', 'bin', 'next'), 'dev', '-H', HOST, '-p', String(APP_PORT)], {
  cwd: frontend,
  stdio: 'inherit',
  env: { ...process.env, REVIEW_BUILD: 'true' },
});
app.on('exit', (code) => process.exit(code ?? 1));

// ---------- sample data ----------
// Names follow the high-fidelity mockup HF-CUS-05 (placeholders until the tenant sends the real ones).
const LESSONS = [
  ['s1', 'Awareness', [['l1', 'Safety tips'], ['l2', 'Helmet tips'], ['l3', "My vehicle's safety"]]],
  ['s2', 'Education', [['l4', 'Family story'], ['l5', 'Hazard scenarios'], ['l6', 'Reaction and stopping distance']]],
  ['s3', 'Assessment', [['l7', 'Quiz'], ['l8', 'Your result'], ['l9', 'Certificate']]],
];
const stageOf = (lessonId) => LESSONS.find(([, , parts]) => parts.some(([id]) => id === lessonId)) ?? LESSONS[0];

const tip = (index, heading, text, language) => ({
  index, kind: 'tip', heading, text, usedLanguage: language, pictureAddress: null, pictureAlt: null,
  aiGenerated: false, clipAddress: null, readAloud: false, state: 'not_started',
});

function lesson(lessonId, language) {
  const [stageId, , parts] = stageOf(lessonId);
  const name = parts.find(([id]) => id === lessonId)?.[1] ?? 'Sample lesson';
  const tips = [
    tip(0, 'Sample tip 1', 'This is preview text. Real lesson text comes from the back end.', language),
    tip(1, 'Sample tip 2', 'Check the mirrors and the indicators before you move off.', language),
    tip(2, 'Sample tip 3', 'Keep a safe distance from the vehicle in front.', language),
  ];
  return { lessonId, stageId, name, tipCount: tips.length, language, complete: false, rewardLink: null, tips, vehicle: null };
}

const NOTICE = {
  noticeVersion: 'preview-1',
  summary: 'Sample notice for the preview. We keep your learning record so that you can continue where you stopped.',
  choices: [
    { key: 'learningRecord', required: true, label: 'Keep my learning record', text: 'Needed to take the programme.' },
    { key: 'messages', required: false, label: 'Send me messages', text: 'Reminders about your lessons.' },
    { key: 'improveLessons', required: false, label: 'Help improve lessons', text: 'Use my answers to improve the lessons.' },
  ],
  neverKept: 'We never keep your location or your contacts.',
  fullText: 'This is sample text shown only in the local preview.',
};

const SESSION = { name: 'Amit', language: 'en', idleSeconds: 3600, noticeSeconds: 60, deviceKind: 'phone' };

/** Returns [status, data] for a preview API call, or null when there is no sample. */
function sample(method, url, body) {
  const path = url.pathname.replace('/api/customer/v1/', '');
  const language = url.searchParams.get('language') === 'hi' ? 'hi' : 'en';
  const key = `${method} ${path}`;
  if (key === 'GET auth/entry') {
    return [200, { state: 'ACTIVE', language, dealer: { name: 'Sample Motors, Pune' },
      tenant: { programmeName: 'Suraksha Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] } }];
  }
  if (key === 'GET auth/consent-notice') return [200, { ...NOTICE, language }];
  if (key === 'POST auth/consent/withdraw') return [200, {}];
  if (key === 'POST auth/register') return [201, { registrationId: 'preview-registration', alreadyRegistered: false }];
  if (key === 'POST auth/code/request') return [200, { resendAfterSeconds: 30, maskedMobile: '******0000' }];
  if (key === 'POST auth/code/verify') return [200, { customerId: 'preview-customer', ...SESSION }];
  if (key === 'GET auth/session') return [200, SESSION];
  if (key === 'POST auth/session/end' || key === 'POST auth/token/refresh') return [204, null];
  if (key === 'PATCH auth/profile/language') return [200, { language: body.language === 'hi' ? 'hi' : 'en' }];
  if (key === 'GET programme') {
    return [200, { version: 1, unlockInOrder: true, modules: [],
      stages: LESSONS.map(([stageId, name, parts], i) => ({ stageId, name, order: i + 1, ...(i === 0 ? { minutes: 5 } : {}), hidden: false,
        parts: parts.map(([partId, partName], j) => ({ partId, name: partName, order: j + 1 })) })) }];
  }
  if (key === 'GET programme/progress') {
    return [200, { percent: 11, stagesStarted: 1, stagesTotal: 3, lessonsDone: 1, lessonsTotal: 9, certificateEarned: false,
      stages: [{ stageId: 's1', state: 'open', percent: 33 }, { stageId: 's2', state: 'locked', percent: 0 }, { stageId: 's3', state: 'locked', percent: 0 }],
      next: { stageId: 's1', lessonId: 'l1', tipIndex: 0 } }];
  }
  if (key === 'GET programme/vehicle-models') {
    return [200, { models: [{ modelId: 'm1', name: 'Sample scooter 110', covered: true }, { modelId: 'm2', name: 'Sample motorcycle 125', covered: false }], nextCursor: null }];
  }
  const saved = /^PUT programme\/lessons\/([^/]+)\/progress$/.exec(key);
  if (saved) {
    return [200, { lessonId: saved[1], state: body.state ?? 'seen', tipIndex: body.tipIndex ?? 0, savedAt: new Date().toISOString(), stageState: 'open' }];
  }
  const opened = /^GET programme\/lessons\/([^/]+)$/.exec(key);
  if (opened) return [200, lesson(decodeURIComponent(opened[1]), language)];
  return null;
}

// ---------- the progress page ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const NAMES = {
  '/': ['Welcome (opened from the dealer QR code)', '/?dealerToken=preview'],
  '/register': ['Register', '/register?dealerToken=preview'],
  '/consent': ['Consent choices', '/consent?dealerToken=preview'],
  '/code': ['One-time code (register first; any six digits work)', '/code?dealerToken=preview'],
  '/home': ['Programme home'],
  '/menu': ['Menu'],
  '/ended': ['Session ended'],
  '/learn/[stage]/[lesson]': ['Lesson tips', '/learn/s1/l1'],
  '/review/states': ['Error, offline, empty and slow-network states'],
};

/** Every page.tsx of the web application, so a newly built screen appears without editing this file. */
function screens(dir = join(frontend, 'src', 'app'), route = '') {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) found.push(...screens(join(dir, entry.name), entry.name.startsWith('(') ? route : `${route}/${entry.name}`));
    else if (entry.name === 'page.tsx') found.push(route || '/');
  }
  return found;
}

function previewPage() {
  let status = '';
  try { status = readFileSync(statusFile, 'utf8').replace(/\r/g, ''); } catch { status = ''; }
  const section = (title) => status.split(/^## /m).find((s) => s.startsWith(title)) ?? '';
  const table = (title) => {
    const rows = section(title).split('\n').filter((l) => l.startsWith('|') && !/^\|[-| ]+\|$/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => esc(c.trim())));
    if (!rows.length) return '<p>Not found in DELIVERY-STATUS.md.</p>';
    return `<table><tr>${rows[0].map((c) => `<th>${c}</th>`).join('')}</tr>${rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  };
  const releases = [...status.matchAll(/<summary>(Release R.*?)<\/summary>/g)].map((m) => `<li>${esc(m[1])}</li>`).join('');
  const refreshed = /Last refreshed (.*?) \(/.exec(status)?.[1] ?? 'unknown';
  const links = screens().map((route) => {
    const [name, href] = NAMES[route] ?? [`New screen ${route}`, route.includes('[') ? undefined : route];
    const target = href ?? (route.includes('[') ? null : route);
    return `<li>${target ? `<a href="${esc(target)}" target="_blank">${esc(name)}</a>` : esc(name)} <code>${esc(route)}</code></li>`;
  }).join('');
  return `<!doctype html><meta charset="utf-8"><title>Suraksha Mitra: local preview</title>
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:900px;margin:24px auto;padding:0 16px}table{border-collapse:collapse;width:100%;font-size:13px}td,th{border:1px solid #ccc;padding:4px 8px;text-align:left}.note{background:#fff4e0;border:1px solid #b97a00;padding:10px 14px}</style>
<h1>Suraksha Mitra: local preview</h1>
<p class="note">The screens are the real code. <b>All data is sample data</b>: the back end has no startable program yet, so nothing is checked or saved.</p>
<h2>Screens built so far</h2><ul>${links}</ul>
<p>Start at the Welcome screen to follow the customer journey.</p>
<h2>Delivery status</h2><p>From docs/Pipeline/DELIVERY-STATUS.md, refreshed ${esc(refreshed)}.</p>
${table('1. Totals')}
<h3>Running now</h3><p>${esc(section('2. Running now').split('\n').slice(1).join(' ').trim())}</p>
<h3>Modules</h3>${table('3. Modules')}
<h3>Releases</h3><ul>${releases}</ul>`;
}

// ---------- server ----------
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/preview') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    return res.end(previewPage());
  }
  if (url.pathname.startsWith('/api/')) {
    let text = '';
    req.on('data', (c) => { if (text.length < 1e5) text += c; });
    return req.on('end', () => {
      let body = {};
      try { body = JSON.parse(text || '{}') ?? {}; } catch { /* not JSON: keep empty */ }
      const answer = sample(req.method, url, body);
      const [status, data] = answer ?? [404, null];
      res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      if (status === 204) return res.end();
      res.end(JSON.stringify(answer ? { data } : { error: { code: 'NOT_IN_PREVIEW', message: 'No sample answer for this call.' } }));
    });
  }
  const headers = { ...req.headers };
  delete headers['accept-encoding']; // pages must arrive uncompressed so that the line below can be added
  const pass = request({ host: HOST, port: APP_PORT, method: req.method, path: req.url, headers }, (answer) => {
    const nonce = /'nonce-([^']+)'/.exec(answer.headers['content-security-policy'] ?? '')?.[1];
    const page = nonce && String(answer.headers['content-type']).startsWith('text/html') && req.method === 'GET';
    if (page) delete answer.headers['content-length'];
    res.writeHead(answer.statusCode, answer.headers);
    if (!page) return answer.pipe(res);
    // Hide the development badge of next dev; the screens themselves are not changed.
    answer.pipe(res, { end: false });
    answer.on('end', () => res.end(`<style nonce="${nonce}">nextjs-portal{display:none!important}</style>`));
  });
  pass.on('error', () => { res.writeHead(503, { 'content-type': 'text/plain' }); res.end('The web application is still starting. Reload in a few seconds.'); });
  req.pipe(pass);
});

// Live reload of next dev uses a web socket: pass the connection through unchanged.
server.on('upgrade', (req, socket, head) => {
  const upstream = connect(APP_PORT, HOST, () => {
    let raw = `${req.method} ${req.url} HTTP/1.1\r\n`;
    for (let i = 0; i < req.rawHeaders.length; i += 2) raw += `${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}\r\n`;
    upstream.write(`${raw}\r\n`);
    upstream.write(head);
    socket.pipe(upstream).pipe(socket);
  });
  upstream.on('error', () => socket.destroy());
  socket.on('error', () => upstream.destroy());
});

server.listen(PORT, HOST);
