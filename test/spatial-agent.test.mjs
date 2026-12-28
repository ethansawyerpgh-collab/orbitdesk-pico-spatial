import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeShockVar,
  runSpatialCodeCheck,
  computeSpatialLayout,
  executeSpatialWorkflow,
  interpretSpatialPrompt,
} from '../src/spatial-agent.mjs';

test('computeShockVar computes deterministic 1-day 99% VaR under volatility shock', () => {
  const res = computeShockVar({ portfolioUsd: 50000, dailyVolPct: 2.1, shockMultiplier: 2.2, confidenceZ: 2.326 });
  assert.equal(res.shockedVolPct, 4.62);
  assert.equal(res.varPct, 10.75);
  assert.equal(res.varUsd, 5375);
  assert.ok(res.recommendedCashPct >= 20);
});

test('runSpatialCodeCheck approves parameterized SQL and catches SQLi/OS cmd injection', () => {
  const safe = runSpatialCodeCheck('const row = db.prepare("SELECT * FROM users WHERE id = ?").get(id);');
  assert.equal(safe.approved, true);
  assert.equal(safe.passed, 4);

  const unsafe = runSpatialCodeCheck('const q = `SELECT * FROM users WHERE id = ${req.params.id}`; exec(cmd);');
  assert.equal(unsafe.approved, false);
  assert.equal(unsafe.passed, 2);
});

test('computeSpatialLayout centers focused panel at 1.24m and recesses peripherals', () => {
  const panels = computeSpatialLayout({ layoutMode: 'focus', focusPanelId: 'risk-cube', depthMultiplier: 1.2 });
  assert.equal(panels.length, 4);
  const focused = panels.find(p => p.id === 'risk-cube');
  const other = panels.find(p => p.id === 'orchestrator');
  assert.equal(focused.focused, true);
  assert.equal(focused.pose.radiusM, 1.24);
  assert.ok(focused.pose.xrBackPx > other.pose.xrBackPx);
  assert.ok(other.pose.radiusM > focused.pose.radiusM);
});

test('interpretSpatialPrompt routes natural language spatial commands accurately', () => {
  const r1 = interpretSpatialPrompt('Stress test my portfolio risk VaR under shock');
  assert.equal(r1.focusPanelId, 'risk-cube');
  assert.ok(r1.agentOutput.varUsd > 0);

  const r2 = interpretSpatialPrompt('Pull up the code lens and verify the SQL patch');
  assert.equal(r2.focusPanelId, 'code-lens');
  assert.equal(r2.agentOutput.approved, true);

  const r3 = interpretSpatialPrompt('Switch to seated desk stack mode');
  assert.equal(r3.layoutMode, 'stack');
});
