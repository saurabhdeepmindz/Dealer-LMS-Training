/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/services/progress.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-03
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind service
 */
import { isEarnedAnswer } from '../ports/certificate-state.port.js';
import type { CertificateStatePort } from '../ports/certificate-state.port.js';
import { isRewardList, isScoreList } from '../ports/results.port.js';
import type { ResultsPort, RewardView, ScoreView } from '../ports/results.port.js';
import { isStageStates } from '../ports/stage-state.port.js';
import type { StageStatePort, StageStates } from '../ports/stage-state.port.js';
import type { ProgressRepository } from '../repositories/progress/contract.js';

export interface ProgressServiceDeps {
  /** TenantContext: the tenant of the verified session. */
  readonly tenant: { requireTenant(): string };
  readonly progress: Pick<ProgressRepository, 'listByCustomer'>;
  readonly stages: Pick<StageStatePort, 'statesFor'>;
  readonly results: ResultsPort;
  readonly certificate: CertificateStatePort;
}

/** The customer of the verified session; the controller takes it from the guard, never from a request field. */
export interface ProgressReadInput {
  readonly customerId: string;
}

/** The answer of API-PRG-02 before it is shaped. */
export interface ProgressRead extends StageStates {
  readonly scores: readonly ScoreView[];
  readonly rewards: readonly RewardView[];
  readonly certificateEarned: boolean;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS02-004-BE-03 | US-CUS02-004 | API-PRG-02 | criteria AC-SEC-CUS-02-X-02, AC-SEC-CUS-20-02
 * @class ProgressService
 * @owasp A01 AC-SEC-CUS-02-X-02
 * @owasp A01 AC-SEC-CUS-20-02
 * Control (A01): A progress read with another customer's identifier returns nothing of that customer (held against the Customer ID inside the tenant) [Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)]
 * Control (A01): Changing the customer or tenant identifier in a request returns only the signed-in customer's own record [Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform returns my progress, scores and rewards on any device. The tenant is the one of the verified session
 * (TenantContext.requireTenant) and the customer is the one the guard gives; any other customer or tenant identifier in the call is ignored. Every door answer is checked
 * by its guard; a door that fails or answers a wrong shape fails the read, so there is never half an answer.
 * @dependencies TenantContext.requireTenant (ST-PLT01-001-BE-09); BaseModel.forTenant (ST-PLT01-001-BE-10); ProgressRepository.listByCustomer (ST-CUS02-004-BE-05); StageStatePort.statesFor (ST-CUS02-004-BE-06); ResultsPort.scoresFor (ST-CUS02-004-BE-08); CertificateStatePort.isEarned (ST-CUS02-004-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressService {
  constructor(private readonly deps: ProgressServiceDeps) {}

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-03
   * In plain words: the progress, scores, rewards and certificate state of the signed-in customer, put together.
   * @dependencies ProgressRepository.listByCustomer (ST-CUS02-004-BE-05); StageStatePort.statesFor (ST-CUS02-004-BE-06); ResultsPort (ST-CUS02-004-BE-08); CertificateStatePort.isEarned (ST-CUS02-004-BE-10)
   */
  async read(input: ProgressReadInput): Promise<ProgressRead> {
    const customerId = input?.customerId;
    if (!text(customerId)) throw new Error('ProgressService.read: a customer of the verified session is needed');
    const tenantId = this.deps.tenant.requireTenant();
    if (!text(tenantId)) throw new Error('ProgressService.read: a tenant of the verified session is needed');
    const rows = await this.deps.progress.listByCustomer(tenantId, customerId);
    const steps = rows.map((r) => ({ lessonId: r.lesson_id, state: r.state, tipIndex: r.tip_index }));
    const who = { tenantId, customerId };
    const [states, scores, rewards, certificateEarned] = await Promise.all([
      this.deps.stages.statesFor({ ...who, steps }), this.deps.results.scoresFor(who), this.deps.results.rewardsFor(who), this.deps.certificate.isEarned(who),
    ]);
    if (!isStageStates(states)) throw new Error('ProgressService.read: the stage states are not as the contract says');
    if (!isScoreList(scores)) throw new Error('ProgressService.read: the scores are not as the contract says');
    if (!isRewardList(rewards)) throw new Error('ProgressService.read: the rewards are not as the contract says');
    if (!isEarnedAnswer(certificateEarned)) throw new Error('ProgressService.read: the certificate state is not as the contract says');
    return { ...states, scores, rewards, certificateEarned };
  }
}
