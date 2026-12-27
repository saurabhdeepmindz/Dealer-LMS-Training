/**
 * @file    OutputEncoder.tsx
 * @module  Frontend
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-FE-01
 * @story   US-PLT01-003
 * @contract none
 * @hf      none (shell file, no screen)
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutputEncoder: render. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Show any server or user text through OutputEncoder; raw HTML is never set.
 */

import type { CSSProperties, ReactElement } from 'react';

type Tag = 'span' | 'p' | 'div' | 'strong' | 'em' | 'li' | 'td';
const TAGS: ReadonlySet<string> = new Set<Tag>(['span', 'p', 'div', 'strong', 'em', 'li', 'td']);

export interface OutputEncoderProps {
  /** The text to show. Anything that is not text or a number shows nothing. */
  readonly text: unknown;
  /** The element to put it in. Only a few plain elements are accepted; anything else becomes a span. */
  readonly as?: string;
  /** Keep line breaks (as a style, never as markup). */
  readonly multiline?: boolean;
}

/** Characters that change the direction of the text or are not printable. */
const HIDDEN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
const BREAKS = /[\r\n\u2028\u2029]+/g;

/**
 * OutputEncoder: render. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Show any server or user text through OutputEncoder; raw HTML is never set.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-FE-01
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-01
 * @contract none
 * @ac       AC-US-PLT01-003-01
 * @owasp A03 AC-SEC-PLT-15
 * @dependencies none (framework only)
 */
function OutputEncoderComponent({ text, as, multiline }: OutputEncoderProps): ReactElement {
  const Tag = (typeof as === 'string' && TAGS.has(as) ? as : 'span') as Tag;
  const clean = cleanText(text, multiline === true);
  const style: CSSProperties | undefined = multiline === true ? { whiteSpace: 'pre-wrap' } : undefined;
  return <Tag style={style}>{clean}</Tag>;
}

/** Text or a number as clean text; anything else as an empty text. */
function cleanText(value: unknown, keepBreaks: boolean): string {
  const text = typeof value === 'string' ? value : typeof value === 'number' && Number.isFinite(value) ? String(value) : '';
  const noHidden = text.replace(HIDDEN, '');
  return keepBreaks ? noHidden.replace(/\r\n?|\u2028|\u2029/g, '\n') : noHidden.replace(BREAKS, ' ');
}

/**
 * OutputEncoder.encode: the same cleaning for a place that is not a component (a page title, an attribute value).
 * In plain words: returns the text with hidden direction characters and control characters removed and line breaks made into spaces.
 */
function encode(value: unknown): string {
  return cleanText(value, false);
}

/**
 * OutputEncoder.render: Markup or script shown as text
 * In plain words: the one way to put text of a user, a file or a service on a page. React escapes the text, so a tag is shown as
 * characters and never runs; the component takes no markup prop and no children.
 *
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-01
 * @contract none
 * @ac       AC-US-PLT01-003-01
 */
export const OutputEncoder = Object.assign(OutputEncoderComponent, { encode });
