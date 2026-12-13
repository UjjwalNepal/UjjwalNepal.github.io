import assert from 'node:assert/strict';
import test from 'node:test';
import { enquiries, initialDays, readings, reconcile, replay, routeLeads, samples } from '../src/lib/samples.ts';
import { projects, skillGroups } from '../src/data/portfolio.ts';

test('existing days survive an overlapping backfill and a repeat adds nothing', () => {
  const first = replay(initialDays, readings);
  assert.equal(first.added, 1);
  assert.equal(first.repeated, 4);
  assert.equal(first.rows.reduce((n, r) => n + r.orders, 0), 87);
  assert.deepEqual(replay(first.rows, readings), { rows: first.rows, added: 0, repeated: 5 });
  assert.equal(initialDays.length, 4);
});

test('the missing refund explains exactly the deposit difference, in USD cents', () => {
  assert.deepEqual(reconcile(false), { expected: 19350, difference: 4000 });
  assert.deepEqual(reconcile(true), { expected: 15350, difference: 0 });
});

test('repeat enquiries keep their original owner and each source once', () => {
  const leads = routeLeads([...enquiries, ...enquiries]);
  assert.equal(leads.size, 1);
  assert.deepEqual(leads.get('lee@example.com'), { owner: 'Alex', sources: new Set(['Demo form', 'Webinar']) });
  assert.equal(routeLeads([...enquiries, { ...enquiries[0], email: 'me@example.com' }]).size, 2);
});

test('each case and sample has a distinct link and skills refer to existing cases', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  assert.equal(new Set(samples.map(s => s.id)).size, samples.length);
  for (const project of projects) if (project.sample) assert.ok(samples.some(s => s.id === project.sample));
  for (const group of skillGroups) assert.ok(projects.some(p => p.id === group.project));
});
