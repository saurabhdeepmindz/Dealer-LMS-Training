/**
 * @file    language-store.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-21
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the chosen language (en or hi) is kept on the device; only those two values are accepted; every reader is told at once.
 */
import { LanguageStore, type KeyValueStorage } from '@/store/language.store';

const memory = (): KeyValueStorage & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
};

describe('LanguageStore', () => {
  it('starts in English when nothing asks for another language', () => {
    expect(new LanguageStore().current()).toBe('en');
  });

  it('starts in the language the address asks for', () => {
    expect(new LanguageStore(null, 'hi').current()).toBe('hi');
  });

  it('prefers the address over the stored value, then the stored value over English', () => {
    const storage = memory();
    storage.setItem('cx-language', 'hi');
    expect(new LanguageStore(storage).current()).toBe('hi');
    expect(new LanguageStore(storage, 'en').current()).toBe('en');
  });

  it('stores en or hi and refuses everything else (script text included)', () => {
    const store = new LanguageStore();
    expect(store.set('hi')).toBe('hi');
    for (const bad of ['fr', 'HI', '', '<script>alert(1)</script>', null, undefined, 3]) {
      expect(store.set(bad as never)).toBe('hi');
      expect(store.current()).toBe('hi');
    }
  });

  it('tells every reader at once, once per change, and stops after unsubscribe', () => {
    const store = new LanguageStore();
    const seen: string[] = [];
    const off = store.subscribe(() => seen.push(store.current()));
    store.set('hi');
    store.set('hi');
    store.set('en');
    expect(seen).toEqual(['hi', 'en']);
    off();
    store.set('hi');
    expect(seen).toHaveLength(2);
  });

  it('keeps the choice on the device so the next screen and the next visit read it', () => {
    const storage = memory();
    new LanguageStore(storage).set('hi');
    expect(storage.data.get('cx-language')).toBe('hi');
    expect(new LanguageStore(storage).current()).toBe('hi');
  });

  it('still works when the device refuses to store', () => {
    const broken: KeyValueStorage = { getItem: () => { throw new Error('no'); }, setItem: () => { throw new Error('no'); } };
    const store = new LanguageStore(broken);
    expect(store.set('hi')).toBe('hi');
    expect(store.current()).toBe('hi');
  });
});
