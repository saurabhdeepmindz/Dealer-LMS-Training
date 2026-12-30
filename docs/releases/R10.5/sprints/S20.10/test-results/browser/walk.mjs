import { readFileSync, existsSync, writeFileSync } from 'node:fs';
const [front, shots, sms] = process.argv.slice(2);
const { chromium } = await import('file:///' + front + '/node_modules/@playwright/test/index.mjs');
const browser = await chromium.launch({ channel: 'msedge' });
const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 } });
const rows = [], problems = [], leaks = [];
// S20.10: what the security policy refuses, and the headers of every page response, over the whole walk.
const refused = [], badPages = [], nonces = [];
let pages = 0;
await context.exposeBinding('refusedByPolicy', (_s, what) => refused.push(what));
await context.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => window.refusedByPolicy(location.pathname + ' ' + e.effectiveDirective + ' ' + e.blockedURI)));
context.on('response', (r) => {
  if (r.request().resourceType() !== 'document' || (r.status() >= 300 && r.status() < 400)) return;
  const h = r.headers(), nonce = /'nonce-([^']+)'/.exec(h['content-security-policy'] ?? '')?.[1];
  pages += 1;
  if (nonce) nonces.push(nonce);
  if (!nonce || !/no-store/.test(h['cache-control'] ?? '') || /s-maxage|public/.test(h['cache-control'] ?? '')) badPages.push(new URL(r.url()).pathname);
});
let watch = false;
await context.exposeBinding('saw', (_s, text) => { if (watch) leaks.push(text); });
await context.addInitScript(() => {
  new MutationObserver(() => { const t = document.body?.innerText ?? ''; const m = t.match(/.{0,30}Alpha.{0,30}/); if (m) window.saw(location.pathname + ': ' + m[0]); })
    .observe(document, { subtree: true, childList: true, characterData: true });
});
const page = await context.newPage();
// The local stand-ins register no kiosk, so the check adds "device: kiosk" to the real entry answer.
let kiosk = true;
await page.route('**/api/customer/v1/auth/entry**', async (route) => {
  const answer = await route.fetch();
  const body = await answer.json();
  if (kiosk && body.data) body.data.device = 'kiosk';
  await route.fulfill({ response: answer, json: body });
});
page.on('response', async (r) => { const u = new URL(r.url()); if (!/auth\/(session|token)/.test(u.pathname) && r.status() < 400) return; if (!u.pathname.startsWith('/api/')) return; console.log('    >', r.request().method(), r.status(), u.pathname.split('/v1/')[1], (await r.text().catch(() => '')).slice(0, 220), 'on', new URL(page.url()).pathname); });
page.on('pageerror', (e) => problems.push('page error: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text().slice(0, 200) + ' @ ' + new URL(page.url()).pathname); });
const text = async () => (await page.locator('body').innerText()).replace(/\s+/g, ' ');
let n = 0;
const shot = async (name) => { await page.waitForTimeout(600); await page.screenshot({ path: `${shots}/${String(++n).padStart(2, '0')}-${name}.png` }); };
const row = async (step, ok) => { rows.push([step, ok ? 'PASS' : 'FAIL']); console.log(ok ? 'PASS' : 'FAIL', step); if (!ok) console.log('   ', new URL(page.url()).pathname, (await text()).slice(0, 400)); };
const see = async (re) => page.getByText(re).first().waitFor({ timeout: 15000 }).then(() => true, () => false);
const button = (re) => page.getByRole('button', { name: re }).first();
const entry = 'https://localhost:3000/?dealerToken=local-browser-check';
const codes = () => (existsSync(sms) ? readFileSync(sms, 'utf8') : '').split('\n').filter(Boolean);

async function signIn(who, name, mobile, first) {
  if (first) await page.goto(entry);
  await page.getByRole('link', { name: /get started/i }).click();
  if (who === 'A') await shot('register');
  const inputs = page.locator('input:not([type=checkbox])');
  await inputs.nth(0).fill(name);
  await inputs.nth(1).fill(mobile);
  await page.locator('input[type=checkbox]').first().check();
  const before = codes().length;
  await button(/send code/i).click();
  await page.locator('.cx-otp-box').first().waitFor({ timeout: 20000 });
  for (let i = 0; i < 100 && codes().length === before; i += 1) await page.waitForTimeout(200);
  const code = codes().at(-1)?.match(/(?<!\d)\d{6}(?!\d)/g)?.at(-1);
  if (!code) throw new Error('no code in the message file');
  if (who === 'A') await shot('code');
  for (const [i, d] of [...code].entries()) await page.locator('.cx-otp-box').nth(i).fill(d);
  await button(/^verify$/i).click();
  await page.waitForURL(/\/home/, { timeout: 20000 });
}

try {
  await page.goto(entry);
  await row('Welcome opens with the programme of the link', await see(/Welcome to Safe Rider/));
  await shot('welcome');
  const stamp = String(Date.now()).slice(-6);
  await signIn('A', 'Alpha Tester', '9100' + stamp, false);
  await row('Customer A: register, code and sign-in reach Home', true);
  await row('Home draws the synthetic programme', await see(/Awareness/));
  await shot('home-a-start');
  await page.goto('about:blank'); await page.goBack(); 
  await row('Home draws again after a full load', await see(/Awareness/));
  // lesson tips until Stage complete
  await page.getByRole('link', { name: /start|continue|resume/i }).first().click();
  await row('Lesson tip opens with the first synthetic tip', await see(/Fasten the strap/));
  await shot('lesson-tip');
  let done = false;
  for (let i = 0; i < 12 && !done; i += 1) {
    const at = new URL(page.url()).pathname;
    if (at === '/home') await page.getByRole('link', { name: /^(start|continue|resume)/i }).first().click({ timeout: 10000 });
    else await page.getByRole('button', { name: /^(continue|finish|next)/i }).or(page.getByRole('link', { name: /^(continue|finish|next)/i })).first().click({ timeout: 10000 });
    await page.waitForTimeout(2000);
    done = /\/complete$/.test(new URL(page.url()).pathname);
    if (at !== '/home' && new URL(page.url()).pathname === '/home') await row('A finished lesson of an unfinished stage returns to Home', true);
  }
  await row('Stage complete shows after the last tip of Awareness', /\/complete/.test(page.url()) && await see(/complete/i));
  await shot('stage-complete');
  await page.locator('a[href="/home"]').first().click();
  await page.waitForURL(/\/home/);
  await row('Home then shows Awareness as done', await see(/Done/));
  await shot('home-a-progress');
  console.log('    home A:', (await text()).slice(0, 300));
  await page.getByRole('link', { name: /continue|start|resume/i }).first().click();
  await row('The next stage lesson opens with the vehicle choice', await see(/Sample (Scooter|Bike)|vehicle|bike/i));
  await shot('lesson-vehicle');
  console.log('    vehicle:', (await text()).slice(0, 300));
  await page.locator('a[href="/home"]').first().click();
  await page.locator('a[href="/menu"]').first().click();
  await row('Menu shows customer A and the progress line', await see(/Alpha/));
  await shot('menu');
  await button(/exit session/i).click();
  await shot('menu-confirm');
  await page.getByRole('button', { name: /exit session/i }).last().click();
  await page.waitForURL(/\/ended/, { timeout: 15000 });
  await row('Sign-out from Menu opens Session ended', await see(/thank/i));
  await shot('ended-after-sign-out');
  console.log('    ended:', (await text()).slice(0, 250));
  await row('Kiosk return opens Welcome by itself', await page.waitForURL((u) => u.pathname === '/', { timeout: 20000 }).then(() => true, () => false));
  await shot('after-kiosk-return');
  watch = true;
  await page.goBack().catch(() => undefined);
  await page.waitForTimeout(3000);
  await row('Back after sign-out and kiosk return draws nothing of customer A', !/Alpha/.test(await text()));
  console.log('    after back:', new URL(page.url()).pathname, (await text()).slice(0, 200));
  await page.goto(entry);
  await signIn('B', 'Bravo Tester', '9200' + stamp, false);
  await row('Customer B signs in on the same browser', await see(/Awareness/));
  await page.waitForTimeout(1500);
  await shot('home-b');
  console.log('    home B:', (await text()).slice(0, 300));
  await row('Home of customer B shows none of A’s progress', !/Done|Alpha/.test(await text()));
  await row('Idle: the notice opens after the quiet time', await see(/still here/i) || await page.getByText(/still here/i).first().waitFor({ timeout: 110000 }).then(() => true, () => false));
  await shot('idle-notice');
  await page.waitForURL(/\/ended/, { timeout: 40000 }).then(() => row('Idle end opens Session ended', true), () => row('Idle end opens Session ended', false));
  await shot('ended-after-idle');
  await row('Kiosk return after the idle end opens Welcome', await page.waitForURL((u) => u.pathname === '/', { timeout: 20000 }).then(() => true, () => false));
  await page.goBack().catch(() => undefined);
  await page.waitForTimeout(3000);
  await row('Back after the idle end shows no signed-in screen of B', !/Bravo/.test(await text()));
  // a phone: it stays on Session ended, and Back must not bring a signed-in screen
  kiosk = false;
  await page.goto(entry);
  await signIn('C', 'Charlie Tester', '9300' + stamp, false);
  await see(/Awareness/);
  await page.locator('a[href="/menu"]').first().click();
  await see(/Charlie/);
  await button(/exit session/i).click();
  await page.getByRole('button', { name: /exit session/i }).last().click();
  await page.waitForURL(/\/ended/, { timeout: 15000 });
  await row('A phone stays on Session ended', await see(/thank you, charlie/i) && !(await page.waitForURL((u) => u.pathname === '/', { timeout: 14000 }).then(() => true, () => false)));
  await page.goBack().catch(() => undefined);
  await page.waitForTimeout(4000);
  console.log('    phone, after back:', new URL(page.url()).pathname, (await text()).slice(0, 260));
  await row('Back on a phone draws no name of the customer', !/Charlie/.test(await text()));
  await shot('phone-after-back');
  await row('Nothing of customer A was drawn at any moment after A left', leaks.length === 0);
  // The screens the journey does not pass through, with the real back end.
  const at = async (path, words, name) => { await page.goto('https://localhost:3000' + path); await row(path.split('?')[0] + ' shows its screen', await see(words)); await shot(name); };
  await at('/consent?dealerToken=local-browser-check', /what you agree to/i, 'consent');
  await page.goto(entry);
  await signIn('D', 'Delta Tester', '9400' + stamp, false);
  await see(/Awareness/);
  await at('/assessment', /coming soon/i, 'assessment-coming-soon');
  await at('/coming-soon?feature=quiz', /coming soon/i, 'coming-soon');
  await at('/review/states', /page not found/i, 'review-states-not-found');
  await at('/no-such-page', /page not found/i, 'not-found');
  await row('Nothing was refused by the security policy, on any page of the walk', refused.length === 0);
  await row('Every page response had a nonce and was marked not cacheable', pages > 0 && badPages.length === 0);
  await row('No two page responses had the same nonce', new Set(nonces).size === nonces.length);
} catch (e) {
  await row('the walk ran to its end: ' + e.message.split('\n')[0], false);
  await shot('stopped');
}
console.log('PAGES', pages, 'REFUSED', JSON.stringify([...new Set(refused)]), 'BAD', JSON.stringify(badPages));
console.log('LEAKS', JSON.stringify(leaks.slice(0, 5)));
console.log('PROBLEMS', JSON.stringify([...new Set(problems)], null, 1));
writeFileSync(`${shots}/results.json`, JSON.stringify({ rows, pageResponses: pages, refusedByPolicy: refused, badPageResponses: badPages, leaks, problems: [...new Set(problems)] }, null, 2));
await browser.close();
