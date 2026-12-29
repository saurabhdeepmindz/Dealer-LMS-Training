/**
 * @file    consent-notice-tenant.interceptor.ts
 * @module  CustomerApi
 * @story   DEF-PLT-005
 *
 * In plain words: the consent notice is read before any sign-in, so its tenant comes from the signed dealer token of the
 * address. A missing, changed or unknown token answers 404, as the welcome entry does.
 */
import { Injectable } from '@nestjs/common';
import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { TenantContext } from '@libs/database';
import { EntryNotFoundException, InvalidDealerTokenException } from '@libs/identity';

const ROUTE = '/api/customer/v1/auth/consent-notice';

export interface DealerTenantResolver {
  resolve(input: { method: string; path: string; dealerToken?: unknown }): Promise<{ tenantId: string }>;
}

@Injectable()
export class ConsentNoticeTenantInterceptor implements NestInterceptor {
  constructor(private readonly resolver: DealerTenantResolver, private readonly tenant: Pick<TenantContext, 'run'> = new TenantContext()) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<unknown>> {
    const request = context.switchToHttp().getRequest<{ method?: string; url?: string; query?: { dealerToken?: unknown } }>();
    const path = String(request?.url ?? '').split(/[?#]/)[0] ?? '';
    if (request?.method !== 'GET' || path !== ROUTE) return next.handle();
    let tenantId: string;
    try {
      ({ tenantId } = await this.resolver.resolve({ method: 'GET', path, dealerToken: request.query?.dealerToken }));
    } catch (error) {
      if (error instanceof InvalidDealerTokenException) throw new EntryNotFoundException(error);
      throw error;
    }
    return new Observable((subscriber) => {
      const inner = this.tenant.run({ tenantId }, () => next.handle().subscribe(subscriber));
      return () => inner.unsubscribe();
    });
  }
}
