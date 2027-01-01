/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/CodePage/CodePage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-02
 * @story US-CUS01-010
 * @contract API-AUTH-03
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

'use client';

import { useStore } from 'zustand';
import { createStore, type StoreApi } from 'zustand/vanilla';
import { signInMark } from '@/lib/offline/sign-in-mark';
// @fix DEF-CUS-038
import { createFormControl } from 'react-hook-form';
import { formResolver } from '@/lib/form-resolver';
import { readsCurrent } from '@/lib/reads-current';
import { loadPage } from '@/lib/navigation';
import { useEffect, useState, type ReactElement } from 'react';
import { ActionBar } from '@/components/ui/ActionBar';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { ROUTES, routeWith } from '@/constants/addressMap';
import { makeText, splitSlot, useLanguage, type TFunction } from '@/lib/use-text';
import { useHydrating } from '@/lib/use-hydrating';
import { tenantLookStore, type TenantLookStore } from '@/providers/tenant.provider';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { registrationDraftStore, type RegistrationDraftStore } from '@/store/registration-draft.store';
import { sessionStore, type DeviceKind, type SessionStore } from '@/store/session.store';
import { OtpBoxes } from '@/features/auth/components/OtpBoxes';
import { ResendLink, type ResendLinkProps } from '@/features/auth/components/ResendLink';
import { applyEntryLook } from '@/features/auth/components/WelcomePage';
import { CodeSchema, onlyDigits } from '@/features/auth/schemas/codeSchema';
import { useCountdown, type Scheduler } from '@/features/auth/hooks/useCountdown';
import { useEntry, type EntryQuery } from '@/features/auth/hooks/useEntry';
import { VerifyAction } from '@/features/auth/hooks/useVerifyCode';
import { CodeSendAction, type CodeSendOutcome } from '@/features/auth/hooks/useRequestCode';
import type { ProfileApi } from '@/features/auth/services/profile.service';
import { useAuthCalls } from '@/features/auth/hooks/useAuthCalls';
import { clearQueryCache } from '@/lib/query-client';
import type { Language } from '@/features/auth/types/auth.types';

export type CodeViewName = 'main' | 'expired' | 'locked';
export type CodeMessage = 'wrong' | 'failed' | 'rate' | 'sendFailed';

export interface CodeState {
  readonly code: string;
  readonly view: CodeViewName;
  readonly message?: CodeMessage;
  readonly triesLeft?: number;
  readonly busy: boolean;
  readonly lockSeconds: number;
  readonly waitMinutes: number;
  readonly maskedMobile: string;
  readonly resendSeconds: number;
}

export interface CodeDeps {
  readonly verify: Pick<VerifyAction, 'submit'>;
  readonly codes: Pick<CodeSendAction, 'send'>;
  readonly profile: Pick<ProfileApi, 'saveLanguage'>;
  readonly session: Pick<SessionStore, 'begin' | 'set'>;
  readonly draft: RegistrationDraftStore;
  readonly go: (href: string) => void;
  /** What was read for whoever used the device before. */
  readonly cache?: { clear(): void };
  readonly language: () => Language;
  readonly dealerToken?: string;
  readonly deviceKind?: DeviceKind;
}

const minutes = (seconds: number): number => Math.max(1, Math.ceil(seconds / 60));

/** The code screen, apart from React so that a journey can be tested with fakes. */
/** The form of react-hook-form that holds the code and checks it with the schema. */
function codeForm(schema: CodeSchema = new CodeSchema()) {
  return createFormControl<{ code: string }, unknown, { code: string }>({
    defaultValues: { code: '' },
    resolver: formResolver((v: { code: string }) => {
      const parsed = schema.parse(v.code);
      return parsed.ok ? { ok: true, value: { code: parsed.code } } : { ok: false, fields: { code: { key: parsed.key } } };
    }),
  });
}

export class CodeFlow {
  private readonly form = codeForm();
  /** The state of this screen, in a Zustand store of its own. */
  readonly api: StoreApi<CodeState>;
  private running: Promise<void> | null = null;

  /** 'kiosk' once the entry answer has said so. */
  private device?: DeviceKind;

