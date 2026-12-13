import assert from 'node:assert/strict';
import test from 'node:test';
import { demoRequest, initialDays, missing, nextAction, nextPass, optOut, reply, routeLeads, runPass, samples, webinar } from '../src/lib/samples.ts';
import { reconcile, totals } from '../src/lib/settlement.ts';
import { aster, birch, combined, month, original, pricedFee, statementCSV, summarize } from '../src/lib/merchantPricing.ts';
import { projects, skillGroups } from '../src/data/portfolio.ts';

const forBirch = (terms, pending) => month(terms, pending).filter(row => row.merchant === 'Birch');

test('the same volume and commission can hide a merchant loss', () => {
  assert.equal(aster.amount, 10000000);
  assert.equal(birch.amount, aster.amount);
  assert.equal(aster.commission, 250000);
  assert.equal(birch.commission, aster.commission);
  assert.equal(aster.margin, 73000);
  assert.equal(birch.margin, -17000);
  assert.equal(combined.margin, 56000);
  assert.equal(combined.losses, 34000);
  assert.equal((birch.count - aster.count) * 30, 36000);
  assert.equal((birch.costs - aster.costs) - 36000, 54000);
  assert.deepEqual(forBirch().map(r => r.count * r.margin), [-21000, -6000, 10000]);
  const charge = forBirch()[0];
  assert.deepEqual([charge.amount, charge.transfer, charge.commission, charge.costs, charge.margin], [10000, 9750, 250, 285, -35]);
});

test('the proposed contract changes only Birch and rounds the fee for every sale', () => {
  const terms = { rateBps: 267, fixedCents: 0 };
  assert.equal(pricedFee(2000, terms), 53);
  assert.equal(pricedFee(1500, { rateBps: 250, fixedCents: 0 }), 38);
  assert.equal(summarize(forBirch(terms)).margin, -600);
  assert.equal(summarize(forBirch({ ...original, fixedCents: 8 })).margin, 600);
  assert.equal(summarize(forBirch({ ...original, fixedCents: 8 })).losses, 16200);
  assert.deepEqual(summarize(month(terms).filter(r => r.merchant === 'Aster')), aster);
});

test('reported fees deduplicate by line ID and a conflict cannot silently change the margin', () => {
  const { items, ...charge } = forBirch()[0];
  const ready = new Set([charge.id]);
  assert.equal(reconcile([charge], [...items, ...items], ready)[0].costs, 285);
  assert.throws(() => reconcile([charge], [...items, { ...items[0], cost: 500 }], ready), /Conflicting/);
  const partial = reconcile([charge], items.slice(1), new Set());
  assert.equal(partial[0].costs, null);
  assert.equal(totals(partial).margin, null);
  const zero = reconcile([{id:'Z', merchant:'Zed', amount:2500, applicationFee:0}], [], new Set(['Z']));
  assert.equal(totals(zero).margin, 0);
});

test('export reconciles to the numbers shown and missing costs stay blank', () => {
  for (const pending of [undefined, 'B1']) {
    const groups = forBirch(original, pending);
    const total = summarize(groups);
    const csv = statementCSV(groups).trim().split('\r\n').slice(1).map(line => line.split(','));
    assert.equal(csv.length, 2200);
    assert.equal(new Set(csv.map(row => row[0])).size, csv.length);
    assert.equal(csv.filter(row => row[9] === '').length, pending ? 600 : 0);
    assert.equal(total.commission, 250000);
    assert.equal(total.margin, pending ? null : -17000);
    assert.equal(total.losses, pending ? null : 27000);
    assert.equal(total.lossCount, pending ? null : 2100);
    for (const r of csv) {
      assert.equal(Number(r[3]), Number(r[4]) + Number(r[5]));
      if (r[9] === '') assert.deepEqual(r.slice(6), ['', '', '', '']);
      else assert.equal(Number(r[9]), Number(r[4]) - Number(r[6]) - Number(r[7]) - Number(r[8]));
    }
    if (!pending) assert.equal(csv.reduce((sum, row) => sum + Number(row[9]), 0), total.margin);
  }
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
