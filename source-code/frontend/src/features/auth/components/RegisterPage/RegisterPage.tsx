/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-02
 * @story US-CUS01-008
 * @contract API-AUTH-01, API-AUTH-02
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

'use client';

import { useStore } from 'zustand';
// @fix DEF-CUS-038
import { createFormControl } from 'react-hook-form';
import { formResolver } from '@/lib/form-resolver';
import { createStore, type StoreApi } from 'zustand/vanilla';
import { readsCurrent } from '@/lib/reads-current';
import { loadPage } from '@/lib/navigation';
import { useEffect, useState, type ReactElement } from 'react';
import { ActionBar } from '@/components/ui/ActionBar';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { FormField } from '@/components/ui/FormField';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';
import { ROUTES, routeWith } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { registrationDraftStore, type RegistrationDraftStore } from '@/store/registration-draft.store';
import { AgreeCheck } from '@/features/auth/components/AgreeCheck';
import { DealerLine } from '@/features/auth/components/DealerLine';
import { WelcomeView, applyEntryLook } from '@/features/auth/components/WelcomePage';
import { tenantLookStore, type TenantLookStore } from '@/providers/tenant.provider';
import { RegisterSchema } from '@/features/auth/schemas/registerSchema';
import { useEntry, type EntryQuery } from '@/features/auth/hooks/useEntry';
import { RegisterAction } from '@/features/auth/hooks/useRegister';
import { CodeSendAction } from '@/features/auth/hooks/useRequestCode';
import type { Language } from '@/features/auth/types/auth.types';

export type RegisterViewName = 'form' | 'already' | 'sms-failed' | 'wait' | 'error';

export interface RegisterState {
  readonly name: string;
  readonly mobile: string;
  readonly agreed: boolean;
  /** The keys of the field messages (shown in the chosen language). */
  readonly errors: { readonly name?: string; readonly mobile?: string; readonly agreed?: string };
  readonly view: RegisterViewName;
  readonly busy: boolean;
  readonly waitMinutes: number;
}

export interface RegisterDeps {
  readonly register: Pick<RegisterAction, 'submit'>;
  readonly codes: Pick<CodeSendAction, 'send'>;
  readonly draft: RegistrationDraftStore;
  readonly go: (href: string) => void;
  readonly dealerToken?: string;
  readonly language: () => Language;
  readonly schema?: Pick<RegisterSchema, 'parse'>;
}

/** A refusal of the server that names fields (the client's error carries a status and the field list). */
function fieldRefusal(error: unknown): ReadonlyArray<{ name: string }> | null {
  const e = error as { status?: unknown; fields?: unknown } | null;
  return e && e.status === 422 && Array.isArray(e.fields) ? (e.fields as ReadonlyArray<{ name: string }>) : null;
}

/** The three fields of the form. */
interface RegisterFields {
  name: string;
  mobile: string;
  agreed: boolean;
}

/** The form of react-hook-form that holds the fields and checks them with the schema. */
function registerForm(values: RegisterFields, schema: Pick<RegisterSchema, 'parse'>) {
  return createFormControl<RegisterFields, unknown, { name: string; mobile: string }>({
    defaultValues: values,
    resolver: formResolver((v: RegisterFields) => schema.parse(v)),
  });
}

const FIELD_KEYS: Record<string, 'name' | 'mobile'> = { name: 'name', mobile: 'mobile' };

/** The form of the registration screen, apart from React so that a journey can be tested with fakes. */
export class RegisterFlow {
  /** The state of this screen, in a Zustand store of its own. */
  readonly api: StoreApi<RegisterState>;
  private registrationId = '';
  private running: Promise<void> | null = null;
  private readonly form: ReturnType<typeof registerForm>;

  constructor(private readonly deps: RegisterDeps) {
    const d = deps.draft.read();
    this.registrationId = '';
    const first: RegisterState = { name: d?.name ?? '', mobile: d?.mobile ?? '', agreed: d?.agreed ?? false, errors: {}, view: 'form', busy: false, waitMinutes: 0 };
    this.api = readsCurrent(createStore<RegisterState>(() => first));
    this.form = registerForm({ name: first.name, mobile: first.mobile, agreed: first.agreed }, deps.schema ?? new RegisterSchema());
  }

  private get current(): RegisterState {
    return this.api.getState();
  }

  state = (): RegisterState => this.current;

  subscribe = (listener: () => void): (() => void) => this.api.subscribe(() => listener());

  setName(name: string): void {
    this.deps.draft.save({ name });
    this.set({ name, errors: { ...this.current.errors, name: undefined } });
  }

  setMobile(mobile: string): void {
    this.deps.draft.save({ mobile });
    this.set({ mobile, errors: { ...this.current.errors, mobile: undefined } });
  }

  setAgreed(agreed: boolean): void {
    this.set({ agreed, errors: { ...this.current.errors, agreed: undefined } });
  }