  constructor(private readonly deps: CodeDeps) {
    this.device = deps.deviceKind;
    const d = deps.draft.read();
    const first: CodeState = { code: '', view: 'main', busy: false, lockSeconds: 0, waitMinutes: 0, maskedMobile: d?.maskedMobile ?? '', resendSeconds: d?.resendAfterSeconds ?? 0 };
    this.api = readsCurrent(createStore<CodeState>(() => first));
  }

  private get current(): CodeState {
    return this.api.getState();
  }

  state = (): CodeState => this.current;

  subscribe = (listener: () => void): (() => void) => this.api.subscribe(() => listener());

  /** The handle of the registration (from the draft); empty when the customer did not come through registration. */
  registrationId(): string {
    return this.deps.draft.read()?.registrationId ?? '';
  }

  useDevice(kind: DeviceKind): void {
    this.device = kind;
  }

  setCode(raw: string): void {
    this.set({ code: onlyDigits(raw), message: undefined, triesLeft: undefined });
  }

  /** CodePage.submit: only six digits are sent; the answer becomes the fixed text of its state. */
  submit(): Promise<void> {
    return this.once(async () => {
      if (this.current.view !== 'main') return;
      // the button shuts at the tap; the check of the code answers a moment later
      this.set({ busy: true });
      await this.form.handleSubmit(
        async ({ code }) => {
          this.set({ message: undefined });
          const ticket = this.deps.session.begin();
          const result = await this.deps.verify.submit({ registrationId: this.registrationId(), code });
          await this.answer(result, ticket);
        },
        () => this.set({ busy: false, message: 'wrong', triesLeft: undefined }),
      )();
    });
  }

  /** Send a new code (after an expired code). */
  sendNewCode(): Promise<void> {
    return this.once(async () => {
      this.set({ busy: true });
      const outcome = await this.deps.codes.send(this.registrationId());
      if (outcome.kind === 'sent') return this.set({ view: 'main', code: '', message: undefined, busy: false, maskedMobile: outcome.maskedMobile, resendSeconds: outcome.resendAfterSeconds });
      this.set({ busy: false, ...this.codeProblem(outcome) });
    });
  }

  /** The Resend link got its answer: a new number mask and empty boxes. */
  resent(outcome: CodeSendOutcome): void {
    if (outcome.kind === 'sent') this.set({ code: '', message: undefined, triesLeft: undefined, maskedMobile: outcome.maskedMobile });
  }

  /** The lock time is over: the boxes work again. */
  unlock(): void {
    this.set({ view: 'main', code: '', message: undefined, lockSeconds: 0 });
  }

  /** Change number: the registration handle is dropped so that a new number gets a new registration; the name stays in the draft. */
  changeNumber(): void {
    this.deps.draft.save({ registrationId: '', maskedMobile: '', resendAfterSeconds: 0 });
  }

  private async answer(result: Awaited<ReturnType<VerifyAction['submit']>>, ticket: number): Promise<void> {
    switch (result.kind) {
      case 'signed-in': return this.finish(result.answer, ticket);
      case 'wrong': return this.set({ busy: false, code: '', message: 'wrong', triesLeft: result.triesLeft });
      case 'expired': return this.set({ busy: false, view: 'expired' });
      case 'locked': return this.set({ busy: false, view: 'locked', code: '', lockSeconds: result.retryAfterSeconds });
      case 'rate-limited': return this.set({ busy: false, message: 'rate', waitMinutes: minutes(result.retryAfterSeconds) });
      default: return this.set({ busy: false, message: 'failed' });
    }
  }

  private async finish(answer: { name: string; language: Language; idleSeconds: number; noticeSeconds?: number }, ticket: number): Promise<void> {
    // a new sign-in on this device starts with nothing read for anyone before
    this.deps.cache?.clear();
    // @fix DEF-CUS-039: tips kept under an earlier sign-in are never sent under this one
    signInMark.renew();
    this.deps.session.set({ name: answer.name, language: answer.language, deviceKind: this.device ?? 'phone', idleSeconds: answer.idleSeconds, noticeSeconds: answer.noticeSeconds }, ticket);
    try {
      await this.deps.profile.saveLanguage(this.deps.language());
    } catch {
      // the choice stays on this device; saving it again is tried at the next sign-in
    }
    this.deps.draft.clear();
    this.deps.go(ROUTES.home);
  }

