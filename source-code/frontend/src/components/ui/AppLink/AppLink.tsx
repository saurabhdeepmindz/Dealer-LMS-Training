/**
 * @file    AppLink.tsx
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: a link to another screen of the app. It is an ordinary anchor, so it looks and reads as before, and a plain
 * click moves through the Next.js router, so what was read stays in the cache. A click with a key or another button, and an
 * address outside the app, is left to the browser.
 */
'use client';

import type { AnchorHTMLAttributes, MouseEvent, ReactElement } from 'react';
import { moveTo } from '@/lib/navigation';

export type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { readonly href: string };

/** True for a plain click on an address of this app; only then does the router take the move. */
export function isAppMove(event: Pick<MouseEvent, 'button' | 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey' | 'defaultPrevented'>, href: string): boolean {
  const plain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  return plain && !event.defaultPrevented && href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/\\');
}

export function AppLink(props: AppLinkProps): ReactElement {
  const { href, onClick } = props;
  const click = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event);
    if (!isAppMove(event, href)) return;
    event.preventDefault();
    moveTo(href);
  };
  // the props are spread as given, so the attributes are written in the same order as before
  return <a {...props} onClick={click} />;
}
