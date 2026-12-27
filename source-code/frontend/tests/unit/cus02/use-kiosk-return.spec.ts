/**
 * @file    use-kiosk-return.spec.ts
 * @module  Frontend
 * @story   US-CUS02-009
 * @subtask ST-CUS02-009-FE-04
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: on a kiosk the return bar counts the return seconds (default 10) and at zero goes to the entry; a phone shows the
 * come-back-any-time line and never returns by itself.
 */
import { KioskReturn, DEFAULT_RETURN_SECONDS } from '@/features/auth/hooks/useKioskReturn';
import type { Scheduler } from '@/features/auth/hooks/useCountdown';
import { ROUTES } from '@/constants/addressMap';

function harness() {
  let time = 1_000_000;
  const timers = new Map<number, () => void>();
  let next = 1;
  const scheduler: Scheduler = { now: () => time, every: (fn) => { const id = next++; timers.set(id, fn); return id; }, cancel: (id) => void timers.delete(id) };
  return { scheduler, timers, advance(ms: number) { time += ms; timers.forEach((fn) => fn()); } };
}

describe('KioskReturn', () => {
  it('uses 10 seconds when no wait is given', () => {
    expect(DEFAULT_RETURN_SECONDS).toBe(10);
  });
  it('kiosk: shows the bar, counts down and goes to the entry at zero', () => {
    const h = harness();
    const went: string[] = [];
    const k = new KioskReturn({ deviceKind: 'kiosk', go: (p) => void went.push(p), scheduler: h.scheduler });
    k.start();
    expect(k.state()).toEqual({ kiosk: true, remaining: 10, showBar: true, showComeBack: false });
    h.advance(4000);
    expect(k.state().remaining).toBe(6);
    expect(went).toEqual([]);
    h.advance(6000);
    expect(k.state().remaining).toBe(0);
    expect(went).toEqual([ROUTES.welcome]);
  });
  it('kiosk: uses the return seconds of the settings', () => {
    const h = harness();
    const went: string[] = [];
    const k = new KioskReturn({ deviceKind: 'kiosk', seconds: 3, go: (p) => void went.push(p), scheduler: h.scheduler });
    k.start();
    h.advance(3000);
    expect(went).toEqual([ROUTES.welcome]);
  });
  it('kiosk: goes only once', () => {
    const h = harness();
    const went: string[] = [];
    const k = new KioskReturn({ deviceKind: 'kiosk', seconds: 1, go: (p) => void went.push(p), scheduler: h.scheduler });
    k.start();
    h.advance(1000);
    h.advance(5000);
    expect(went.length).toBe(1);
  });
  it('kiosk: stop cancels the return', () => {
    const h = harness();
    const went: string[] = [];
    const k = new KioskReturn({ deviceKind: 'kiosk', go: (p) => void went.push(p), scheduler: h.scheduler });
    k.start();
    k.stop();
    h.advance(20000);
    expect(went).toEqual([]);
    expect(h.timers.size).toBe(0);
  });
  it('phone: shows the come back any time line, makes no timer and never returns', () => {
    const h = harness();
    const went: string[] = [];
    const k = new KioskReturn({ deviceKind: 'phone', go: (p) => void went.push(p), scheduler: h.scheduler });
    k.start();
    expect(k.state()).toEqual({ kiosk: false, remaining: 0, showBar: false, showComeBack: true });
    expect(h.timers.size).toBe(0);
    h.advance(60000);
    expect(went).toEqual([]);
  });
  it('treats an unknown device or a bad wait safely', () => {
    const h = harness();
    const k = new KioskReturn({ deviceKind: undefined, seconds: -5 as never, go: () => undefined, scheduler: h.scheduler });
    k.start();
    expect(k.state().kiosk).toBe(false);
    const k2 = new KioskReturn({ deviceKind: 'kiosk', seconds: Number.NaN, go: () => undefined, scheduler: h.scheduler });
    k2.start();
    expect(k2.state().remaining).toBe(10);
  });
  it('tells a listener on each second', () => {
    const h = harness();
    const k = new KioskReturn({ deviceKind: 'kiosk', seconds: 2, go: () => undefined, scheduler: h.scheduler });
    const seen: number[] = [];
    k.subscribe(() => seen.push(k.state().remaining));
    k.start();
    h.advance(1000);
    h.advance(1000);
    expect(seen).toEqual([2, 1, 0]);
  });
});
