import { reconcile, totals, type FeeLine, type Payment } from "./settlement.ts";

// One fictional month in USD cents. Each row represents identical payments.
// Both contracts put all three itemized costs on the platform.
export const segments = [
  { id: "A1", merchant: "Aster", count: 800, card: "Debit", amount: 10000, interchange: 110, scheme: 10, processing: 30 },
  { id: "A2", merchant: "Aster", count: 200, card: "Credit", amount: 10000, interchange: 235, scheme: 20, processing: 30 },
  { id: "B1", merchant: "Birch", count: 600, card: "Credit", amount: 10000, interchange: 235, scheme: 20, processing: 30 },
  { id: "B2", merchant: "Birch", count: 1500, card: "Debit", amount: 2000, interchange: 22, scheme: 2, processing: 30 },
  { id: "B3", merchant: "Birch", count: 100, card: "Debit", amount: 10000, interchange: 110, scheme: 10, processing: 30 },
] as const;

export const original = { rateBps: 250, fixedCents: 0 };
export type Terms = typeof original;

// The model rounds half up on each sale. This is a contract assumption.
export function pricedFee(amount: number, { rateBps, fixedCents }: Terms) {
  return Math.floor((amount * rateBps + 5000) / 10000) + fixedCents;
}

const report = segments.flatMap(({ id, interchange, scheme, processing }): FeeLine[] => [
  { id: id + "-i", charge: id, kind: "Interchange", cost: interchange },
  { id: id + "-n", charge: id, kind: "Card network", cost: scheme },
  { id: id + "-p", charge: id, kind: "Processing", cost: processing },
]);

// Apply the proposed terms to Birch only. The merchant's sales mix and the
// underlying costs stay the same, so the difference comes entirely from price.
export function month(terms: Terms = original, waitingFor?: string) {
  const payments = segments.map(({ id, merchant, amount }): Payment => {
    if (merchant === "Aster") return { id, merchant, amount, applicationFee: pricedFee(amount, original) };
    return { id, merchant, amount, transfer: amount - pricedFee(amount, terms) };
  });
  const reported = report.filter(row => row.charge !== waitingFor);
  const rows = reconcile(payments, reported, new Set(reported.map(row => row.charge)));
  return rows.map((row, i) => ({ ...row, count: segments[i].count, card: segments[i].card }));
}

export type Cohort = ReturnType<typeof month>[number];

export function summarize(groups: Cohort[]) {
  const summary = totals(groups.map(row => ({
    ...row,
    amount: row.amount * row.count,
    commission: row.commission * row.count,
    costs: row.costs === null ? null : row.costs * row.count,
  })));
  const losing = groups.filter(row => row.margin !== null && row.margin < 0);
  return {
    ...summary,
    count: groups.reduce((n, row) => n + row.count, 0),
    lossCount: summary.costs === null ? null : losing.reduce((n, row) => n + row.count, 0),
    losses: summary.costs === null ? null : losing.reduce((n, row) => n - row.margin * row.count, 0),
  };
}

export const baseline = month();
export const aster = summarize(baseline.filter(row => row.merchant === "Aster"));
export const birch = summarize(baseline.filter(row => row.merchant === "Birch"));
export const combined = summarize(baseline);

export function statementCSV(groups: Cohort[]) {
  const records = ["fictional_charge,merchant,card,sale_usd_cents,commission_usd_cents,merchant_usd_cents,interchange_usd_cents,network_usd_cents,processing_usd_cents,margin_usd_cents"];
  for (const row of groups) {
    const cost = (kind: FeeLine["kind"]) => row.items.find(line => line.kind === kind)?.cost;
    for (let n = 1; n <= row.count; n++) {
      records.push([row.id + "-" + n, row.merchant, row.card, row.amount, row.commission,
        row.amount - row.commission, cost("Interchange"), cost("Card network"), cost("Processing"), row.margin].join(","));
    }
  }
  return records.join("\r\n") + "\r\n";
}

export const usd = (cents: number, decimals = 2) => (cents / 100).toLocaleString("en-US", {
  style: "currency", currency: "USD", minimumFractionDigits: decimals, maximumFractionDigits: decimals,
});
export const count = (n: number) => n.toLocaleString("en-US");
