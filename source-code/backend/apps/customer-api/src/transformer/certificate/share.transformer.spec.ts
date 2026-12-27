/**
 * @file    share.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-004
 * @subtask ST-CUS07-004-BE-02
 * @tc      TC-CUS07-004-S02
 * @ac      AC-US-CUS07-004-03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the answer of the share call holds only the text, the picture address (when there is one) and the check link; a mobile number, dealer, full name, session
 * value or any other field of the input never comes out; a result that is not shaped as expected is refused.
 */
import { describe, expect, it } from 'vitest';
import { ShareTransformer } from './share.transformer.js';

const share = { text: 'Asha R. earned the Safety Ready certificate (SR-2027-000001). Check it here: https://x.example.com/check?serial=SR-2027-000001', pictureAddress: 'https://files.example.com/img?for=c1', checkLink: 'https://x.example.com/check?serial=SR-2027-000001' };

describe('ShareTransformer.toView', () => {
  it('answers text, picture address and check link', () => {
    expect(new ShareTransformer().toView(share)).toEqual({ data: share });
  });
  it('leaves the picture address out when there is none', () => {
    const { pictureAddress: _p, ...without } = share;
    expect(new ShareTransformer().toView(without)).toEqual({ data: without });
  });
  it('never lets a mobile number, dealer, full name or session value come out (TC-CUS07-004-S02)', () => {
    const dirty = { ...share, mobile: '9876543210', dealerName: 'North Motors', holder_name: 'Asha Kumari Rao', sessionId: 's-1', token: 'tok' } as never;
    const out = JSON.stringify(new ShareTransformer().toView(dirty));
    expect(out).not.toMatch(/9876543210|North Motors|Kumari|s-1|tok"/);
  });
  it('refuses a result that is not shaped as expected', () => {
    const t = new ShareTransformer();
    for (const bad of [null, undefined, 'x', {}, { ...share, text: '' }, { ...share, checkLink: '' }, { ...share, pictureAddress: 5 }]) {
      expect(() => t.toView(bad as never), JSON.stringify(bad)).toThrow(/ShareTransformer/);
    }
  });
});
