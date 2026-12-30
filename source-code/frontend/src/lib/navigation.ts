/**
 * @file    navigation.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: the one place that moves between screens. Every move is a full page load, so no earlier screen is kept in the page
 * and the memory of the page starts empty.
 */
export interface AppRouter {
  push(href: string): void;
}

let router: AppRouter | null = null;

export function setAppRouter(next: AppRouter | null): void {
  router = next;
}

/** The same page again (Try again on a screen that could not start). */
export function reloadPage(): void {
  if (typeof window !== 'undefined') window.location.reload();
}

/** A move to another screen: a full page load. */
export function loadPage(href: string): void {
  if (typeof window !== 'undefined') window.location.assign(href);
}

/** The server refused the session: a full load that leaves no step to go Back to. */
export function replacePage(href: string): void {
  if (typeof window !== 'undefined') window.location.replace(href);
}
