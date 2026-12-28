/**
 * @file    guide-card-store.spec.ts
 * @module  Frontend
 * @story   US-CUS03-012
 * @subtask ST-CUS03-012-FE-03
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the sound switch and the expand switch of the guide card are kept in browser memory for this session only: set, read, clear; nothing is written to a device storage and a value that is not true or false changes nothing.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GuideCardStore, guideCardStore } from '@/store/guide-card.store';

describe('GuideCardStore', () => {
  it('starts with the sound on and the card not expanded', () => {
    const s = new GuideCardStore();
    expect(s.snapshot()).toEqual({ sound: true, expanded: false });
  });
  it('sets and reads the sound flag', () => {
    const s = new GuideCardStore();
    s.setSound(false);
    expect(s.snapshot().sound).toBe(false);
    s.setSound(true);
    expect(s.snapshot().sound).toBe(true);
  });
  it('sets and reads the expanded flag', () => {
    const s = new GuideCardStore();
    s.setExpanded(true);
    expect(s.snapshot().expanded).toBe(true);
    s.setExpanded(false);
    expect(s.snapshot().expanded).toBe(false);
  });
  it('ignores a value that is not true or false', () => {
    const s = new GuideCardStore();
    s.setSound('no' as unknown as boolean);
    s.setExpanded(1 as unknown as boolean);
    expect(s.snapshot()).toEqual({ sound: true, expanded: false });
  });
  it('tells every reader when a flag changes, and nobody when it does not', () => {
    const s = new GuideCardStore();
    let n = 0;
    const off = s.subscribe(() => { n += 1; });
    s.setSound(false);
    s.setSound(false);
    s.setExpanded(true);
    expect(n).toBe(2);
    off();
    s.setExpanded(false);
    expect(n).toBe(2);
  });
  it('keeps the same snapshot object while nothing changes (so a screen does not draw again for nothing)', () => {
    const s = new GuideCardStore();
    const a = s.snapshot();
    s.setSound(true);
    expect(s.snapshot()).toBe(a);
  });
  it('clear puts everything back and keeps nothing', () => {
    const s = new GuideCardStore();
    s.setSound(false);
    s.setExpanded(true);
    s.clear();
    expect(s.snapshot()).toEqual({ sound: true, expanded: false });
  });
  it('is kept in memory only: the file touches no device storage and no cookie', () => {
    const text = readFileSync(fileURLToPath(new URL('../../../src/store/guide-card.store.ts', import.meta.url)), 'utf8');
    expect(text).not.toMatch(/localStorage|sessionStorage|document\.cookie|indexedDB/);
  });
  it('has one shared store for the running screens', () => {
    expect(guideCardStore).toBeInstanceOf(GuideCardStore);
  });
});
