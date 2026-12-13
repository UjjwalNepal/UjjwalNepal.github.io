import assert from 'node:assert/strict';
import test from 'node:test';
import { demoRequest, initialDays, missing, nextAction, nextPass, optOut, reply, routeLeads, runPass, samples, webinar } from '../src/lib/samples.ts';
import { feeReport, payments, reconcile, totals } from '../src/lib/settlement.ts';
import { projects, skillGroups } from '../src/data/portfolio.ts';

test('a profitable batch hides a loss for one merchant with equal volume and commission', () => {
  const complete = new Set(payments.map(p => p.id));
  const rows = reconcile(payments, feeReport, complete);
  assert.deepEqual(rows.map(row => row.margin), [80, 34, -35, 16]);
  assert.deepEqual(totals(rows.slice(0, 2)), { amount: 16000, commission: 400, costs: 286, margin: 114 });
  assert.deepEqual(totals(rows.slice(2)), { amount: 16000, commission: 400, costs: 419, margin: -19 });
  assert.deepEqual(totals(rows), { amount: 32000, commission: 800, costs: 705, margin: 95 });
  assert.deepEqual(reconcile(payments, [...feeReport, ...feeReport], complete), rows);
  assert.throws(() => reconcile(payments, [...feeReport, { ...feeReport[0], cost: 500 }], complete), /Conflicting/);
});

test('a late or partial fee report cannot be mistaken for a zero cost', () => {
  const complete = new Set(['A1', 'A2', 'B2']);
  const rows = reconcile(payments, feeReport.filter(f => f.id !== 'B1-i'), complete);
  assert.equal(rows[2].commission, 250);
  assert.equal(rows[2].margin, null);
  assert.equal(totals(rows.slice(2)).margin, null);
  assert.equal(totals(rows).margin, null);
  assert.equal(totals(rows.slice(0, 2)).margin, 114);
  const zero = reconcile([{id:'Z', merchant:'Zed', amount:2500, applicationFee:0}], [], new Set(['Z']));
  assert.equal(totals(zero).margin, 0);
});

test('current scores take priority, then one incomplete date is repaired per pass', () => {
  assert.deepEqual(missing(initialDays[1]), ['Category', 'Shop']);
  assert.deepEqual(missing(initialDays[3]), ['Shop']);
  let days = initialDays;
  for (const day of ['Today', 'Tue', 'Thu']) {
    assert.equal(nextPass(days).day, day);
    const after = runPass(days);
    assert.deepEqual(after.filter((row, index) => row !== days[index]).map(row => row.day), [day]);
    days = after;
  }
  assert.equal(nextPass(days), undefined);
  assert.deepEqual(runPass(days), days);
});

test('a later enquiry cannot restart follow-up after a reply or opt-out', () => {
  const events = [demoRequest, reply, webinar, webinar];
  const leads = routeLeads(events);
  assert.equal(leads.size, 1);
  const lee = leads.get(demoRequest.email);
  assert.deepEqual([...lee.sources], ['Demo request', 'Webinar']);
  assert.equal(lee.owner, 'Alex');
  assert.equal(nextAction(lee), 'Review reply');
  assert.equal(nextAction(routeLeads([optOut, ...events]).get(demoRequest.email)), 'Do not contact');
  const other = routeLeads([webinar, demoRequest]).get(demoRequest.email);
  assert.equal(other.owner, 'Sam');
  assert.equal(nextAction(other), 'One reminder pending');
  assert.equal(routeLeads([...events, { ...demoRequest, email: 'me@example.com' }]).size, 2);
});

test('each case and sample has a distinct link and skills refer to existing cases', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  assert.equal(new Set(samples.map(s => s.id)).size, samples.length);
  for (const project of projects) if (project.sample) assert.ok(samples.some(s => s.id === project.sample));
  for (const group of skillGroups) assert.ok(projects.some(p => p.id === group.project));
});
