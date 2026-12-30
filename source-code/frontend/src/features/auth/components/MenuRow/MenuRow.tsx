/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/MenuRow/MenuRow.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-007-FE-03
 * @story US-CUS02-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */
import { AppLink } from '@/components/ui/AppLink';
import type { ReactElement } from 'react';

export type RowEnd = { readonly kind: 'percent'; readonly value: number } | { readonly kind: 'arrow' } | { readonly kind: 'none' };

export interface MenuRowProps {
  /** The path data of the icon (24 by 24 box). */
  readonly icon: string;
  readonly title: string;
  readonly sub: string;
  /** A link row goes to this address; a row without one is a button. */
  readonly href?: string;
  readonly end?: RowEnd;
  readonly danger?: boolean;
  readonly onPress?: () => void;
  readonly disabled?: boolean;
}

const SAFE = /^(\/|#|\?)/;
const safeHref = (href: string): string => (SAFE.test(href) && !href.startsWith('//') ? href : '#');
const percent = (v: number): number => (Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : 0);

function Icon({ d, size }: { d: string; size: number }): ReactElement {
  return <svg className="ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}

function End({ end }: { end: RowEnd | undefined }): ReactElement | null {
  if (end?.kind === 'percent') return <span className="pct">{percent(end.value)}%</span>;
  if (end?.kind === 'arrow') return <Icon d="m9 6 6 6-6 6" size={20} />;
  return null;
}

/**
 * Class RTM: ST-CUS02-007-FE-03 | US-CUS02-007 | none | criteria none of its own (platform controls apply)
 * @class MenuRow
 * In plain words: Draws cx-row, cx-row g pct, cx-row danger of the screen (CUS-20 Certificate earned; CUS-20 Hindi labels; CUS-20 Menu (main)). All text comes from UseText. Others use it: One row of the menu.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function MenuRow({ icon, title, sub, href, end, danger = false, onPress, disabled = false }: MenuRowProps): ReactElement {
  const body = (
    <>
      <Icon d={icon} size={22} />
      <span className="g"><b>{title}</b><small>{sub}</small></span>
      <End end={end} />
    </>
  );
  if (href !== undefined && !danger) return <AppLink className="cx-row" href={safeHref(href)}>{body}</AppLink>;
  return <button type="button" className={danger ? 'cx-row danger' : 'cx-row'} disabled={disabled} onClick={onPress}>{body}</button>;
}
