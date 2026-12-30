/**
 * @file    navigation.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: the one place that moves between screens. A forward move uses the Next.js router, so what was read stays in the
 * cache. Every end of a session is a full page load, which also empties the memory of the page.
 */
export interface AppRouter {
  push(href: string): void;
}

let router: AppRouter | null = null;

export function setAppRouter(next: AppRouter | null): void {
  router = next;
}

/** A forward move inside the app; a full load when the router is not there yet. */
export function moveTo(href: string): void {
  if (router) router.push(href);
  else if (typeof window !== 'undefined') window.location.assign(href);
}

/** The same page again (Try again on a screen that could not start). */
export function reloadPage(): void {
  if (typeof window !== 'undefined') window.location.reload();
}

/** The end of a session (sign-out, idle end, kiosk return): a full page load. */
export function loadPage(href: string): void {
  if (typeof window !== 'undefined') window.location.assign(href);
}

/** The server refused the session: a full load that leaves no step to go Back to. */
export function replacePage(href: string): void {
  if (typeof window !== 'undefined') window.location.replace(href);
}
