/**
 * @file    auth-feature-door.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the public door of the auth feature lets other code reach the four screens and the two clients, and nothing else
 * (rule F7: other features import only from here).
 */
import * as door from '@/features/auth';

describe('AuthFeatureDoor', () => {
  it('exports the four screens, the consent client and the profile client', () => {
    expect(Object.keys(door).sort()).toEqual(['CodePage', 'ConsentApi', 'ConsentPage', 'IdleGuard', 'MenuPage', 'ProfileApi', 'RegisterPage', 'SessionEndedPage', 'WelcomePage']);
  });

  it('exports the screens as components and the clients as classes', () => {
    for (const page of [door.WelcomePage, door.RegisterPage, door.ConsentPage, door.CodePage]) expect(typeof page).toBe('function');
    expect(typeof new door.ProfileApi({ patch: async () => ({}) }).saveLanguage).toBe('function');
    expect(typeof new door.ConsentApi({ get: async () => ({}), post: async () => ({}) } as never).notice).toBe('function');
  });

  it('keeps the inside of the feature behind the door (flows, services of sign-in, schemas and stores are not exported)', () => {
    const names = Object.keys(door);
    for (const inside of ['RegisterFlow', 'CodeFlow', 'SignInApi', 'RegistrationApi', 'CodeRequestApi', 'EntryApi', 'CodeSchema', 'RegisterSchema', 'OtpBoxes', 'FormField']) {
      expect(names).not.toContain(inside);
    }
  });
});
