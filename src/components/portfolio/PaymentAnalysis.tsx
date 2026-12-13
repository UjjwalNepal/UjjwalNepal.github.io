import { useState } from "react";
import { Link } from "react-router-dom";
import { feeReport, payments, reconcile, totals } from "@/lib/settlement";

const usd = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

function Margin({ cents }: { cents: number | null }) {
  if (cents === null) return <span className="unpriced">Pending</span>;
  return <strong className={cents < 0 ? "loss" : "gain"}>{cents > 0 ? "+" : ""}{usd(cents)}</strong>;
}

export default function PaymentAnalysis() {
  const [late, setLate] = useState(false);
  const [id, select] = useState("B1");
  const reported = payments.filter(p => !late || p.id !== "B1");
  const complete = new Set(reported.map(p => p.id));
  const rows = reconcile(payments, feeReport.filter(f => complete.has(f.charge)), complete);
  const batch = totals(rows);
  const merchants = Array.from(new Set(rows.map(p => p.merchant)));
  const selected = rows.find(row => row.id === id);
  const account = totals(rows.filter(row => row.merchant === selected.merchant));
  return <>
    <p className="content-lead">Aster and Birch each sold $160 and paid the platform $4 in commission. The platform paid the card processing costs for both merchants. Did it earn money on both accounts?</p>
    <div className="demo-area settlement">
      <div role="group" aria-label="Fee report timing" className="report-switch">
        <button aria-pressed={!late} onClick={() => setLate(false)}>All fees reported</button>
        <button aria-pressed={late} onClick={() => { setLate(true); select("B1"); }}>B1 fees delayed</button>
      </div>
      <table className="margin-table">
        <caption className="sr-only">Platform margin by connected merchant in USD</caption>
        <thead><tr><th scope="col">Merchant</th><th scope="col">Sales</th><th scope="col">Commission</th><th scope="col">Costs</th><th scope="col">Margin</th></tr></thead>
        <tbody>{[...merchants, "Total"].map(name => {
          const group = name === "Total" ? batch : totals(rows.filter(row => row.merchant === name));
          return <tr key={name}><th scope="row">{name}</th><td>{usd(group.amount)}</td><td>{usd(group.commission)}</td>
            <td>{group.costs === null ? "Pending" : usd(group.costs)}</td><td><Margin cents={group.margin} /></td></tr>;
        })}</tbody>
      </table>
      <p aria-live="polite">{late
        ? "The merchant transfer tells us what Birch paid in commission. Until B1’s fees arrive, neither Birch’s margin nor the batch total is final."
        : "The batch earned " + usd(batch.margin) + " after payment costs. Aster’s gains hid a loss on Birch. Compare B1 with A1 to see where the two $100 payments diverged."}</p>
      <h2>Trace a payment</h2>
      <div className="charge-picker" role="group" aria-label="Select a charge">
        {rows.map(row => <button key={row.id} onClick={() => select(row.id)} aria-pressed={selected.id === row.id}>
          <span>{row.id} · {row.merchant}</span><span>{usd(row.amount)}</span><Margin cents={row.margin} />
        </button>)}
      </div>
      <div aria-live="polite">
        <p>{selected.applicationFee !== undefined
          ? <>For {selected.id}, the application fee records the {usd(selected.commission)} commission directly. Its receipt represents the same money, so it counts once.</>
          : <>For {selected.id}, the platform transferred {usd(selected.transfer)} of the {usd(selected.amount)} charge to {selected.merchant}. The remaining {usd(selected.commission)} is its commission before costs.</>}</p>
        <dl className="sample-ledger">
          <div><dt>Platform commission</dt><dd>{usd(selected.commission)}</dd></div>
          {selected.items.map(line => <div key={line.id}><dt>{line.kind}</dt><dd>{usd(-line.cost)}</dd></div>)}
          {selected.costs === null && <div><dt>Payment costs</dt><dd>Awaiting report</dd></div>}
          <div><dt>Margin on {selected.id}</dt><dd><Margin cents={selected.margin} /></dd></div>
        </dl>
        {selected.margin !== null && <p>{selected.margin < 0
          ? <>Interchange and network costs alone exceeded the commission. The platform needed {usd(selected.costs)} to break even on B1. B2 earned {usd(account.margin - selected.margin)}, leaving a {usd(-account.margin)} loss on Birch.</>
          : <>The platform kept {usd(selected.margin)} on {selected.id} after payment costs. {account.margin === null ? "The other payment is still missing its fee report." : "Check the other payment before judging the merchant’s overall margin."}</>}</p>}
      </div>
    </div>
    <p className="method-note">Fictional USD figures illustrate the problem I worked on at <Link to="/work/fluxmap/">Fluxmap</Link>. These amounts represent neither actual Stripe rates nor customer results. Margin excludes other business expenses.</p>
  </>;
}
