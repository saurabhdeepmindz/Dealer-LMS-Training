/**
 * @file    code-schema.spec.ts
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-08
 * @ac      AC-US-CUS01-010-11 (AC-SEC-CUS-04-08)
 * @tc      TC-CUS01-010-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: anything but digits that is typed or pasted into the code boxes is dropped, and only six digits are ever sent;
 * hostile text, letters, spaces and look-alike digits of other scripts never reach the server.
 */
import { CodeSchema, onlyDigits } from '@/features/auth/schemas/codeSchema';

const parse = (v: unknown) => new CodeSchema().parse(v);

describe('CodeSchema', () => {
  it('TC-CUS01-010-S02 accepts exactly six digits and returns them as text', () => {
    expect(parse('482159')).toEqual({ ok: true, code: '482159' });
  });

  it.each([['48 21 59', '482159'], ['482-159', '482159'], [' 482159\n', '482159'], ['4a8b2c1d5e9', '482159'], ['code: 482159.', '482159']])('TC-CUS01-010-S02 drops what is not a digit from %j and keeps %s', (input, code) => {
    expect(parse(input)).toEqual({ ok: true, code });
  });

  it.each(['', '12345', '1234567', 'abcdef', '12 34', '<script>alert(1)</script>', "' OR 1=1 --", '../../etc/passwd', '%00%00%00%00%00%00', null, undefined, 123456, {}, ['1', '2', '3', '4', '5', '6']])('TC-CUS01-010-S02 refuses %j and sends nothing', (input) => {
    const r = parse(input);
    expect(r.ok).toBe(false);
    expect(r).not.toHaveProperty('code');
  });

  it('TC-CUS01-010-S02 does not accept digits of other scripts or full-width digits', () => {
    expect(parse('١٢٣٤٥٦').ok).toBe(false);
    expect(parse('１２３４５６').ok).toBe(false);
    expect(parse('१२३४५६').ok).toBe(false);
  });

  it('TC-CUS01-010-S02 whatever it returns is exactly six ASCII digits', () => {
    for (const input of ['123456', 'x1x2x3x4x5x6x', '9 9 9 9 9 9']) {
      const r = parse(input);
      expect(r.ok && /^[0-9]{6}$/.test(r.code)).toBe(true);
    }
  });

  it('names the field and gives a fixed message for a refusal (the typed text is not echoed)', () => {
    const r = parse('<script>');
    expect(r).toMatchObject({ ok: false, field: 'code' });
    expect(JSON.stringify(r)).not.toContain('script');
  });

  it('onlyDigits keeps ASCII digits and cuts at six for the boxes', () => {
    expect(onlyDigits('12 ab 34567890')).toBe('123456');
    expect(onlyDigits(undefined)).toBe('');
  });
});
