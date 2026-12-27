/**
 * @file    register-schema.spec.ts
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-09
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the registration form is checked before anything is sent: the name has 2 to 80 characters, the number has ten digits
 * (a leading +91 is allowed) and the agreement box is ticked; a wrong form gives the exact field messages and sends nothing.
 */
import { RegisterSchema } from '@/features/auth/schemas/registerSchema';

const parse = (over: Record<string, unknown> = {}) => new RegisterSchema().parse({ name: 'Amit Verma', mobile: '9876543210', agreed: true, ...over } as never);

describe('RegisterSchema', () => {
  it('accepts a good form and returns the clean values with the number as +91 and ten digits', () => {
    expect(parse()).toEqual({ ok: true, value: { name: 'Amit Verma', mobile: '+919876543210' } });
  });

  it.each(['9876543210', '+919876543210', '+91 98765 43210', '98765-43210', ' 9876543210 '])('accepts the number %j', (mobile) => {
    expect(parse({ mobile })).toMatchObject({ ok: true, value: { mobile: '+919876543210' } });
  });

  it.each(['', '   ', 'A', 'x'.repeat(81)])('refuses the name %j with "Please enter your name."', (name) => {
    expect(parse({ name })).toMatchObject({ ok: false, fields: { name: { message: 'Please enter your name.' } } });
  });

  it.each(['98765', '98765432101', '+9198765', 'abcdefghij', '+1 9876543210', '98765 4321 0 1'])('refuses the number %j with "Enter a 10-digit mobile number."', (mobile) => {
    expect(parse({ mobile })).toMatchObject({ ok: false, fields: { mobile: { message: 'Enter a 10-digit mobile number.' } } });
  });

  it('refuses an unticked box with "Please agree to continue."', () => {
    expect(parse({ agreed: false })).toMatchObject({ ok: false, fields: { agreed: { message: 'Please agree to continue.' } } });
  });

  it('reports every wrong field at once, with the text keys of the screen', () => {
    const r = parse({ name: '', mobile: '1', agreed: false });
    expect(r).toMatchObject({ ok: false, fields: { name: { key: 'auth.register.nameError' }, mobile: { key: 'auth.register.mobileError' }, agreed: { key: 'auth.register.agreeError' } } });
  });

  it('keeps letters of any script, marks, spaces, dots, apostrophes and hyphens in a name, and trims and joins spaces', () => {
    expect(parse({ name: '  राहुल   वर्मा ' })).toMatchObject({ ok: true, value: { name: 'राहुल वर्मा' } });
    expect(parse({ name: "Mary-Ann O'Brien Jr." })).toMatchObject({ ok: true });
  });

  it.each(['<script>alert(1)</script>', 'Amit<img src=x>', 'Amit 123', 'Amit\u0000', 'Amit\u202Evil'])('refuses the name %j (markup, digits or control characters)', (name) => {
    expect(parse({ name })).toMatchObject({ ok: false, fields: { name: expect.anything() } });
  });

  it('sends nothing (no value) when the form is wrong', () => {
    expect(parse({ name: '' })).not.toHaveProperty('value');
  });

  it('refuses a non-text value without failing', () => {
    expect(parse({ name: 7, mobile: null })).toMatchObject({ ok: false });
  });
});
