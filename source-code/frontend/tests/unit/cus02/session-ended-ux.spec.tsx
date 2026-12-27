/**
 * @file    session-ended-ux.spec.ts
 * @module  Frontend
 * @story   US-CUS02-009
 * @subtask ST-CUS02-009-FE-05
 * @contract none
 * @owasp   A09 AC-SEC-CUS-22-03
 * @testcase TC-CUS02-009-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the walk of the session-ended screen (end the session, press Back, read the test log) passes when the controls are
 * in place and fails when one is taken away.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { SessionEndedUxCheck, type BackScenario } from '../../ux/session-ended.ux';
import { SessionEndedController, SessionEndedView } from '@/features/auth/components/SessionEndedPage';
import { DeviceDataCleaner } from '@/features/auth/utils/device-data-cleaner';
import { LanguageStore } from '@/store/language.store';
import { ROUTES } from '@/constants/addressMap';
import { LogMasker } from '../../../../backend/libs/common/src/services/log-masker.service';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const NAME = 'Amit Kumar';
const MOBILE = '9876543210';

function scenario(over: Partial<{ guard: boolean; leak: boolean }> = {}): BackScenario {
  const pops = new Set<() => void>();
  let landed: string | undefined;
  let info: { name: string; language: 'en'; deviceKind: 'kiosk'; idleSeconds: number } | undefined = { name: NAME, language: 'en', deviceKind: 'kiosk', idleSeconds: 60 };
  const controller = new SessionEndedController({
    session: { read: () => info },
    cleaner: new DeviceDataCleaner({ session: { clear: () => void (info = undefined) }, draft: { clear: () => undefined }, entryPath: ROUTES.welcome }),
    go: (p) => void (landed = p),
    listenBack: (fn) => { if (over.guard === false) return () => undefined; pops.add(fn); return () => void pops.delete(fn); },
  });
  return {
    personal: [NAME, 'Amit', MOBILE],
    signedInScreens: [ROUTES.home, ROUTES.menu],
    end: async () => void (await controller.open()),
    guardBack: () => controller.guardBack(),
    pressBack: () => { landed = over.leak ? ROUTES.home : undefined; pops.forEach((f) => f()); if (over.guard === false && landed === undefined) landed = ROUTES.home; },
    landedOn: () => landed,
    screenOf: (path) => (path === ROUTES.home ? `<main>Welcome back ${NAME} ${MOBILE}</main>` : renderToStaticMarkup(<SessionEndedView state={{ kiosk: false, remaining: 0, showBar: false, showComeBack: true }} name={undefined} store={new LanguageStore(mem(), 'en')} />)),
  };
}

describe('TC-CUS02-009-S02 SessionEndedUxCheck.checkBackButton (AC-SEC-CUS-22-03)', () => {
  it('passes: after the end, Back lands on the welcome or the ended screen and shows no name or number', async () => {
    const out = await new SessionEndedUxCheck(new LogMasker()).checkBackButton(scenario());
    expect(out).toEqual({ ok: true, problems: [] });
  });
  it('fails when the Back guard is taken away (the customer lands on a signed-in screen)', async () => {
    const out = await new SessionEndedUxCheck(new LogMasker()).checkBackButton(scenario({ guard: false }));
    expect(out.ok).toBe(false);
    expect(out.problems.join(' ')).toMatch(/signed-in|welcome/);
  });
  it('fails when the screen shown after Back holds the name or the number', async () => {
    const s = scenario();
    const out = await new SessionEndedUxCheck(new LogMasker()).checkBackButton({ ...s, screenOf: () => `<p>Hello ${NAME} ${MOBILE}</p>` });
    expect(out.ok).toBe(false);
    expect(out.problems.join(' ')).toMatch(/name|number/);
  });
});

describe('TC-CUS02-009-S02 SessionEndedUxCheck.scanLogs (AC-SEC-CUS-22-03)', () => {
  const lines = (raw: string[]) => new SessionEndedUxCheck(new LogMasker()).scanLogs(raw, [NAME, 'Amit']);
  it('finds nothing in a log with masked values', () => {
    expect(lines([`session ended mobile=${MOBILE}`, "back pressed", "dealertoken=abc123"]).findings).toEqual([]);
  });
  it('finds a number or a name that was written in the clear', () => {
    const out = lines([`opened screen for ${MOBILE}`, 'hello Amit']);
    expect(out.findings.length).toBe(2);
    expect(JSON.stringify(out)).not.toContain(MOBILE);
  });
  it('finds a +91 number written with a space', () => {
    expect(lines(['call +91 98765 43210']).findings.length).toBe(1);
  });
  it('fails when the masking control is taken away (a masker that changes nothing)', () => {
    const none = new SessionEndedUxCheck({ maskLine: (l: string) => l });
    expect(none.scanLogs([`mobile=${MOBILE}`], [NAME]).findings.length).toBe(1);
  });
  it('scans what the real walk wrote to the log', async () => {
    const written: string[] = [];
    const spy = vi.spyOn(console, 'log').mockImplementation((...a: unknown[]) => void written.push(a.join(' ')));
    const s = scenario();
    await s.end();
    s.guardBack();
    s.pressBack();
    spy.mockRestore();
    expect(lines(written).findings).toEqual([]);
  });
});
