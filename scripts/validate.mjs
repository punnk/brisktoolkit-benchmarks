#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BENCH_DIR = path.resolve(__dirname, '..', 'benchmarks');

const summary = JSON.parse(await fs.readFile(path.join(BENCH_DIR, 'summary.json'), 'utf8'));
assert.equal(summary.schema, 'brisktoolkit-benchmarks-summary-v1');
assert.equal(summary.tools.length, summary.totalSuites);

let totalVectors = 0;
for (const entry of summary.tools) {
  const filePath = path.join(BENCH_DIR, `${entry.slug}.json`);
  const suite = JSON.parse(await fs.readFile(filePath, 'utf8'));
  assert.equal(suite.schema, 'brisktoolkit-benchmark-suite-v1', `${entry.slug}: invalid schema`);
  assert.equal(suite.slug, entry.slug, `${entry.slug}: slug mismatch`);
  assert.equal(suite.license, 'CC0-1.0', `${entry.slug}: expected CC0-1.0`);
  assert.ok(typeof suite.methodology === 'string' && suite.methodology.length > 20, `${entry.slug}: missing methodology`);
  assert.ok(typeof suite.limitations === 'string' && suite.limitations.length > 10, `${entry.slug}: missing limitations`);
  assert.ok(typeof suite.disclaimer === 'string' && suite.disclaimer.length > 10, `${entry.slug}: missing disclaimer`);
  assert.ok(Array.isArray(suite.citations) && suite.citations.length >= 1, `${entry.slug}: missing citations`);
  assert.ok(Array.isArray(suite.vectors) && suite.vectors.length === entry.vectorCount, `${entry.slug}: vector count mismatch`);
  const seenIds = new Set();
  for (const v of suite.vectors) {
    assert.ok(v.id && !seenIds.has(v.id), `${entry.slug}: duplicate or empty vector id ${v.id}`);
    seenIds.add(v.id);
    assert.ok(v.input !== undefined || v.args !== undefined || v.setup !== undefined, `${entry.slug}/${v.id}: missing input/args/setup`);
    assert.ok(v.expected !== undefined || Array.isArray(v.assertions), `${entry.slug}/${v.id}: missing expected/assertions`);
  }
  totalVectors += suite.vectors.length;
}

assert.equal(totalVectors, summary.totalVectors, 'totalVectors mismatch');
console.log(`PASS: ${summary.tools.length} suites, ${totalVectors} vectors validated.`);
