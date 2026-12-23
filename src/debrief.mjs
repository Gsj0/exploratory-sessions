// The debrief: what the sessions covered, what they found, and what the
// session count hides. Coverage here is self-reported, so the number of
// sessions on an area is not the same as the number of ways it was explored.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { validate, split, severityCounts } from './session.mjs';

const dir = 'data/sessions';
const sessions = readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
  .map((f) => JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')));
const areaMap = JSON.parse(readFileSync('data/areas.json', 'utf8')).areas;

const problems = sessions.flatMap((s) => validate(s).map((p) => `${s.id}: ${p}`));

// area -> { sessions: [ids], charterTypes: Set }
const coverage = new Map(areaMap.map((a) => [a.id, { area: a, sessions: [], charterTypes: new Set() }]));
for (const session of sessions) {
  for (const area of session.areas) {
    const entry = coverage.get(area);
    if (!entry) continue;
    entry.sessions.push(session.id);
    entry.charterTypes.add(session.charterType);
    entry.byType = entry.byType || new Map();
    entry.byType.set(session.charterType, [...(entry.byType.get(session.charterType) || []), session.id]);
  }
}

const counts = severityCounts(sessions);
const lines = [];
lines.push('# Session debrief');
lines.push('');
lines.push(`${sessions.length} sessions, ${sessions.reduce((n, s) => n + s.timebox, 0)} minutes timeboxed, ${Object.values(counts).reduce((a, b) => a + b, 0)} findings (S1 ${counts.S1}, S2 ${counts.S2}, S3 ${counts.S3}, S4 ${counts.S4}).`);
lines.push('');
lines.push('| Session | Charter type | Minutes | Testing | Investigation | Areas | Findings |');
lines.push('| --- | --- | --- | --- | --- | --- | --- |');
for (const s of sessions) {
  const p = split(s);
  lines.push(`| ${s.id} | ${s.charterType} | ${s.timebox} | ${p.testing}% | ${p.investigation}% | ${s.areas.join(', ')} | ${s.findings.length} |`);
}
lines.push('');
lines.push('## Coverage by area');
lines.push('');
lines.push('Sessions counts how many sessions touched the area. Charter types counts how many different *kinds* of exploration touched it, which is the number that says whether the area was explored or just visited.');
lines.push('');
lines.push('| Area | Risk | Sessions | Charter types | Verdict |');
lines.push('| --- | --- | --- | --- | --- |');
for (const { area, sessions: ids, charterTypes } of coverage.values()) {
  const verdict = ids.length === 0 ? 'never touched'
    : charterTypes.size === 1 && ids.length > 1 ? 'visited repeatedly, one way'
    : charterTypes.size === 1 ? 'one way only' : 'more than one way';
  lines.push(`| ${area.name} | ${area.risk} | ${ids.length ? ids.join(', ') : '-'} | ${charterTypes.size} | ${verdict} |`);
}
lines.push('');

const thin = [...coverage.values()].flatMap((c) =>
  [...(c.byType || new Map()).entries()]
    .filter(([, ids]) => ids.length > 1)
    .map(([type, ids]) => ({ area: c.area, type, ids }))
);
const untouched = [...coverage.values()].filter((c) => c.sessions.length === 0);
lines.push('## What the session count hides');
lines.push('');
if (thin.length) {
  for (const t of thin) {
    lines.push(`- ${t.area.name}: ${t.ids.length} sessions ran the same "${t.type}" charter (${t.ids.join(', ')}). The same exploration on a different device or account is one look, not two.`);
  }
} else {
  lines.push('- Every area with more than one session saw more than one kind of exploration.');
}
lines.push('');
if (untouched.length) {
  lines.push(`Never touched: ${untouched.map((u) => `${u.area.name} (${u.area.risk} risk)`).join(', ')}.`);
} else {
  lines.push('Every area in the map was touched by at least one session.');
}
lines.push('');
lines.push('## Sheet problems');
lines.push('');
lines.push(problems.length ? problems.map((p) => `- ${p}`).join('\n') : '- none: every sheet adds up, says what it did not cover, and gives every finding evidence.');

mkdirSync('results', { recursive: true });
writeFileSync('results/debrief.md', lines.join('\n') + '\n');
console.log(lines.join('\n'));
