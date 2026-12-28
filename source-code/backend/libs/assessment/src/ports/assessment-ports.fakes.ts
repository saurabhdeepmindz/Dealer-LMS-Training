/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/assessment-ports.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-11
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind fake
 */
import type { AssessmentSettingsSource, RawAssessmentSettings } from '../services/assessment-settings-reader.service.js';
import type { CertificateIssuerPort, IssuedCertificate } from './certificate-issuer.port.js';
import type { LessonTitle, LessonTitleReaderPort } from './lesson-title-reader.port.js';
import type { DrawableQuestion, QuestionKey, QuestionReaderPort, QuestionRef, QuestionView, VehicleTypes } from './question-reader.port.js';
import type { StageCompletionReaderPort } from './stage-completion-reader.port.js';

/** A question as a test seeds it: what the bank holds, including the right option. */
export interface SeededQuestion {
  readonly questionId: string;
  readonly version: number;
  readonly lessonId: string;
  readonly vehicleType: string;
  readonly language: string;
  readonly text: string;
  readonly options: readonly [string, string, string];
  readonly pictureId: string | null;
  readonly rightOption: 1 | 2 | 3;
}

/** Lets a test make the next call fail once. */
class FailOnce {
  private next: Error | undefined;
  failNext(error: Error): void {
    this.next = error;
  }
  protected trip(): void {
    const e = this.next;
    this.next = undefined;
    if (e) throw e;
  }
}

const same = (a: QuestionRef, b: QuestionRef): boolean => a.questionId === b.questionId && a.version === b.version;

export class InMemoryQuestionReader extends FailOnce implements QuestionReaderPort {
  private readonly held = new Map<string, SeededQuestion[]>();

  seed(tenantId: string, questions: readonly SeededQuestion[]): void {
    this.held.set(tenantId, questions.map((x) => ({ ...x })));
  }

  async count(tenantId: string, vehicleTypes: VehicleTypes): Promise<number> {
    this.trip();
    return this.allowed(tenantId, vehicleTypes).length;
  }

  async drawable(tenantId: string, vehicleTypes: VehicleTypes, language: string): Promise<DrawableQuestion[]> {
    this.trip();
    return this.allowed(tenantId, vehicleTypes).filter((x) => x.language === language).map((x) => ({ questionId: x.questionId, version: x.version, lessonId: x.lessonId }));
  }

  async byVersions(tenantId: string, refs: readonly QuestionRef[], language: string): Promise<QuestionView[]> {
    this.trip();
    return this.pick(tenantId, refs, language).map((x) => ({ questionId: x.questionId, version: x.version, lessonId: x.lessonId, text: x.text, options: [...x.options] as [string, string, string], pictureId: x.pictureId }));
  }

  async keysFor(tenantId: string, refs: readonly QuestionRef[]): Promise<QuestionKey[]> {
    this.trip();
    return this.pick(tenantId, refs).map((x) => ({ questionId: x.questionId, version: x.version, rightOption: x.rightOption }));
  }

  private allowed(tenantId: string, vehicleTypes: VehicleTypes): SeededQuestion[] {
    return (this.held.get(tenantId) ?? []).filter((x) => vehicleTypes.includes(x.vehicleType));
  }

  private pick(tenantId: string, refs: readonly QuestionRef[], language?: string): SeededQuestion[] {
    const all = this.held.get(tenantId) ?? [];
    return refs.flatMap((r) => all.filter((x) => same(x, r) && (language === undefined || x.language === language)).slice(0, 1));
  }
}

export class InMemoryStageCompletionReader extends FailOnce implements StageCompletionReaderPort {
  private readonly held = new Map<string, readonly string[]>();

  seed(tenantId: string, customerId: string, open: readonly string[]): void {
    this.held.set(`${tenantId}|${customerId}`, [...open]);
  }

  async openStages(tenantId: string, customerId: string): Promise<readonly string[]> {
    this.trip();
    return [...(this.held.get(`${tenantId}|${customerId}`) ?? [])];
  }
}

export class InMemoryLessonTitleReader extends FailOnce implements LessonTitleReaderPort {
  private readonly held = new Map<string, LessonTitle[]>();

  seed(tenantId: string, language: string, titles: readonly LessonTitle[]): void {
    this.held.set(`${tenantId}|${language}`, titles.map((t) => ({ ...t })));
  }

  async titles(tenantId: string, lessonIds: readonly string[], language: string): Promise<LessonTitle[]> {
    this.trip();
    const all = this.held.get(`${tenantId}|${language}`) ?? [];
    return all.filter((t) => lessonIds.includes(t.lessonId)).map((t) => ({ ...t }));
  }
}

export class InMemoryCertificateIssuer extends FailOnce implements CertificateIssuerPort {
  readonly calls: { tenantId: string; customerId: string }[] = [];
  private readonly held = new Map<string, IssuedCertificate>();

  seed(tenantId: string, customerId: string, certificate: IssuedCertificate): void {
    this.held.set(`${tenantId}|${customerId}`, { ...certificate });
  }

  async issueIfEligible(tenantId: string, customerId: string): Promise<IssuedCertificate | undefined> {
    this.trip();
    this.calls.push({ tenantId, customerId });
    const c = this.held.get(`${tenantId}|${customerId}`);
    return c ? { ...c } : undefined;
  }

  async currentFor(tenantId: string, customerId: string): Promise<IssuedCertificate | null> {
    this.trip();
    const c = this.held.get(`${tenantId}|${customerId}`);
    return c ? { ...c } : null;
  }
}

/** The address of a question picture for one customer, as the file door will give it (same shape as the certificate epic's). */
export interface PictureAddressDoor {
  addressFor(pictureId: string, customerId: string, seconds: number): Promise<string>;
}

export class InMemoryPictureAddress implements PictureAddressDoor {
  async addressFor(pictureId: string, customerId: string, seconds: number): Promise<string> {
    return `https://files.example.test/${pictureId}?for=${customerId}&ttl=${seconds}`;
  }
}

export class InMemoryAssessmentSettingsSource implements AssessmentSettingsSource {
  private readonly held = new Map<string, RawAssessmentSettings>();

  seed(tenantId: string, settings: RawAssessmentSettings): void {
    this.held.set(tenantId, { ...settings });
  }

  async quizSettings(tenantId: string): Promise<RawAssessmentSettings | undefined> {
    const s = this.held.get(tenantId);
    return s ? { ...s } : undefined;
  }
}

/**
 * Class RTM: ST-CUS06-005-BE-11 | US-CUS06-005 | none | criteria none of its own (platform controls apply)
 * @class AssessmentPortStandIns
 * In plain words: One place to get the stand-ins for the doors, used by tests until the owner epics give the real classes. Each call gives the same stand-in, so a test seeds it and the service reads from it.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentPortStandIns {
  private readonly reader = new InMemoryQuestionReader();
  private readonly stages = new InMemoryStageCompletionReader();
  private readonly titlesReader = new InMemoryLessonTitleReader();
  private readonly issuer = new InMemoryCertificateIssuer();
  private readonly address = new InMemoryPictureAddress();

  questionReader(): InMemoryQuestionReader {
    return this.reader;
  }

  stageCompletion(): InMemoryStageCompletionReader {
    return this.stages;
  }

  lessonTitles(): InMemoryLessonTitleReader {
    return this.titlesReader;
  }

  certificateIssuer(): InMemoryCertificateIssuer {
    return this.issuer;
  }

  fileAddress(): InMemoryPictureAddress {
    return this.address;
  }
}
