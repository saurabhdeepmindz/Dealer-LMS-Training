/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-profile.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-006-BE-04
 * @story US-CUS01-006
 * @contract API-AUTH-10
 * @slice 6  @action new  @kind service
 */
import { BaseException } from '@libs/common';
import { ProfileNotFoundException } from '../errors/profile-not-found.exception.js';
import type { CustomerRepository } from '../repositories/customer/contract.js';

/** The languages a customer may keep on the profile. */
export const PROFILE_LANGUAGES: readonly string[] = Object.freeze(['en', 'hi']);

/** What the service needs: the customer repository (only the two methods it calls) and the tenant of the platform context. */
export interface CustomerProfileServiceDeps {
  readonly customers: Pick<CustomerRepository, 'findById' | 'setLanguage'>;
  readonly tenant: { requireTenant(): string };
}

export interface SaveLanguageInput {
  /** The customer of the verified token, never a body field. */
  readonly callerId: string;
  readonly language: string;
}

export interface SavedLanguage {
  readonly language: string;
}

const invalidLanguage = (): BaseException => new BaseException('VALIDATION_FAILED', 'The language is not one of the allowed values.', 422, [{ field: 'language', message: 'Use en or hi.' }]);

/**
 * CustomerProfileService: saveLanguage. The language kept on the customer's profile.
 * In plain words: takes the tenant from the platform context and the customer from the verified token (never from a body field),
 * checks the language is en or hi, and saves it with the repository's one conditional update. A customer that is not found gives
 * the standard 404; the same value again changes nothing. If the language changed between the read and the update the profile is
 * read once more, so two changes at the same moment cannot both win. The next sign-in reads the language from the same row.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-006 | workflow W5 | frd FR-011.1 | contract API-AUTH-10 | subtask ST-CUS01-006-BE-04
 * @story    US-CUS01-006
 * @subtask  ST-CUS01-006-BE-04
 * @contract API-AUTH-10
 * @ac       AC-US-CUS01-006-01
 * @dependencies CustomerRepository.setLanguage (ST-CUS01-003-BE-12); TenantContext.requireTenant (ST-PLT01-001-BE-09); Customer (ST-CUS01-003-BE-10); ProfileNotFoundException (ST-CUS01-006-BE-05)
 */
export class CustomerProfileService {
  constructor(private readonly deps: CustomerProfileServiceDeps) {}

  async saveLanguage(input: SaveLanguageInput): Promise<SavedLanguage> {
    const tenantId = this.deps.tenant.requireTenant();
    if (typeof input?.language !== 'string' || !PROFILE_LANGUAGES.includes(input.language)) throw invalidLanguage();
    if (typeof input.callerId !== 'string' || input.callerId.trim() === '') throw new ProfileNotFoundException();
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const customer = await this.deps.customers.findById(tenantId, input.callerId);
      if (!customer) throw new ProfileNotFoundException();
      if (customer.language === input.language) return { language: input.language };
      if ((await this.deps.customers.setLanguage(tenantId, input.callerId, customer.language, input.language)) > 0) return { language: input.language };
    }
    throw new ProfileNotFoundException();
  }
}
