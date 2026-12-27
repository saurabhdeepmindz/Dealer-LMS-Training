/**
 * @file    sms-dead-letter-alarm.tf.spec.ts
 * @module  Tests
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-IN-01
 * @tc      TC-CUS01-011-P01 (alarm part)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: infra/monitoring/sms-dead-letter-alarm.tf counts the line SmsSendJob writes after the last try and raises an alert at one or more in five minutes, naming the tenant and the count only. terraform validate and plan are NOT run here (no Terraform binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SECURITY_EVENT_MARKER } from '@libs/observability';
import { SMS_DEAD_LETTER_EVENT } from '@libs/messaging';

const tf = readFileSync(join(import.meta.dirname, '..', '..', '..', 'infra', 'monitoring', 'sms-dead-letter-alarm.tf'), 'utf8');
const code = tf.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
const plain = code.replace(/\\"/g, '"');

describe('sms-dead-letter-alarm.tf (SmsDeadLetterAlarm)', () => {
  it('counts the line the job writes: the filter matches the emitter marker and the dead-letter kind in the one log store', () => {
    expect(code).toMatch(/resource\s+"aws_cloudwatch_log_metric_filter"\s+"sms_dead_letter"/);
    expect(plain).toContain(`$.message = "${SECURITY_EVENT_MARKER}"`);
    expect(plain).toContain(`$.kind = "${SMS_DEAD_LETTER_EVENT}"`);
    expect(code).toMatch(/log_group_name\s*=\s*aws_cloudwatch_log_group\.platform\.name/);
  });

  it('keeps a second count with the tenant as a dimension, so the alert can be followed to one tenant and a count', () => {
    expect(code).toMatch(/resource\s+"aws_cloudwatch_log_metric_filter"\s+"sms_dead_letter_by_tenant"/);
    expect(code).toMatch(/dimensions\s*=\s*\{\s*tenant\s*=\s*"\$\.tenant"\s*\}/);
  });

  it('raises the alarm at one or more in five minutes, from variables, and refuses a threshold below 1', () => {
    expect(code).toMatch(/resource\s+"aws_cloudwatch_metric_alarm"\s+"sms_dead_letter"/);
    expect(code).toMatch(/variable\s+"sms_dead_letter_threshold"[\s\S]*?default\s*=\s*1\b/);
    expect(code).toMatch(/variable\s+"sms_dead_letter_window_seconds"[\s\S]*?default\s*=\s*300/);
    expect(code).toMatch(/period\s*=\s*var\.sms_dead_letter_window_seconds/);
    expect(code).toMatch(/threshold\s*=\s*var\.sms_dead_letter_threshold - 1/);
    expect(code).toMatch(/comparison_operator\s*=\s*"GreaterThanThreshold"/);
    expect(code).toMatch(/condition\s*=\s*var\.sms_dead_letter_threshold >= 1/);
    expect(code).toMatch(/statistic\s*=\s*"Sum"/);
  });

  it('sends the alert to the alert channel and does not fail silently on missing data', () => {
    expect(code).toMatch(/alarm_actions\s*=\s*\[aws_sns_topic\.security_alerts\.arn\]/);
    expect(code).toMatch(/treat_missing_data\s*=\s*"notBreaching"/);
  });

  it('names the tenant and the count only: no number, code or provider text in the file, and nothing but the tenant as a dimension', () => {
    expect(code).not.toMatch(/mobile|phone|otp|code_hash|provider_text|\$\.code|\$\.to\b/i);
    expect((code.match(/\$\.[a-z_]+/g) ?? []).filter((x) => !['$.message', '$.kind', '$.tenant'].includes(x))).toEqual([]);
  });

  it('carries the header tags and the build status', () => {
    expect(tf).toMatch(/@subtask ST-CUS01-011-IN-01/);
    expect(tf).toMatch(/@status\s+built/);
  });
});
