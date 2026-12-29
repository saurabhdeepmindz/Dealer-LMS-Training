# DEF-PLT-005 · No tenant for a request or a job · fix proposal (C)

29 Dec 2026. Status: **Fix proposed. Nothing is built.** Includes DEF-PLT-010, found while preparing it.

## Where the tenant of each request comes from

| Routes of `customer-api` | Tenant comes from | Who sets the context |
|---|---|---|
| `GET auth/entry` | signed dealer token | none needed: it calls only ports, with the tenant id |
| `GET auth/consent-notice` | signed dealer token (**contract change 1**) | the controller, through `PublicTenantResolver` |
| `POST auth/register` | signed dealer token | `RegistrationService` (built) |
| `POST auth/code/request`, `code/verify` | signed registration handle | `OneTimeCodeService`, `CodeVerificationService` (built) |
| `POST auth/token/refresh` | the refresh value itself (**change 2**) | the controller |
| every other route (session, profile, consent withdraw, programme, assessment, assistant, certificates) | verified access token | `TenantContextInterceptor` |
| `GET /health/live`, `/health/ready` | no tenant; reads no tenant data | none |

| Other applications | Tenant |
|---|---|
| `admin-api`, `file-services`, `voice-gateway` | S20.2 starts them with the health routes. Their one controller and one guard are not registered yet. |
| `control-panel` | `--tenant`, bound by the command (built in S20.1) |

| Job | Tenant |
|---|---|
| Outbox processor | claims across tenants as `dealer_jobs`; the wiring runs each handler inside `TenantContext.run(entry.tenant_id)` |
| Certificate render, SMS send, SMS dead letter | from the outbox entry (built) |
| Session cleanup, idle sweep, progress retention | list of tenants (stand-in), then `forTenant` = `TenantContext.run` |
| Audit chain check | the same list **plus `PLATFORM_TENANT_ID`** |

## Code changes

| # | Change |
|---|---|
| 1 | `TenantContextInterceptor` takes the public route list as an optional second argument. A public route passes with no context. Without the list, and on every other route, it refuses a request with no verified caller, as today. |
| 2 | `SecureBootstrap` registers it as a new piece, `tenantContextInterceptor`, **before** `idempotencyInterceptor`. |
| 3 | `TenantOpenGuard` is **not** registered: it needs the state of a tenant, and the tenant register (EPIC-TNT-01) is not built. When it is registered, it reads the status inside `TenantContext.run` of the verified caller. No change now. |
| 4 | `AuditWriter` is given the `TransactionHelper` (proposal B). |

## Contract points (approval needed)

**1. Consent notice.** The route is public and its only input is `language`, so nothing names a tenant.

```diff
 GET /api/customer/v1/auth/consent-notice
   parameters: language (optional)
+              dealerToken (required, string, 1 to 512)   the same parameter as GET auth/entry
   responses:  200, 429
+              404 for a missing, changed or unknown token, as GET auth/entry
```

Follows: `ConsentNoticeQueryDto`, the controller, the front end's `consent.service` (it sends the token it already has from the entry link), the LLD.

**2. Token refresh: no change to the contract, a change to the code.** The contract asks for the refresh cookie only. The controller asks for a permission and takes the tenant from a verified access token, which has expired by the time a refresh is needed. Proposed:

- the refresh value becomes `<tenant id>.<random part>`; the value is opaque in the contract;
- the hash stored and looked up is of the whole value, inside that tenant, under row-level security. A changed tenant part finds no row and ends the call with 401;
- the route goes into `config/public-routes.ts` (it is checked by its cookie), with the same rate limit.

This changes the list of public routes, a security setting. `config/public-routes.spec.ts` expects five entries and would expect six. The health routes of proposal A need no entry.

## DEF-PLT-010 · The sign-in cookies do not work (new, S1)

| Contract (`customer.v1.json`) | Code |
|---|---|
| `access_token` cookie signs the request in | `SessionGuard`, `RouteGuard`'s caller and `CustomerIdleGuard` read only `Authorization: Bearer` |
| refresh cookie is `refresh_token` | `TokenRefreshController` reads `refresh` |

The front end sends cookies and no header, so every signed-in call would be refused.

Proposed: one reader of the access cookie in `libs/security`, used by both guards when there is no `Authorization` header; the refresh cookie name becomes `refresh_token`. The cookies are `SameSite` and `http-only` (checked by `SessionCookieWriter`), which is what stops another site from using them.

**This is new and was not in your approval.** Without it task 14 (a signed-in read) cannot pass. A security test that expects 401 for a request with no header keeps passing: with no cookie the answer is the same.

## Tests (first, failing)

`tests/integration/sign-in-journey.int.ts` (task 1): no public route refused; the notice of the right tenant and nothing of another; signed-in read with cookies; 401 without; refresh.

## Not tried

The changes above are read from the code, not run: no application starts until proposal A is built.