  /** The customer leaves for the consent text: what was typed is kept first. */
  keepDraft(): void {
    this.deps.draft.save({ name: this.current.name, mobile: this.current.mobile, agreed: this.current.agreed });
  }

  /** RegisterPage.submit: check the fields, register, then ask for the code; a second tap while a call is open sends nothing. */
  submit(): Promise<void> {
    return this.once(() => {
      // the button shuts at the tap; the check of the fields answers a moment later
      this.set({ busy: true });
      return this.form.handleSubmit(
        async (value) => {
          this.set({ errors: {} });
          await this.register(value);
        },
        (wrong) => this.set({ errors: { name: wrong.name?.message, mobile: wrong.mobile?.message, agreed: wrong.agreed?.message }, view: 'form', busy: false }),
      )();
    });
  }

  /** Ask for the code again with the registration already made (Send me a code to sign in, Try again). */
  sendCode(): Promise<void> {
    if (!this.registrationId) return this.submit();
    return this.once(async () => {
      this.set({ busy: true });
      await this.askCode();
    });
  }

  /** Use another number / Change the number: the form is shown again with the name kept and the number open for typing. */
  changeNumber(): void {
    this.registrationId = '';
    this.deps.draft.save({ mobile: '', registrationId: '' });
    this.set({ mobile: '', view: 'form', errors: {}, busy: false });
  }

  private async register(value: { name: string; mobile: string }): Promise<void> {
    const { draft, dealerToken } = this.deps;
    const consent = { learningRecord: true as const, messages: draft.read()?.messages ?? true, improveLessons: draft.read()?.improveLessons ?? false };
    const outcome = await this.deps.register.submit({ ...value, dealerToken: dealerToken ?? '', language: this.deps.language(), consent });
    if (outcome.kind === 'failed') return this.set(this.failure(outcome.error));
    this.registrationId = outcome.registrationId;
    draft.save({ registrationId: outcome.registrationId });
    if (outcome.alreadyRegistered) return this.set({ view: 'already', busy: false });
    await this.askCode();
  }

  private async askCode(): Promise<void> {
    const outcome = await this.deps.codes.send(this.registrationId);
    if (outcome.kind === 'sent') {
      this.deps.draft.save({ registrationId: this.registrationId, maskedMobile: outcome.maskedMobile, resendAfterSeconds: outcome.resendAfterSeconds });
      this.deps.go(routeWith(ROUTES.code, { dealerToken: this.deps.dealerToken, lang: this.deps.language() }));
      return;
    }
    if (outcome.kind === 'wait') return this.set({ view: 'wait', busy: false, waitMinutes: Math.max(1, Math.ceil(outcome.retryAfterSeconds / 60)) });
    this.set({ view: outcome.kind === 'send-failed' ? 'sms-failed' : 'error', busy: false });
  }

  private failure(error: unknown): Partial<RegisterState> {
    const fields = fieldRefusal(error);
    if (fields) {
      const errors: { name?: string; mobile?: string } = {};
      for (const f of fields) if (FIELD_KEYS[f.name]) errors[FIELD_KEYS[f.name]!] = `auth.register.${f.name}Error`;
      if (errors.name || errors.mobile) return { errors, view: 'form', busy: false };
    }
    return { view: 'error', busy: false };
  }

  private once(work: () => Promise<void>): Promise<void> {
    this.running ??= work().finally(() => {
      this.running = null;
    });
    return this.running;
  }

  private set(change: Partial<RegisterState>): void {
    for (const field of ['name', 'mobile', 'agreed'] as const) {
      const value = change[field];
      if (value !== undefined) this.form.setValue(field, value);
    }
    this.api.setState({ ...this.current, ...change }, true);
  }
}

export interface RegisterViewProps {
  readonly state: RegisterState;
  readonly dealerName: string;
  readonly dealerToken?: string;
  readonly flow: Pick<RegisterFlow, 'setName' | 'setMobile' | 'setAgreed' | 'keepDraft' | 'submit' | 'sendCode' | 'changeNumber'>;
  readonly draft?: RegistrationDraftStore;
  readonly store?: LanguageStore;
}

