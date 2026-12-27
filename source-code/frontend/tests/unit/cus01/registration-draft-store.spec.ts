/**
 * @file    registration-draft-store.spec.ts
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the name, the number and the consent choices the customer typed are kept for this tab only, so that going to the
 * consent text and back does not lose them; they are forgotten at sign-in and at session end.
 */
import { RegistrationDraftStore, type DraftStorage } from '@/store/registration-draft.store';

const tab = (): DraftStorage & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v), removeItem: (k) => void data.delete(k) };
};

describe('RegistrationDraftStore', () => {
  it('has nothing at the start', () => {
    expect(new RegistrationDraftStore(tab()).read()).toBeUndefined();
  });

  it('keeps what is saved and merges later saves into it', () => {
    const store = new RegistrationDraftStore(tab());
    store.save({ name: 'Amit Verma', mobile: '9876543210' });
    store.save({ agreed: true, messages: false });
    expect(store.read()).toEqual({ name: 'Amit Verma', mobile: '9876543210', agreed: true, messages: false, improveLessons: false });
  });

  it('starts the choices as the HF consent page shows them (messages ticked, improve the lessons not)', () => {
    const store = new RegistrationDraftStore(tab());
    store.save({ name: 'A' });
    expect(store.read()).toMatchObject({ messages: true, improveLessons: false, agreed: false });
  });

  it('survives a new store on the same tab (a page load) but not another tab', () => {
    const storage = tab();
    new RegistrationDraftStore(storage).save({ name: 'Amit' });
    expect(new RegistrationDraftStore(storage).read()?.name).toBe('Amit');
    expect(new RegistrationDraftStore(tab()).read()).toBeUndefined();
  });

  it('forgets everything on clear', () => {
    const storage = tab();
    const store = new RegistrationDraftStore(storage);
    store.save({ name: 'Amit', registrationId: 'reg-1' });
    store.clear();
    expect(store.read()).toBeUndefined();
    expect(storage.data.size).toBe(0);
  });

  it('keeps the registration handle and the masked number for the code screen', () => {
    const store = new RegistrationDraftStore(tab());
    store.save({ registrationId: 'reg-1', maskedMobile: '+91 98XXXX4821', resendAfterSeconds: 30 });
    expect(store.read()).toMatchObject({ registrationId: 'reg-1', maskedMobile: '+91 98XXXX4821', resendAfterSeconds: 30 });
  });

  it('drops unknown fields and wrong types (a draft is only the fields it knows)', () => {
    const store = new RegistrationDraftStore(tab());
    store.save({ name: 'Amit', token: 'secret', agreed: 'yes' } as never);
    expect(Object.keys(store.read() ?? {})).not.toContain('token');
    expect(store.read()?.agreed).toBe(false);
  });

  it('cuts long text and returns a copy that cannot change the stored draft', () => {
    const store = new RegistrationDraftStore(tab());
    store.save({ name: 'x'.repeat(500) });
    const draft = store.read();
    expect(draft?.name.length).toBeLessThanOrEqual(80);
    (draft as { name: string }).name = 'changed';
    expect(store.read()?.name).not.toBe('changed');
  });

  it('ignores a damaged stored value', () => {
    const storage = tab();
    storage.setItem('cx-registration-draft', '{not json');
    expect(new RegistrationDraftStore(storage).read()).toBeUndefined();
  });

  it('works in memory when the tab has no storage, and when the storage refuses', () => {
    const memory = new RegistrationDraftStore(null);
    memory.save({ name: 'Amit' });
    expect(memory.read()?.name).toBe('Amit');
    const broken: DraftStorage = { getItem: () => { throw new Error('no'); }, setItem: () => { throw new Error('no'); }, removeItem: () => { throw new Error('no'); } };
    const store = new RegistrationDraftStore(broken);
    store.save({ name: 'Amit' });
    expect(store.read()?.name).toBe('Amit');
  });
});
