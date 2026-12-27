/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/shared/ConfirmDialog/ConfirmDialog.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-007-FE-04
 * @story US-CUS02-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */
'use client';

import { useEffect, useId, useMemo, useRef, type ReactElement } from 'react';

/** The words of the dialog; the screen gives them in the language of the customer (UseText). */
export interface ConfirmText {
  readonly title: string;
  readonly body: string;
  readonly confirmLabel: string;
  readonly cancelLabel: string;
  readonly closeLabel: string;
}

export interface ConfirmDialogProps {
  readonly open: boolean;
  readonly text: ConfirmText;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
  /** True while the work of the confirm goes on: both choices are off so a second tap does nothing. */
  readonly busy?: boolean;
}

/** A function that runs its first call only. */
export function once(fn: () => void): () => void {
  let done = false;
  return () => {
    if (done) return;
    done = true;
    fn();
  };
}

/** The key that closes the dialog. */
export const isCancelKey = (key: string): boolean => key === 'Escape';

/**
 * Class RTM: ST-CUS02-007-FE-04 | US-CUS02-007 | none | criteria none of its own (platform controls apply)
 * @class ConfirmDialog
 * In plain words: Draws scrim, modal, modal-head, modal-foot, btn-primary, btn-secondary of the screen (CUS-20 Certificate earned; CUS-20 Hindi labels; CUS-20 Menu (main)). All text comes from UseText. Others use it: Ask a yes or no question with two buttons (Stay here, Exit session); used by any screen.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ConfirmDialog({ open, text, onConfirm, onCancel, busy = false }: ConfirmDialogProps): ReactElement | null {
  const titleId = useId();
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const confirmOnce = useMemo(() => once(onConfirm), [onConfirm, open]);
  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent): void => { if (isCancelKey(e.key)) onCancel(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return (
    <div className="scrim open">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="modal-head">
          <div><h2 id={titleId}>{text.title}</h2></div>
          <button className="btn btn-text sm" type="button" aria-label={text.closeLabel} disabled={busy} onClick={onCancel}>
            <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="modal-body"><p style={{ margin: 0 }}>{text.body}</p></div>
        <div className="modal-foot">
          <button className="btn btn-secondary" type="button" ref={cancelRef} disabled={busy} onClick={onCancel}>{text.cancelLabel}</button>
          <button className="btn btn-primary" type="button" disabled={busy} onClick={confirmOnce}>{text.confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
