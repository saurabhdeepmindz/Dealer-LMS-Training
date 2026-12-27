/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/constants/addressMap.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-22
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action extend  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-22 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AddressMap
 * In plain words: The one list of screen addresses.
 * @dependencies none beyond the platform base
 */
// All page addresses are written here, once (rule F18). Add each address as its page is built.
export const ROUTES = {
  welcome: '/',
  register: '/register',
  consent: '/consent',
  code: '/code',
  home: '/home',
  menu: '/menu',
  ended: '/ended',
  certificate: '/certificate',
} as const;

export const LEGACY_ADDRESSES: Record<string, string> = {};

/** AddressMap.routes: an address with its parameters (the dealer token and the language travel in the address, never in storage). */
export function routeWith(path: string, params?: Readonly<Record<string, string | undefined>>): string {
  const parts = Object.entries(params ?? {})
    .filter(([, v]) => typeof v === 'string' && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v as string)}`);
  return parts.length ? `${path}?${parts.join('&')}` : path;
}
