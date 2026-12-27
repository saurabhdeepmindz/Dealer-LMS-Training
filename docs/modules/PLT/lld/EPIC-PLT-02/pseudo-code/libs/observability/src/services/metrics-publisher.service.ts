/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/services/metrics-publisher.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-010-BE-02
 * @story US-PLT02-010
 * @contract none (platform)
 * @slice 10  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-010-BE-02 | US-PLT02-010 | none (platform) | criteria none of its own (platform controls apply)
 * @class MetricsPublisher
 * In plain words: Part of the story. Others use it: Call count(name, tags) or timing(name, ms) for a measure an epic wants on the dashboard.
 * @dependencies MetricsSinkPort.publish (ST-PLT02-010-BE-03); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MetricsPublisher {

  /**
   * @story US-PLT02-010  @contract none (platform)  @subtask ST-PLT02-010-BE-02
   * In plain words: add the standard tags (tenant group, service), hand the value to MetricsSinkPort.publish; an error in the sink is caught: the request is never failed by a metric (LogWriteFailedException ...
   * @dependencies MetricsSinkPort.publish (ST-PLT02-010-BE-03); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
   */
  count(): void {
    // TODO: Add the standard tags (tenant group, service), hand the value to MetricsSinkPort.publish;
    //       an error in the sink is caught: the request is never failed by a metric (LogWriteFailedException
    //       is logged and an alarm raised once).
  }

  /**
   * @story US-PLT02-010  @contract none (platform)  @subtask ST-PLT02-010-BE-02
   * In plain words: timing of MetricsPublisher for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines.
   * @dependencies none
   */
  timing(): void {
    // TODO: timing of MetricsPublisher for the story (every service writes structured logs and metrics
    //       and an availability report is made): follow the LLD slice 10; keep the method within 30 lines.
  }

  /**
   * @story US-PLT02-010  @contract none (platform)  @subtask ST-PLT02-010-BE-02
   * In plain words: gauge of MetricsPublisher for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines.
   * @dependencies none
   */
  gauge(): void {
    // TODO: gauge of MetricsPublisher for the story (every service writes structured logs and metrics
    //       and an availability report is made): follow the LLD slice 10; keep the method within 30 lines.
  }
}