  private codeProblem(outcome: CodeSendOutcome): Partial<CodeState> {
    if (outcome.kind === 'wait') return { message: 'rate', waitMinutes: minutes(outcome.retryAfterSeconds) };
    return { message: outcome.kind === 'send-failed' ? 'sendFailed' : 'failed' };
  }

  private once(work: () => Promise<void>): Promise<void> {
    this.running ??= work().finally(() => {
      this.running = null;
    });
    return this.running;
  }

  private set(change: Partial<CodeState>): void {
    if (change.code !== undefined) this.form.setValue('code', change.code);
    this.api.setState({ ...this.current, ...change }, true);
  }
}

const MESSAGE_KEYS: Record<CodeMessage, string> = { wrong: 'auth.code.wrong', failed: 'auth.code.failed', rate: 'auth.code.rateLimited', sendFailed: 'auth.code.sendFailed' };

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

/** The locked alert: the time left counts down, and the screen is told when it reaches zero. */
function LockedAlert({ seconds, t, onDone, scheduler }: { seconds: number; t: TFunction; onDone: () => void; scheduler?: Scheduler }): ReactElement {
  const { remaining } = useCountdown(seconds, scheduler);
  useEffect(() => {
    if (remaining === 0) onDone();
  }, [remaining, onDone]);
  const [before, after] = splitSlot(t('auth.code.lockedBody', { time: '{time}' }), 'time') ?? [t('auth.code.lockedBody', { time: clock(remaining) }), ''];
  return (
    <AlertBanner kind="err" title={t('auth.code.lockedTitle')}>
      {before}
      <b>{clock(remaining)}</b>
      {after}
    </AlertBanner>
  );
}

export interface CodeViewProps {
  readonly state: CodeState;
  readonly flow: Pick<CodeFlow, 'setCode' | 'submit' | 'sendNewCode' | 'resent' | 'unlock' | 'changeNumber' | 'registrationId'>;
  readonly dealerToken?: string;
  readonly resend?: Pick<ResendLinkProps, 'action' | 'scheduler'>;
  readonly scheduler?: Scheduler;
  readonly store?: LanguageStore;
}

/** The picture of the code screen for one state; every text is the fixed text of its state, in the chosen language. */
export function CodeView({ state, flow, dealerToken, resend, scheduler, store = languageStore }: CodeViewProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const { view } = state;
  const next = { dealerToken, lang: language };
  const sent = splitSlot(t('auth.code.sentTo', { mobile: '{mobile}' }), 'mobile');
  const primary =
    view === 'locked' ? { label: t('auth.code.verify'), disabled: true }
    : view === 'expired' ? { label: t('auth.code.newCode'), onClick: () => void flow.sendNewCode(), disabled: state.busy }
    : { label: state.busy ? t('auth.code.verifying') : t('auth.code.verify'), onClick: () => void flow.submit(), disabled: state.busy };
  return (
    <>
      <div className="cx-body">
        <h1 className="cx-title">{t('auth.code.title')}</h1>
        <AssistantGreeting variant="compact" text={t('auth.code.assistant')} />
        {view === 'expired' ? <AlertBanner kind="warn" title={t('auth.code.expiredTitle')} text={t('auth.code.expiredBody')} /> : null}
        {view === 'locked' ? <LockedAlert seconds={state.lockSeconds} t={t} onDone={() => flow.unlock()} scheduler={scheduler} /> : null}
        {view === 'main' && sent ? (
          <p className="cx-sub" data-s="fs15">
            {sent[0]}<b><OutputEncoder text={state.maskedMobile} /></b>{sent[1]}{' '}
            <a className="cx-link" href={routeWith(ROUTES.register, next)} onClick={() => flow.changeNumber()}>{t('auth.code.changeNumber')}</a>
          </p>
        ) : null}
        <OtpBoxes value={state.code} onChange={(v) => flow.setCode(v)} bad={state.message === 'wrong' || view === 'locked'} off={view !== 'main' || state.busy} store={store} />
        {state.message ? (
          <div className="cx-err" data-s="err-c" id="oerr" role="alert">
            {t(MESSAGE_KEYS[state.message], { minutes: String(state.waitMinutes) })}
          </div>
        ) : null}
        {state.message === 'wrong' && state.triesLeft !== undefined ? <div className="cx-note" data-s="tc">{t('auth.code.triesLeft', { n: String(state.triesLeft) })}</div> : null}
        {view === 'main' ? <ResendLink registrationId={flow.registrationId()} seconds={state.resendSeconds} onOutcome={(o) => flow.resent(o)} action={resend?.action} scheduler={resend?.scheduler} store={store} /> : null}
      </div>
      <ActionBar primary={primary} secondary={view === 'locked' ? { label: t('auth.code.backToStart'), href: routeWith(ROUTES.welcome, next) } : undefined} />
    </>
  );
}

