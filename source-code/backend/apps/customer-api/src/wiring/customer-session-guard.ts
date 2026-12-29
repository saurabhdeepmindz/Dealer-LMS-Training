/**
 * @file    customer-session-guard.ts
 * @module  CustomerApi
 * @fix     DEF-PLT-001
 *
 * In plain words: the customer API asks two things of a signed-in call, in this order: the session has not been quiet too
 * long (ended at once if it has), and it is live, which also puts it on the request for the controllers.
 */
import type { CanActivate, ExecutionContext } from '@nestjs/common';

export class CustomerSessionGuard implements CanActivate {
  constructor(private readonly idle: CanActivate, private readonly session: CanActivate) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    return (await this.idle.canActivate(context)) === true && (await this.session.canActivate(context)) === true;
  }
}
