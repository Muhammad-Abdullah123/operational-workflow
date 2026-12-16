import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePlanPrice,
  filterWorkflowRuns,
  getShowcaseSummary,
  validateTrialForm,
  WORKFLOW_RUNS,
} from './saasLogic';

test('calculatePlanPrice returns monthly pricing without discount', () => {
  const res = calculatePlanPrice(79, 'monthly');
  assert.equal(res.perMonth, 79);
  assert.equal(res.billedAnnuallyTotal, 948);
  assert.equal(res.annualSavings, 0);
});

test('calculatePlanPrice applies 20% annual discount accurately', () => {
  const res = calculatePlanPrice(79, 'annual', 0.2);
  assert.equal(res.perMonth, 63);
  assert.equal(res.billedAnnuallyTotal, 756);
  assert.equal(res.annualSavings, 192);
});

test('getShowcaseSummary scales metrics across timeframes', () => {
  const sevenDay = getShowcaseSummary('automation', '7d');
  const ninetyDay = getShowcaseSummary('automation', '90d');
  assert.notEqual(sevenDay.primaryMetricValue, ninetyDay.primaryMetricValue);
  assert.equal(sevenDay.chartSeries.length, 7);
});

test('filterWorkflowRuns filters by category tab, status, and search query', () => {
  const automationRuns = filterWorkflowRuns(WORKFLOW_RUNS, {
    tab: 'automation',
    status: 'All',
    query: '',
  });
  assert.ok(automationRuns.length > 0);
  assert.ok(automationRuns.every((r) => r.category === 'automation'));

  const reviewRuns = filterWorkflowRuns(WORKFLOW_RUNS, {
    tab: 'all',
    status: 'Review',
    query: '',
  });
  assert.ok(reviewRuns.every((r) => r.status === 'Review'));

  const emptySearch = filterWorkflowRuns(WORKFLOW_RUNS, {
    tab: 'all',
    status: 'All',
    query: 'nonexistent-pipeline-xyz',
  });
  assert.equal(emptySearch.length, 0);
});

test('validateTrialForm rejects empty or invalid email and accepts valid input', () => {
  const invalid = validateTrialForm({
    fullName: 'A',
    workEmail: 'not-an-email',
    company: '',
    teamSize: '10-50',
    planId: 'professional',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.workEmail);
  assert.ok(invalid.errors.company);

  const valid = validateTrialForm({
    fullName: 'Jordan Lee',
    workEmail: 'jordan@northstar.io',
    company: 'Northstar Freight',
    teamSize: '50-250',
    planId: 'professional',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