export interface CodePageProps {
  readonly dealerToken?: string;
  readonly lang?: string;
  readonly entryQuery?: EntryQuery;
  readonly flow?: CodeFlow;
  readonly lookStore?: TenantLookStore;
  readonly draft?: RegistrationDraftStore;
  readonly store?: LanguageStore;
  readonly deviceKind?: DeviceKind;
  readonly go?: (href: string) => void;
  readonly resend?: CodeViewProps['resend'];
}

/**
 * Class RTM: ST-CUS01-010-FE-02 | US-CUS01-010 | API-AUTH-03 | criteria AC-SEC-CUS-04-03
 * @class CodePage
 * @owasp A07 AC-SEC-CUS-04-03
 * Control (A07): The screen shows only the fixed text of each code state [New (front end: fixed text per state)]
 * In plain words: Draws cx-asst compact, cx-sub of the screen (CUS-04 Code expired; CUS-04 Enter the code (main); CUS-04 Too many wrong codes). All text comes from UseText.
 * @dependencies OtpBoxes (ST-CUS01-010-FE-03); ResendLink (ST-CUS01-010-FE-04); ActionBar (ST-CUS01-007-FE-19); UseText (ST-CUS01-007-FE-11); CodeSchema.parse (ST-CUS01-010-FE-08); SignInApi.verify (ST-CUS01-010-FE-07); SessionStore.set (ST-CUS01-010-FE-09); UseText.useText (ST-CUS01-007-FE-11)
 */
export function CodePage({ dealerToken, entryQuery, flow, lookStore = tenantLookStore, draft = registrationDraftStore, store = languageStore, deviceKind, go = loadPage, resend }: CodePageProps): ReactElement {
  const calls = useAuthCalls();
  const [screen] = useState(() => flow ?? new CodeFlow({ verify: new VerifyAction(), codes: new CodeSendAction(), profile: calls.profile(), cache: { clear: () => clearQueryCache() }, session: sessionStore, draft, go, language: () => store.current(), dealerToken, deviceKind }));
  const state = useStore(screen.api);
  const entry = useEntry({ dealerToken }, entryQuery);
  const known = screen.registrationId() !== '';
  const hydrating = useHydrating();
  useEffect(() => applyEntryLook(lookStore, entry), [entry, lookStore]);
  // The entry answer is the one that says the device is a kiosk (DEF-CUS-007, DEF-CUS-016).
  const kiosk = entry.status === 'resolved' && entry.answer.kiosk === true;
  useEffect(() => {
    if (kiosk) screen.useDevice('kiosk');
  }, [kiosk]);
  // A customer who comes with "I already registered" has no registration in this tab: registration finds the number and offers the code.
  useEffect(() => {
    if (!known) go(routeWith(ROUTES.register, { dealerToken, lang: store.current() }));
  }, [known, go, dealerToken, store]);
  if (hydrating || !known) return <div className="cx-body" aria-busy="true" />;
  return <CodeView state={state} flow={screen} dealerToken={dealerToken} resend={resend} store={store} />;
}
