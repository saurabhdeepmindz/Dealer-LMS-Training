/**
 * @file    use-countdown.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the countdown starts from the seconds given, goes down each second by the clock it is given (a slow timer does not
 * make it late), stops at zero and cleans up its timer when the screen closes.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { Countdown, useCountdown, type Scheduler } from '@/features/auth/hooks/useCountdown';

function harness() {
  let time = 1_000_000;
  const timers = new Map<number, () => void>();
  let next = 1;
  const scheduler: Scheduler = {
    now: () => time,
    every: (fn) => { const id = next++; timers.set(id, fn); return id; },
    cancel: (id) => void timers.delete(id),
  };
  return { scheduler, timers, advance(ms: number) { time += ms; timers.forEach((fn) => fn()); } };
}

describe('useCountdown', () => {
  it('starts from the seconds given', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    c.start(30);
    expect(c.remaining()).toBe(30);
  });

  it('goes down by one each second', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    c.start(3);
    h.advance(1000);
    expect(c.remaining()).toBe(2);
    h.advance(1000);
    expect(c.remaining()).toBe(1);
  });

  it('stops at zero, tells its readers and cancels its timer', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    const seen: number[] = [];
    c.subscribe(() => seen.push(c.remaining()));
    c.start(2);
    h.advance(1000);
    h.advance(1000);
    h.advance(1000);
    expect(c.remaining()).toBe(0);
    expect(h.timers.size).toBe(0);
    expect(seen).toEqual([2, 1, 0]);
  });

  it('is not late when the timer is slow: it counts by the clock', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    c.start(30);
    h.advance(12_500);
    expect(c.remaining()).toBe(18);
  });

  it('is exact at the limit: 1 second left is shown until the last second has passed', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    c.start(1);
    h.advance(999);
    expect(c.remaining()).toBe(1);
    h.advance(1);
    expect(c.remaining()).toBe(0);
  });

  it('restarts from new seconds and keeps one timer only', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    c.start(5);
    c.start(10);
    expect(c.remaining()).toBe(10);
    expect(h.timers.size).toBe(1);
  });

  it('cleans up the timer when the screen closes (stop)', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    c.start(5);
    c.stop();
    expect(h.timers.size).toBe(0);
  });

  it('does not start for zero, a negative number or a value that is not a number', () => {
    const h = harness();
    const c = new Countdown(h.scheduler);
    for (const v of [0, -4, Number.NaN, '9' as never, undefined as never]) { c.start(v); expect(c.remaining()).toBe(0); }
    expect(h.timers.size).toBe(0);
  });

  it('is a hook that shows the seconds it was given at the first draw', () => {
    const View = () => <i>{useCountdown(30, harness().scheduler).remaining}</i>;
    expect(renderToStaticMarkup(<View />)).toBe('<i>30</i>');
  });
});
