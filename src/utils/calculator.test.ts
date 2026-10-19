import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateProgressSummary, calculateRadarSkills, calculateWeeklyVelocity } from './calculator.ts';
import { BLUEPRINT_STEPS } from '../data/blueprintData.ts';

test('calculateProgressSummary correctly calculates percentages', () => {
  const completedIds = new Set(['s1-t1', 's1-t2', 's1-t3']);
  const summary = calculateProgressSummary(BLUEPRINT_STEPS, completedIds);

  assert.equal(summary.completedTasks, 3);
  assert.equal(summary.totalTasks > 0, true);
  assert.equal(summary.overallPercentage > 0, true);
  assert.equal(summary.stepBreakdown.length, 5);

  const step1 = summary.stepBreakdown[0];
  assert.equal(step1.stepId, 1);
  assert.equal(step1.completed, 3);
  assert.equal(step1.total, 6);
  assert.equal(step1.percentage, 50);
});

test('calculateRadarSkills computes bounded skill marks', () => {
  const stepBreakdown = [
    { stepId: 1, percentage: 80 },
    { stepId: 2, percentage: 50 },
    { stepId: 3, percentage: 20 },
    { stepId: 4, percentage: 0 },
    { stepId: 5, percentage: 0 },
  ];
  const skills = calculateRadarSkills(stepBreakdown, 15, 2);

  assert.equal(skills.length, 5);
  for (const skill of skills) {
    assert.equal(skill.score >= 0 && skill.score <= 100, true);
    assert.equal(typeof skill.level, 'string');
  }

  const syntaxSkill = skills.find(s => s.subject === 'Syntax & Logic');
  assert.ok(syntaxSkill);
  assert.equal(syntaxSkill.score > 50, true);
});

test('calculateWeeklyVelocity checks on-track thresholds', () => {
  // 600 minutes = 10 hours vs target 10 hours -> 100%
  const vel1 = calculateWeeklyVelocity(600, 10);
  assert.equal(vel1.loggedHours, 10);
  assert.equal(vel1.percentage, 100);
  assert.equal(vel1.isOnTrack, true);

  // 120 minutes = 2 hours vs target 10 hours -> 20%
  const vel2 = calculateWeeklyVelocity(120, 10);
  assert.equal(vel2.loggedHours, 2);
  assert.equal(vel2.percentage, 20);
  assert.equal(vel2.isOnTrack, false);
});
