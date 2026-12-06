import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comparePrices, parseComparisonInput } from './price-comparison.ts';

test('a discount scenario compares prices against the competitor and preserves contribution', () => {
  const result = comparePrices(1000, 950, 700)!;
  assert.equal(result.contribution, 300);
  assert.equal(result.competitorContribution, 250);
  assert.equal(result.marginPercent, 30);
  assert.ok(Math.abs(result.gapPercent - 5.2631578947) < 1e-8);
  assert.ok(Math.abs(result.volumeChangePercent! - 20) < 1e-8);
  // 100 sales at the original price and 120 at the comparison price contribute equally.
  assert.equal(100 * result.contribution, 120 * result.competitorContribution);
});

test('a price increase can preserve contribution with fewer units; equal prices need no change', () => {
  assert.ok(Math.abs(comparePrices(900, 1000, 700)!.volumeChangePercent! + 100 / 3) < 1e-8);
  const same = comparePrices(1000, 1000, 700)!;
  assert.equal(same.gapPercent, 0);
  assert.equal(same.volumeChangePercent, 0);
  assert.equal(comparePrices(1000, 950, 0)!.marginPercent, 100);
});

test('loss-making scenarios retain negative margins without a misleading sales-volume target', () => {
  assert.equal(comparePrices(1000, 700, 700)!.volumeChangePercent, null);
  assert.equal(comparePrices(600, 950, 700)!.volumeChangePercent, null);
  assert.ok(comparePrices(600, 950, 700)!.marginPercent < 0);
});

test('invalid, missing, ambiguous and overflowing values cannot become plausible results', () => {
  for (const value of [0, -1, NaN, Infinity]) assert.equal(comparePrices(value, 950, 700), null);
  assert.equal(comparePrices(1000, 0, 700), null);
  assert.equal(comparePrices(1000, 950, -1), null);
  assert.equal(comparePrices(1e308, 1e-308, 0), null);
  assert.equal(parseComparisonInput(' 123,45 '), 123.45);
  assert.equal(parseComparisonInput('123.45'), 123.45);
  for (const value of ['', ' ', '1.000,50', '1,000.50', '12abc', '-1', 'Infinity']) {
    assert.ok(Number.isNaN(parseComparisonInput(value)));
  }
});
