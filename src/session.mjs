// A session sheet is the record of one timeboxed exploration.
// Everything here is computed from the sheet, never inferred.

export const REQUIRED = ['id', 'charter', 'charterType', 'timebox', 'time', 'areas', 'findings', 'notes', 'notCovered'];

export function validate(session) {
  const problems = [];
  for (const field of REQUIRED) {
    if (session[field] === undefined || session[field] === null) problems.push(`missing ${field}`);
  }
  const spent = ['setup', 'testing', 'investigation'].reduce((sum, k) => sum + (session.time?.[k] ?? 0), 0);
  if (spent !== session.timebox) {
    problems.push(`time adds up to ${spent} minutes, the timebox is ${session.timebox}`);
  }
  for (const finding of session.findings ?? []) {
    if (!finding.evidence) problems.push(`finding "${finding.title}" has no evidence`);
    if (!finding.severity) problems.push(`finding "${finding.title}" has no severity`);
  }
  if (!session.notCovered?.length) problems.push('the sheet does not say what was not covered');
  if (!session.notes?.trim()) problems.push('the sheet has no notes');
  return problems;
}

export function split(session) {
  const total = session.time.setup + session.time.testing + session.time.investigation;
  return {
    setup: Math.round((session.time.setup / total) * 100),
    testing: Math.round((session.time.testing / total) * 100),
    investigation: Math.round((session.time.investigation / total) * 100),
  };
}

export function severityCounts(sessions) {
  const counts = { S1: 0, S2: 0, S3: 0, S4: 0 };
  for (const session of sessions) {
    for (const finding of session.findings) counts[finding.severity] = (counts[finding.severity] ?? 0) + 1;
  }
  return counts;
}
