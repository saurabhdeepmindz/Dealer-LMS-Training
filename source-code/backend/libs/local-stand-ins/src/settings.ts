/**
 * @file    settings.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: what a stand-in needs from the settings of a local run. No value has a default.
 */
export interface StandInSettings {
  /** A secret of this machine from which the local keys are made; every local application must have the same one. */
  readonly keySeed: string;
  /** The git-ignored file the text messages are written to, so the one-time code can be read. */
  readonly smsFile: string;
  /** The tenants the scheduled jobs walk. */
  readonly tenantIds: readonly string[];
  /** What a signed-in customer may do; only the customer API names them. */
  readonly customerPermissions?: readonly string[];
}
