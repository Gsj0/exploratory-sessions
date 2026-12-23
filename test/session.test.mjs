import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { validate, split, severityCounts } from '../src/session.mjs';

const load = () => readdirSync('data/sessions').filter((f) => f.endsWith('.json')).sort()
  .map((f) => JSON.parse(readFileSync(`data/sessions/${f}`, 'utf8')));
const sessions = load();

test('every sheet is complete and adds up', () => {
  for (const s of sessions) assert.deepEqual(validate(s), [], s.id);
});

test('a sheet whose time does not add up is rejected', () => {
  const broken = { ...sessions[0], time: { setup: 5, testing: 5, investigation: 5 } };
  assert.ok(validate(broken).some((p) => p.includes('time adds up')));
});

test('a finding without evidence is rejected', () => {
  const broken = { ...sessions[0], findings: [{ title: 'x', severity: 'S2' }] };
  assert.ok(validate(broken).some((p) => p.includes('no evidence')));
});

test('a sheet that does not say what it missed is rejected', () => {
  const broken = { ...sessions[0], notCovered: [] };
  assert.ok(validate(broken).some((p) => p.includes('not covered')));
});

test('the time split adds up to 100 per cent', () => {
  for (const s of sessions) {
    const p = split(s);
    assert.ok(Math.abs(p.setup + p.testing + p.investigation - 100) <= 1, s.id);
  }
});

test('severity counts match the findings in the sheets', () => {
  const counts = severityCounts(sessions);
  const total = sessions.reduce((n, s) => n + s.findings.length, 0);
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), total);
});

test('every area a session names exists in the area map', () => {
  const known = new Set(JSON.parse(readFileSync('data/areas.json', 'utf8')).areas.map((a) => a.id));
  for (const s of sessions) {
    for (const area of s.areas) assert.ok(known.has(area), `${s.id} names unknown area ${area}`);
  }
});

test('no session is longer than its own timebox', () => {
  for (const s of sessions) {
    const spent = s.time.setup + s.time.testing + s.time.investigation;
    assert.ok(spent <= s.timebox, `${s.id} spent ${spent} of ${s.timebox}`);
  }
});
