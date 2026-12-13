import { useState } from "react";
import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import { birch, count, month, original, statementCSV, summarize, usd } from "@/lib/merchantPricing";
import { Amount, FeeTrace } from "./FluxmapCase";

function exportMonth(groups: ReturnType<typeof month>) {
  const csv = new Blob([statementCSV(groups)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(csv);
  const a = document.createElement("a");
  a.href = url;
  a.download = "fictional-birch-payments-usd-cents.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PaymentAnalysis() {
  const [terms, setTerms] = useState(original);
  const [id, select] = useState("B1");
  const [late, setLate] = useState(false);
  const rows = month(terms, late ? "B1" : undefined).filter(row => row.merchant === "Birch");
  const selected = rows.find(row => row.id === id);
  const account = summarize(rows);
  const rate = (terms.rateBps / 100).toFixed(2) + "%";
  return <div className="fm-analysis">
    <p className="content-lead">Birch processed $100,000 across 2,200 card payments. The platform collected 2.50% per sale and lost $170 after fees. What would a different contract have changed?</p>
    <p className="fm-note">A fictional month in USD, based on the pricing problem in <Link to="/work/fluxmap/">the Fluxmap case study</Link>. All costs and rates here are illustrative.</p>
    <section className="fm-pricing">
      <h2>Reprice the same payments</h2>
      <p>Only Birch’s contract changes. Sales, card mix and costs stay fixed. Each commission rounds to the nearest cent before the monthly total is calculated.</p>
      <div className="fm-controls">
        <label>Rate per sale <output>{rate}</output>
          <input aria-label="Commission percentage" aria-valuetext={rate} type="range" min="175" max="325" step="1" value={terms.rateBps}
            onChange={e => setTerms({ ...terms, rateBps: Number(e.target.value) })} />
        </label>
        <label>Fixed fee per sale <output>{usd(terms.fixedCents)}</output>
          <input aria-label="Fixed fee in cents" aria-valuetext={usd(terms.fixedCents)} type="range" min="0" max="30" step="1" value={terms.fixedCents}
            onChange={e => setTerms({ ...terms, fixedCents: Number(e.target.value) })} />
        </label>
      </div>
      <div className="report-switch" role="group" aria-label="Compare contract terms">
        {[
          { label: "Original contract", rateBps: 250, fixedCents: 0 },
          { label: "2.67% of sales", rateBps: 267, fixedCents: 0 },
          { label: "2.50% plus 8¢", rateBps: 250, fixedCents: 8 },
        ].map(({ label, rateBps, fixedCents }) =>
          <button key={label} aria-pressed={terms.rateBps === rateBps && terms.fixedCents === fixedCents}
            onClick={() => setTerms({ rateBps, fixedCents })}>{label}</button>)}
      </div>
      <div className="fm-outcome" aria-live="polite">
        <div><span>Commission</span><strong>{usd(account.commission, 0)}</strong></div>
        <div><span>Costs</span><strong>{late ? "Pending" : usd(account.costs, 0)}</strong></div>
        <div><span>Margin</span><Amount cents={account.margin} /></div>
        <p>{late ? "The credit card fee report is missing. This leaves 600 payments unresolved, so the full month stays open."
          : account.lossCount > 0 ? <>{count(account.lossCount)} payments still lose money. They cost the platform {usd(account.losses, 0)} more than they earn. Other payments contribute {usd(account.margin + account.losses, 0)}.</>
          : <>Every payment covers its costs. The platform collects {usd(account.commission - birch.commission, 0)} more from Birch than under the original contract.</>}</p>
      </div>
    </section>
    <section>
      <h2>Where the margin comes from</h2>
      <p>Each row groups payments with identical costs. Select a group to see one charge and the amount transferred to Birch.</p>
      <div className="fm-cohorts" role="group" aria-label="Payment groups">
        <div aria-hidden="true"><span>Card &amp; sale</span><span>Count</span><span>Each</span><span>Margin</span></div>
        {rows.map(row => <button key={row.id} aria-pressed={selected.id === row.id} onClick={() => select(row.id)}>
          <span>{row.card} · {usd(row.amount, 0)}</span><span>{count(row.count)}</span>
          <span><span className="sr-only">Per payment </span><Amount cents={row.margin} decimals={2} /></span>
          <span><span className="sr-only">Group total </span><Amount cents={row.margin === null ? null : row.margin * row.count} /></span>
        </button>)}
      </div>
      <div className="fm-detail" aria-live="polite">
        <div>
          <h3>{usd(selected.amount, 0)} {selected.card.toLowerCase()} payment</h3>
          <p>The platform transfers {usd(selected.transfer)} to Birch. The difference between the sale and that transfer is the commission. The platform pays the costs listed here.</p>
          <p>{selected.costs === null ? "Without the fee report, the transfer tells us the commission but leaves the cost unknown."
            : selected.id === "B1" ? "The issuing bank’s interchange and the network fee together come to $2.55 before the processor takes its 30¢."
            : selected.id === "B2" ? "A 30¢ processing cost absorbs 1.50% of this small sale. On a $100 payment the same 30¢ costs just 0.30%."
            : "Compared with a $100 credit payment, this debit sale costs $1.05 less in interchange and 10¢ less in network fees."}</p>
        </div>
        <FeeTrace row={selected} />
      </div>
      <label className="fm-delay"><input type="checkbox" checked={late} onChange={e => { setLate(e.target.checked); select("B1"); }} />Show the month before the credit card fees arrive</label>
    </section>
    <section>
      <h2>Why 2.67% still falls short</h2>
      <p>On paper, $2,670 in costs divided by $100,000 in sales gives a break-even rate of 2.67%. On a $20 sale that rate yields 53.4¢, rounded to 53¢. Across 1,500 small sales the missing fractions add up to $6.</p>
      <p>Adding 8¢ to the original fee instead would cover the month by $6. It would also put more of the increase on small orders, while each $100 credit payment would still lose 27¢. The choice depends on which part of the contract the platform wants to change.</p>
      <button className="text-action" onClick={() => exportMonth(rows)}><Download size={16} /> Download 2,200 fictional payments (CSV)</button>
      <p className="fm-note">The export uses the selected terms and integer USD cents. Blank costs indicate a missing report. This example excludes refunds, disputes, tax, subscriptions and operating expenses.</p>
    </section>
  </div>;
}
