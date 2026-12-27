/**
 * @file    use-idle-timer.spec.ts
 * @module  Frontend
 * @story   US-CUS02-008
 * @subtask ST-CUS02-008-FE-03
 * @tc      TC-CUS02-008-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the quiet-time count starts from the seconds of the session, shows the notice, counts down (red in the last 5 seconds), restarts on use or I am still here, ends the session once at zero, and a session ended by the server clears the screen and opens Session ended.
 */
import { IdleTimer, type IdleParts } from '@/features/auth/hooks/useIdleTimer';
import type { Scheduler } from '@/features/auth/hooks/useCountdown';

function harness(over: Partial<IdleParts> = {}, times = { idle: 90, notice: 20 }) {
  let time = 1_000_000;
  const timers = new Map<number, () => void>();
  let next = 1;
  const scheduler: Scheduler = { now: () => time, every: (fn) => { const id = next++; timers.set(id, fn); return id; }, cancel: (id) => void timers.delete(id) };
  const calls = { exit: 0, refetch: 0, expired: 0, clean: 0, order: [] as string[] };
  const parts: IdleParts = {
    scheduler,
    exit: async () => { calls.exit += 1; calls.order.push('exit'); },
    refetch: async () => { calls.refetch += 1; },
    expired: { handle: () => { calls.expired += 1; } },
    cleaner: { clear: async () => { calls.clean += 1; calls.order.push('clean'); } },
    connection: { online: () => true },
    ...over,
  };
  const timer = new IdleTimer(parts);
  timer.start(times.idle, times.notice);
  return { timer, calls, timers, advance(s: number) { for (let i = 0; i < s; i += 1) { time += 1000; [...timers.values()].forEach((fn) => fn()); } } };
}

describe('IdleTimer quiet time and notice', () => {
  it('starts quiet and shows the notice after the idle seconds', () => {
    const h = harness();
    expect(h.timer.snapshot()).toEqual({ phase: 'quiet', remaining: 20, red: false });
    h.advance(89);
    expect(h.timer.snapshot().phase).toBe('quiet');
    h.advance(1);
    expect(h.timer.snapshot()).toEqual({ phase: 'notice', remaining: 20, red: false });
  });
  it('counts down from the notice seconds and turns red in the last 5', () => {
    const h = harness();
    h.advance(90 + 14);
    expect(h.timer.snapshot()).toMatchObject({ phase: 'notice', remaining: 6, red: false });
    h.advance(1);
    expect(h.timer.snapshot()).toMatchObject({ remaining: 5, red: true });
    h.advance(3);
    expect(h.timer.snapshot()).toMatchObject({ remaining: 2, red: true });
  });
  it('uses the times it is given (tenant values), not constants', () => {
    const h = harness({}, { idle: 30, notice: 8 });
    h.advance(30);
    expect(h.timer.snapshot()).toMatchObject({ phase: 'notice', remaining: 8 });
  });
  it('use (touch, key, voice, video, quiz) restarts the quiet count', () => {
    const h = harness();
    h.advance(80);
    h.timer.use();
    h.advance(80);
    expect(h.timer.snapshot().phase).toBe('quiet');
    h.advance(10);
    expect(h.timer.snapshot().phase).toBe('notice');
  });
  it('use while the notice shows does not close it (only the choices do)', () => {
    const h = harness();
    h.advance(95);
    h.timer.use();
    expect(h.timer.snapshot().phase).toBe('notice');
  });
  it('I am still here closes the notice, restarts the count and reads the session so the server records the use', async () => {
    const h = harness();
    h.advance(100);
    await h.timer.stillHere();
    expect(h.timer.snapshot().phase).toBe('quiet');
    expect(h.calls.refetch).toBe(1);
    expect(h.calls.exit).toBe(0);
    h.advance(89);
    expect(h.timer.snapshot().phase).toBe('quiet');
    h.advance(1);
    expect(h.timer.snapshot().phase).toBe('notice');
  });
  it('I am still here with one second left keeps the session going', async () => {
    const h = harness();
    h.advance(90 + 19);
    expect(h.timer.snapshot().remaining).toBe(1);
    await h.timer.stillHere();
    h.advance(1);
    expect(h.calls.exit).toBe(0);
    expect(h.timer.snapshot().phase).toBe('quiet');
  });
  it('a ticket for I am still here outside the notice does nothing', async () => {
    const h = harness();
    await h.timer.stillHere();
    expect(h.calls.refetch).toBe(0);
  });
});

describe('IdleTimer ending', () => {
  it('Exit session ends at once', async () => {
    const h = harness();
    h.advance(100);
    await h.timer.exitNow();
    expect(h.calls.exit).toBe(1);
    expect(h.timer.snapshot().phase).toBe('ended');
  });
  it('the counter at zero ends the session, once', async () => {
    const h = harness();
    h.advance(110);
    await Promise.resolve();
    expect(h.calls.exit).toBe(1);
    expect(h.timer.snapshot().phase).toBe('ended');
    h.advance(30);
    expect(h.calls.exit).toBe(1);
  });
  it('a tap on Exit and the counter at zero together end the session once', async () => {
    const h = harness();
    h.advance(109);
    const tap = h.timer.exitNow();
    h.advance(1);
    await tap;
    expect(h.calls.exit).toBe(1);
  });
  it('without a connection at zero the personal details are cleared first and the end call is left to the retry', async () => {
    const h = harness({ connection: { online: () => false } });
    h.advance(110);
    await new Promise((r) => setTimeout(r, 0));
    expect(h.calls.order).toEqual(['clean', 'exit']);
  });
  it('stop cancels the timers', () => {
    const h = harness();
    h.timer.stop();
    expect(h.timers.size).toBe(0);
    h.advance(200);
    expect(h.timer.snapshot().phase).toBe('quiet');
  });
  it('new times from the server restart the quiet count', () => {
    const h = harness();
    h.advance(50);
    h.timer.start(120, 30);
    h.advance(100);
    expect(h.timer.snapshot().phase).toBe('quiet');
    h.advance(20);
    expect(h.timer.snapshot()).toMatchObject({ phase: 'notice', remaining: 30 });
  });
  it('tells listeners about every change', () => {
    const h = harness();
    let n = 0;
    h.timer.subscribe(() => { n += 1; });
    h.advance(95);
    expect(n).toBeGreaterThan(0);
  });
});

describe('IdleTimer.onServerEnd (TC-CUS02-008-S01, AC-SEC-CUS-21-01)', () => {
  it('stops the timers and sends the screen to the expired handler once, with no exit call', () => {
    const h = harness();
    h.advance(30);
    h.timer.onServerEnd();
    h.timer.onServerEnd();
    expect(h.calls.expired).toBe(1);
    expect(h.calls.exit).toBe(0);
    expect(h.timers.size).toBe(0);
    expect(h.timer.snapshot().phase).toBe('ended');
  });
  it('the notice does not show after the server ended the session', () => {
    const h = harness();
    h.timer.onServerEnd();
    h.advance(200);
    expect(h.timer.snapshot().phase).toBe('ended');
  });
});
