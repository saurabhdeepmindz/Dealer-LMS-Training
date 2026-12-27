/**
 * @file    alarms.tf.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-013-IN-02
 * @story   US-PLT01-013
 * @tc      TC-PLT01-013-S01
 *
 * In plain words: reads infra/terraform/alarms.tf and checks that the security event lines
 * written by SecurityEventEmitter are counted and that passing the threshold raises an alert to
 * the alert channel. terraform validate / plan is NOT run here (no Terraform binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SECURITY_EVENT_MARKER } from '@libs/observability';

const tf = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'terraform', 'alarms.tf'), 'utf8');
const code = tf.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

describe('alarms.tf (AlarmRules)', () => {
  it('counts the lines the emitter writes: the filter matches the emitter marker in the one log store', () => {
    expect(code).toMatch(/resource\s+"aws_cloudwatch_log_metric_filter"\s+"security_events"/);
    expect(code.replace(/\\"/g, '"')).toContain(`{ $.message = "${SECURITY_EVENT_MARKER}" }`);
    expect(code).toMatch(/log_group_name\s*=\s*aws_cloudwatch_log_group\.platform\.name/);
  });

  it('raises the alarm when the count passes a threshold read from a variable (default 10 in 5 minutes)', () => {
    expect(code).toMatch(/resource\s+"aws_cloudwatch_metric_alarm"\s+"repeated_failures"/);
    expect(code).toMatch(/comparison_operator\s*=\s*"GreaterThanThreshold"/);
    expect(code).toMatch(/threshold\s*=\s*var\.security_event_threshold/);
    expect(code).toMatch(/variable\s+"security_event_threshold"[\s\S]*?default\s*=\s*10/);
    expect(code).toMatch(/period\s*=\s*var\.security_event_window_seconds/);
    expect(code).toMatch(/variable\s+"security_event_window_seconds"[\s\S]*?default\s*=\s*300/);
    expect(code).toMatch(/statistic\s*=\s*"Sum"/);
  });

  it('sends the alert to the alert channel and does not fail silently on missing data', () => {
    expect(code).toMatch(/alarm_actions\s*=\s*\[aws_sns_topic\.security_alerts\.arn\]/);
    expect(code).toMatch(/treat_missing_data\s*=\s*"notBreaching"/);
  });

  it('refuses a threshold below 1 so the alarm cannot be switched off by a setting', () => {
    expect(code).toMatch(/condition\s*=\s*var\.security_event_threshold\s*>=\s*1/);
  });

  it('carries the header tags and the build status', () => {
    expect(tf).toMatch(/@subtask ST-PLT01-013-IN-02/);
    expect(tf).toMatch(/@status\s+built/);
  });
});
