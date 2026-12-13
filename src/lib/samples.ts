export const samples = [
  { id: "ingestion", title: "Recover a missing day", summary: "Replay a batch of daily records and check that an existing day is never counted twice." },
  { id: "payments", title: "Reconcile a payout", summary: "Compare a bank deposit with a payment report and find the entry that explains the gap." },
  { id: "sales", title: "Route a sales lead", summary: "See how a HubSpot-style workflow handles repeat enquiries, ownership and follow-up." },
] as const;

export type Sample = typeof samples[number];

export const readings = [
  { day: "Mon", orders: 18 }, { day: "Tue", orders: 12 }, { day: "Wed", orders: 21 },
  { day: "Thu", orders: 16 }, { day: "Fri", orders: 20 },
];
export const initialDays = readings.filter(r => r.day !== "Wed");

export function replay(existing: typeof readings, batch: typeof readings) {
  const byDay = new Map(existing.map(r => [r.day, r]));
  let repeated = 0;
  for (const row of batch) {
    if (byDay.has(row.day)) repeated++;
    else byDay.set(row.day, row);
  }
  return { rows: [...byDay.values()], added: byDay.size - existing.length, repeated };
}

// All monetary amounts in this sample are USD cents.
export const report = { charges: 20000, fees: 650, refund: 4000, deposit: 15350 };
export function reconcile(includeRefund: boolean) {
  const expected = report.charges - report.fees - (includeRefund ? report.refund : 0);
  return { expected, difference: expected - report.deposit };
}

type Lead = { email: string; source: string; owner: string };
export const enquiries: Lead[] = [
  { email: "lee@example.com", source: "Demo form", owner: "Alex" },
  { email: "Lee@example.com", source: "Webinar", owner: "Sam" },
];

export function routeLeads(events: Lead[]) {
  const contacts = new Map<string, { owner: string; sources: Set<string> }>();
  for (const { email, source, owner } of events) {
    const key = email.trim().toLowerCase();
    const contact = contacts.get(key) ?? { owner, sources: new Set<string>() };
    contact.sources.add(source);
    contacts.set(key, contact);
  }
  return contacts;
}
