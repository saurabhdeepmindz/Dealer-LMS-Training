/**
 * @file    plt01-013-alerting.security.spec.ts
 * @module  Tests
 * @story   US-PLT01-013
 * @subtask ST-PLT01-013-IN-05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the three security tests of the story "Operations receive alerts on repeated
 * failures, keep logs in one safe store, and hold a written incident plan", run against the built
 * emitter, the Terraform files and the incident documents. Terraform validate / plan is NOT run
 * (no Terraform binary); the files are read and their settings asserted. Results go to
 * docs/releases/R1/sprints/S01/test-results/security/.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MaskedLogger, SECURITY_EVENT_MARKER, SecurityEventEmitter } from '@libs/observability';

const PROJECT = join(import.meta.dirname, '..', '..', '..', '..');
const TF = join(PROJECT, 'source-code', 'infra', 'terraform');
const read = (...p: string[]): string => readFileSync(join(...p), 'utf8');
const noComments = (t: string): string => t.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

describe('US-PLT01-013 security tests', () => {
  /**
   * @tc TC-PLT01-013-S01
   * @ac AC-US-PLT01-013-01
   * @owasp A09 AC-SEC-PLT-57 (alert when failures pass the threshold)
   * Given repeated failures, when the stated threshold is passed,
   * then an alert is raised to the named owner.
   */
  it('TC-PLT01-013-S01 repeated failures past the threshold raise an alert to the named owner', () => {
    // 1. repeated failures are written as counted lines, with no personal value
    const lines: string[] = [];
    const emitter = new SecurityEventEmitter(new MaskedLogger((_l, line) => lines.push(line)));
    for (let i = 0; i < 12; i++) {
      emitter.emit('access_refused', { tenant: 'hero', route: '/v1/learners?mobile=9876543210', password: 'hunter2-secret' } as never);
    }
    const counted = lines.filter((l) => JSON.parse(l).message === SECURITY_EVENT_MARKER);
    expect(counted).toHaveLength(12);
    expect(lines.join('')).not.toMatch(/hunter2-secret|9876543210/);
    // 2. the alarm counts that marker and fires past the threshold, 3. toward the owner's channels
    const alarms = noComments(read(TF, 'alarms.tf'));
    const channels = noComments(read(TF, 'alert-channels.tf'));
    expect(alarms.replace(/\\"/g, '"')).toContain(`{ $.message = "${SECURITY_EVENT_MARKER}" }`);
    expect(alarms).toMatch(/comparison_operator\s*=\s*"GreaterThanThreshold"/);
    expect(alarms).toMatch(/threshold\s*=\s*var\.security_event_threshold/);
    expect(alarms).toMatch(/alarm_actions\s*=\s*\[aws_sns_topic\.security_alerts\.arn\]/);
    expect(channels).toMatch(/resource\s+"aws_sns_topic"\s+"security_alerts"/);
    expect(channels).toMatch(/endpoint\s*=\s*var\.alert_owner_email/);
    expect(channels).toMatch(/endpoint\s*=\s*var\.alert_webhook_url/);
  });

  /**
   * @tc TC-PLT01-013-S02
   * @ac AC-US-PLT01-013-02
   * @owasp A09 AC-SEC-PLT-58 (one log store, write-only, kept for the stated days)
   * Given the logs of every service, when the settings are read, then they go to one store,
   * cannot be changed by the services that write them, and are kept for the stated number of days.
   */
  it('TC-PLT01-013-S02 logs go to one write-only store kept for the stated days', () => {
    const tf = noComments(read(TF, 'log-store.tf'));
    expect(tf.match(/resource\s+"aws_cloudwatch_log_group"/g)).toHaveLength(1); // one store
    expect(tf).toMatch(/retention_in_days\s*=\s*var\.log_retention_days/);
    expect(tf).toMatch(/variable\s+"log_retention_days"[\s\S]*?default\s*=\s*90/); // stated days
    expect(tf).toMatch(/condition\s*=\s*var\.log_retention_days\s*>=\s*90/);
    const allow = tf.split(/statement\s*\{/).find((b) => /effect\s*=\s*"Allow"/.test(b)) ?? '';
    expect(allow).toMatch(/actions\s*=\s*\["logs:CreateLogStream",\s*"logs:PutLogEvents"\]/); // write only
    for (const a of ['DeleteLogGroup', 'DeleteLogStream', 'PutRetentionPolicy', 'DeleteRetentionPolicy', 'PutResourcePolicy']) {
      expect(tf).toContain(`"logs:${a}"`); // cannot be changed by the writers
    }
    expect(tf).toMatch(/effect\s*=\s*"Deny"/);
  });

  /**
   * @tc TC-PLT01-013-S03
   * @ac AC-US-PLT01-013-03
   * @owasp A09 AC-SEC-PLT-59 (written incident plan, walked through once)
   * Given a suspected security event, when the team needs to act, then a short written plan
   * names the owner, the steps, the contacts and the evidence to keep; it was walked through
   * at least once.
   */
  it('TC-PLT01-013-S03 a written incident plan exists and was walked through once', () => {
    const plan = read(PROJECT, 'docs', 'runbook', 'INCIDENT-PLAN-v0.1.md');
    const walk = read(PROJECT, 'docs', 'runbook', 'INCIDENT-WALKTHROUGH-v0.1.md');
    expect(plan).toMatch(/^## \d+\. Owner/m);
    expect(plan).toMatch(/Incident owner/);
    expect(plan).toMatch(/^## \d+\. Steps/m);
    expect(plan).toMatch(/^## \d+\. Contacts/m);
    expect(plan).toMatch(/^## \d+\. Evidence to keep/m);
    expect(plan).toContain('INCIDENT-WALKTHROUGH-v0.1.md');
    expect(walk).toMatch(/^## \d+\. Walk-through of the steps/m);
    expect(walk.split('\n').filter((l) => /^\| \d+ \|/.test(l)).length).toBeGreaterThanOrEqual(6);
    expect(walk).toMatch(/\d{1,2} Dec 2026/);
  });
});