/** The picture of the registration screen for one state; names and numbers come back only as input values and plain text. */
export function RegisterView({ state, dealerName, dealerToken, flow, draft = registrationDraftStore, store = languageStore }: RegisterViewProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const text = (key?: string): string | undefined => (key ? t(key) : undefined);
  const form = state.view === 'form';
  const focusMobile = (): void => {
    flow.changeNumber();
    if (typeof document !== 'undefined') document.getElementById('mobile')?.focus();
  };
  const primary = {
    already: { label: t('auth.register.signInCode'), onClick: () => void flow.sendCode() },
    'sms-failed': { label: t('auth.register.tryAgain'), onClick: () => void flow.sendCode() },
    wait: { label: t('auth.register.tryAgain'), onClick: () => void flow.sendCode() },
    error: { label: t('auth.register.send'), onClick: () => void flow.submit() },
    form: { label: state.busy ? t('auth.register.sending') : t('auth.register.send'), onClick: () => void flow.submit(), disabled: state.busy },
  }[state.view];
  const secondary = state.view === 'already' ? { label: t('auth.register.otherNumber'), onClick: focusMobile } : state.view === 'sms-failed' ? { label: t('auth.register.changeNumber'), onClick: focusMobile } : undefined;
  return (
    <>
      <div className="cx-body">
        <h1 className="cx-title">{t('auth.register.title')}</h1>
        {form ? <AssistantGreeting variant="compact" text={t('auth.register.assistant')} /> : null}
        {state.view === 'already' ? <AlertBanner kind="warn" title={t('auth.register.alreadyTitle')} text={t('auth.register.alreadyBody')} /> : null}
        {state.view === 'sms-failed' ? <AlertBanner kind="err" title={t('auth.register.smsTitle')} text={t('auth.register.smsBody')} /> : null}
        {state.view === 'wait' ? <AlertBanner kind="warn" title={t('auth.register.waitTitle')} text={t('auth.register.waitBody', { minutes: String(state.waitMinutes) })} /> : null}
        {state.view === 'error' ? <AlertBanner kind="err" text={t('auth.register.failed')} /> : null}
        <DealerLine name={dealerName} store={store} />
        <FormField id="name" label={t('auth.register.nameLabel')} value={state.name} onChange={(v) => flow.setName(v)} error={text(state.errors.name)} placeholder={t('auth.register.namePlaceholder')} autoComplete="name" />
        <FormField id="mobile" label={t('auth.register.mobileLabel')} prefix={t('auth.register.mobilePrefix')} value={state.mobile} onChange={(v) => flow.setMobile(v)} error={text(state.errors.mobile)} placeholder={t('auth.register.mobilePlaceholder')} inputMode="numeric" maxLength={10} />
        <AgreeCheck
          checked={state.agreed}
          error={Boolean(state.errors.agreed)}
          readHref={routeWith(ROUTES.consent, { dealerToken, lang: language })}
          onChange={(c) => flow.setAgreed(c)}
          onBeforeRead={() => flow.keepDraft()}
          draft={draft}
          store={store}
        />
      </div>
      <ActionBar primary={primary} secondary={secondary} />
    </>
  );
}

export interface RegisterPageProps {
  readonly dealerToken?: string;
  readonly lang?: string;
  readonly query?: EntryQuery;
  readonly flow?: RegisterFlow;
  readonly lookStore?: TenantLookStore;
  readonly store?: LanguageStore;
  readonly draft?: RegistrationDraftStore;
  readonly go?: (href: string) => void;
}

/**
 * Class RTM: ST-CUS01-008-FE-02 | US-CUS01-008 | API-AUTH-01, API-AUTH-02 | criteria AC-SEC-CUS-02-01, AC-SEC-CUS-02-04
 * @class RegisterPage
 * @owasp A03 AC-SEC-CUS-02-01
 * @owasp A04 AC-SEC-CUS-02-04
 * Control (A03): Name and number shown back are plain text [Reuse OutputEncoder.render (LLD-EPIC-PLT-01)]
 * Control (A04): A double tap on Send code makes no second registration or text message [New (front end: one Idempotency-Key per action, button disabled)]
 * In plain words: Draws one part of the screen as the high-fidelity page shows it; all text comes from the text files, not from the code.
 * @dependencies FormField.render (ST-CUS01-008-FE-04); AgreeCheck.render (ST-CUS01-008-FE-03); DealerLine.render (ST-CUS01-007-FE-03); RegistrationDraftStore.save (ST-CUS01-008-FE-10); RegisterSchema.parse (ST-CUS01-008-FE-09); react-hook-form createFormControl; IdempotencyKey.create (ST-CUS01-007-FE-13); RegistrationApi.register (ST-CUS01-008-FE-07); CodeRequestApi.request (ST-CUS01-008-FE-08); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 */
export function RegisterPage({ dealerToken, query, flow, lookStore = tenantLookStore, store = languageStore, draft = registrationDraftStore, go = loadPage }: RegisterPageProps): ReactElement {
  const entry = useEntry({ dealerToken }, query);
  const [screen] = useState(() => flow ?? new RegisterFlow({ register: new RegisterAction(), codes: new CodeSendAction(), draft, go, dealerToken, language: () => store.current() }));
  const state = useStore(screen.api);
  useEffect(() => applyEntryLook(lookStore, entry), [entry, lookStore]);
  if (entry.status !== 'resolved') return <WelcomeView entry={entry} dealerToken={dealerToken} store={store} />;
  return <RegisterView state={state} dealerName={entry.answer.dealerName} dealerToken={dealerToken} flow={screen} draft={draft} store={store} />;
}
