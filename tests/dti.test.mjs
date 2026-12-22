import test from 'node:test';
import assert from 'node:assert/strict';
import { preCheck } from '../public/dti.js';

test('monthly income within policy continues', () => {
  const r = preCheck({ income: 5000, frequency: 'monthly', monthlyDebt: 1500 });
  assert.equal(r.dti, 30);
  assert.equal(r.decision, 'Continue application');
});

test('monthly income above policy is referred', () => {
  const r = preCheck({ income: 5000, frequency: 'monthly', monthlyDebt: 2500 });
  assert.equal(r.dti, 50);
  assert.equal(r.decision, 'Refer to underwriter');
});

test('exactly 40% continues', () => {
  assert.equal(preCheck({ income: 5000, frequency: 'monthly', monthlyDebt: 2000 }).decision, 'Continue application');
});

test('zero income is rejected', () => {
  assert.equal(preCheck({ income: 0, frequency: 'monthly', monthlyDebt: 100 }).ok, false);
});

test('KAN-4: annual income is divided by 12', () => {
  const r = preCheck({ income: 60000, frequency: 'annual', monthlyDebt: 2500 });
  assert.equal(r.dti, 50);
  assert.equal(r.decision, 'Refer to underwriter');
});
