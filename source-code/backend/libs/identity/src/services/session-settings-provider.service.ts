/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/session-settings-provider.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-001-BE-04
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind service
 */
import type { DeviceKind } from '../models/registration.model.js';
import { isSessionTimes } from '../ports/tenant-settings.port.js';
import type { SessionTimes } from '../ports/tenant-settings.port.js';

/** What the provider needs of TenantSettingsPort.sessionTimes (the settings service of EPIC-TEN-01 is not built yet). */
export interface SessionTimesSource {
  sessionTimes(tenantId: string): Promise<SessionTimes | null>;
}

/** The typed defaults of CustomerSessionConfig.values: used when the tenant sets nothing. */
export interface SessionDefaults {
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly longestSeconds: number;
}

/** The times that apply to one tenant and one kind of device, in seconds. */
export interface EffectiveSessionTimes {
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly longestSeconds: number;
  readonly deviceKind: DeviceKind;
}

const DEVICE_KINDS: readonly string[] = ['kiosk', 'phone'];

/**
 * Class RTM: ST-CUS02-001-BE-04 | US-CUS02-001 | API-AUTH-06 | criteria none of its own (platform controls apply)
 * @class SessionSettingsProvider
 * In plain words: Does one job of the story: platform tells the screen who is signed in and the idle times. `forTenant` reads the tenant's
 * session times from the settings port on every call (a change shows at the next read); a phone with no phone time gets the kiosk values; a
 * tenant that set nothing gets the typed defaults of CustomerSessionConfig; no number is written here and nothing comes from the browser. A
 * failure of the port reaches the caller, so a guard that asks can refuse the request.
 * @dependencies TenantSettingsPort.sessionTimes (other epic or framework); CustomerSessionConfig.values (ST-CUS02-001-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionSettingsProvider {
  constructor(private readonly settings: SessionTimesSource, private readonly defaults: SessionDefaults) {}

  /**
   * @story US-CUS02-001  @contract API-AUTH-06  @subtask ST-CUS02-001-BE-04
   * In plain words: the idle, notice and longest seconds that apply to the tenant on this kind of device.
   * @dependencies TenantSettingsPort.sessionTimes (other epic or framework); CustomerSessionConfig.values (ST-CUS02-001-BE-05)
   */
  async forTenant(tenantId: string, deviceKind: DeviceKind): Promise<EffectiveSessionTimes> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('SessionSettingsProvider.forTenant: the tenant is needed');
    if (!DEVICE_KINDS.includes(deviceKind)) throw new Error('SessionSettingsProvider.forTenant: the device kind must be kiosk or phone');
    const times = await this.settings.sessionTimes(tenantId);
    if (times === null) return { idleSeconds: this.defaults.idleSeconds, noticeSeconds: this.defaults.noticeSeconds, longestSeconds: this.defaults.longestSeconds, deviceKind };
    if (!isSessionTimes(times)) throw new Error('SessionSettingsProvider.forTenant: the settings break the port contract');
    const own = deviceKind === 'phone' && times.phone ? times.phone : times;
    return { idleSeconds: own.idleSeconds, noticeSeconds: own.noticeSeconds, longestSeconds: times.absoluteSeconds, deviceKind };
  }
}
