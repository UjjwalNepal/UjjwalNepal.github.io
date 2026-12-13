// Fictional USD amounts in integer cents. Both contracts put the itemized costs
// below on the platform. A transfer and an application fee are alternative
// ways to identify a commission, never two sources of revenue on one charge.
export type Payment = {
  id: string;
  merchant: string;
  amount: number;
} & ({ applicationFee: number; transfer?: never } | { transfer: number; applicationFee?: never });

export type FeeLine = {
  id: string;
  charge: string;
  kind: "Interchange" | "Card network" | "Processing";
  cost: number;
};

export function reconcile(payments: Payment[], report: FeeLine[], complete: Set<string>) {
  const fees = new Map<string, FeeLine>();
  for (const row of report) {
    const existing = fees.get(row.id);
    if (existing && (existing.charge !== row.charge || existing.cost !== row.cost || existing.kind !== row.kind)) {
      throw new Error("Conflicting fee records");
    }
    fees.set(row.id, row);
  }
  return payments.map(payment => {
    const commission = payment.applicationFee ?? payment.amount - payment.transfer;
    const items = Array.from(fees.values()).filter(row => row.charge === payment.id);
    const costs = complete.has(payment.id) ? items.reduce((sum, row) => sum + row.cost, 0) : null;
    return { ...payment, commission, items, costs, margin: costs === null ? null : commission - costs };
  });
}

export function totals(rows: ReturnType<typeof reconcile>) {
  const commission = rows.reduce((sum, row) => sum + row.commission, 0);
  const costs = rows.some(row => row.costs === null) ? null : rows.reduce((sum, row) => sum + row.costs, 0);
  return {
    amount: rows.reduce((sum, row) => sum + row.amount, 0),
    commission, costs, margin: costs === null ? null : commission - costs,
  };
}
