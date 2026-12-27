/**
 * @file    confirm-dialog.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-007
 * @subtask ST-CUS02-007-FE-04
 * @tc      supporting (no case id of its own); markup of HF-CUS-20 exit modal
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the confirmation dialog draws the HF scrim, modal, modal-head, modal-body and modal-foot with the text it is given (English or Hindi), calls confirm once, and cancels on Escape.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ConfirmDialog, once, isCancelKey } from '@/components/shared/ConfirmDialog';

const EN = { title: 'Exit session?', body: 'Your progress is saved. You will need to enter your mobile number again to come back.', confirmLabel: 'Exit session', cancelLabel: 'Stay here', closeLabel: 'Close' };
const HI = { title: 'सत्र समाप्त करें?', body: 'आपकी प्रगति सहेजी गई है।', confirmLabel: 'सत्र समाप्त करें', cancelLabel: 'यहीं रहें', closeLabel: 'बंद करें' };
const noop = () => undefined;
const draw = (text = EN, extra: Record<string, unknown> = {}) => renderToStaticMarkup(<ConfirmDialog open text={text} onConfirm={noop} onCancel={noop} {...extra} />);

describe('ConfirmDialog markup (HF-CUS-20 exit modal)', () => {
  it('uses the HF classes: scrim open > modal with head, body and foot', () => {
    const out = draw();
    expect(out).toContain('<div class="scrim open">');
    expect(out).toContain('class="modal" role="dialog" aria-modal="true" aria-labelledby="');
    expect(out).toContain('<div class="modal-head">');
    expect(out).toContain('<div class="modal-body">');
    expect(out).toContain('<div class="modal-foot">');
  });
  it('shows the title, the body and the two buttons in the HF order (Stay here, then Exit session)', () => {
    const out = draw();
    expect(out).toContain('Exit session?</h2>');
    expect(out).toContain('Your progress is saved. You will need to enter your mobile number again to come back.');
    expect(out.indexOf('btn btn-secondary')).toBeLessThan(out.indexOf('btn btn-primary'));
    expect(out).toContain('>Stay here</button>');
    expect(out).toContain('btn btn-primary" type="button">Exit session</button>');
  });
  it('has a labelled Close button', () => {
    expect(draw()).toContain('aria-label="Close"');
  });
  it('shows the Hindi text it is given', () => {
    const out = draw(HI);
    expect(out).toContain('सत्र समाप्त करें?</h2>');
    expect(out).toContain('यहीं रहें');
    expect(out).toContain('aria-label="बंद करें"');
  });
  it('draws nothing when it is closed', () => {
    expect(renderToStaticMarkup(<ConfirmDialog open={false} text={EN} onConfirm={noop} onCancel={noop} />)).toBe('');
  });
  it('disables both choices while the work is going on', () => {
    const out = draw(EN, { busy: true });
    expect(out.match(/disabled=""/g)?.length).toBeGreaterThanOrEqual(2);
  });
  it('encodes the text as text, never as markup', () => {
    const out = draw({ ...EN, title: '<img src=x onerror=alert(1)>' });
    expect(out).not.toContain('<img');
    expect(out).toContain('&lt;img');
  });
});

describe('ConfirmDialog behaviour helpers', () => {
  it('once() calls the function one time only, however many taps', () => {
    let n = 0;
    const f = once(() => { n += 1; });
    f(); f(); f();
    expect(n).toBe(1);
  });
  it('Escape cancels; other keys do not', () => {
    expect(isCancelKey('Escape')).toBe(true);
    expect(isCancelKey('Enter')).toBe(false);
  });
});
