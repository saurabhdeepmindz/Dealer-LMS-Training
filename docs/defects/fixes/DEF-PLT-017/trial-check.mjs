const { chromium } = await import('file:///' + process.argv[2] + '/node_modules/@playwright/test/index.mjs');
const b = await chromium.launch({ channel: 'msedge' });
const paths = ['/', '/register', '/consent', '/code', '/ended', '/coming-soon', '/home', '/menu', '/assessment', '/learn/1/1', '/learn/1/complete', '/review/states', '/no-such-page'];
for (const path of paths) {
  const ctx = await b.newContext();
  const p = await ctx.newPage();
  const seen = [];
  await p.addInitScript(() => { window.__v = []; document.addEventListener('securitypolicyviolation', (e) => window.__v.push(e.effectiveDirective + ' ' + (e.blockedURI || ''))); });
  p.on('pageerror', (e) => seen.push(e.message.slice(0, 90)));
  const r = await p.goto('http://127.0.0.1:3400' + path);
  await p.waitForTimeout(2500);
  const out = await p.evaluate(() => ({ v: window.__v, react: [...document.querySelectorAll('body *')].some((el) => Object.keys(el).some((k) => k.startsWith('__react'))) }));
  const tally = {};
  for (const x of out.v) tally[x.split(' ')[0]] = (tally[x.split(' ')[0]] ?? 0) + 1;
  console.log(path.padEnd(20), r.status(), 'react started:', out.react, 'violations:', JSON.stringify(tally), seen.length ? JSON.stringify(seen) : '');
  await ctx.close();
}
await b.close();
