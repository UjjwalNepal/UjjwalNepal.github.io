import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { aster, baseline, birch, combined, count, usd, type Cohort } from "@/lib/merchantPricing";
import type { Project } from "@/data/portfolio";
import "@/styles/fluxmap.css";

export function Amount({ cents, decimals = 0 }: { cents: number | null; decimals?: number }) {
  return cents === null ? <span>Pending</span> :
    <strong className={cents < 0 ? "fm-loss" : "fm-gain"}>{cents > 0 ? "+" : ""}{usd(cents, decimals)}</strong>;
}

export function FeeTrace({ row }: { row: Cohort }) {
  return <dl className="fm-trace">
    <div><dt>Customer paid</dt><dd>{usd(row.amount)}</dd></div>
    <div><dt>Merchant received</dt><dd>{usd(row.amount - row.commission)}</dd></div>
    <div className="fm-subtotal"><dt>Platform commission</dt><dd>{usd(row.commission)}</dd></div>
    {row.items.map(line => <div key={line.id}><dt>{line.kind}</dt><dd>{usd(-line.cost)}</dd></div>)}
    {row.costs === null && <div><dt>Card fees</dt><dd>Awaiting report</dd></div>}
    <div className="fm-subtotal"><dt>Payment margin</dt><dd><Amount cents={row.margin} decimals={2} /></dd></div>
  </dl>;
}

function MonthlyComparison() {
  return <figure className="fm-comparison">
    <figcaption>Illustrative month · Fictional merchants and USD amounts</figcaption>
    <table>
      <thead><tr><th scope="col">Platform view</th><th scope="col">Aster</th><th scope="col">Birch</th><th scope="col">Combined</th></tr></thead>
      <tbody>{([
        ["Card sales", (v: typeof birch) => usd(v.amount, 0)],
        ["Payments", (v: typeof birch) => count(v.count)],
        ["Commission", (v: typeof birch) => usd(v.commission, 0)],
        ["Payment costs", (v: typeof birch) => usd(v.costs, 0)],
        ["Margin", (v: typeof birch) => <Amount cents={v.margin} />],
      ] as const).map(([label, render]) =>
        <tr key={label}><th scope="row">{label}</th>{[aster, birch, combined].map((item, i) => <td key={i}>{render(item)}</td>)}</tr>)}</tbody>
    </table>
    <p>The platform kept <strong>{usd(combined.margin, 0)}</strong> after payment costs. Taking Birch on at the same rate as Aster doubled sales volume and reduced payment margin by <strong>{usd(-birch.margin, 0)}</strong>.</p>
  </figure>;
}

export default function FluxmapCase({ project }: { project: Project }) {
  const flows = ["The commission was implicit", "The receipt was the commission", "The transfers came later"];
  return <div className="fm-story">
    <section>
      <h2>Did we quote too little or count the wrong fees?</h2>
      <p>I built Fluxmap’s core backend and financial data pipeline for software platforms using Stripe Connect. These platforms onboard merchants, negotiate a commission and, in some arrangements, pay the merchant’s card processing costs.</p>
      <p>One of the first things I needed to know was how much the platform kept. Some Stripe payments had an empty application fee field. Reading that as zero erased the commission from the report, even though the platform had already withheld it from the merchant’s transfer.</p>
      <div className="fm-charge">
        <div>
          <div className="fm-label">Illustrative charge · USD</div>
          <h3>A $2.85 loss that was really 35¢</h3>
          <p>A customer pays $100. The merchant receives $97.50. If the report picks up the fees but misses that transfer, it shows $2.85 in costs against zero income.</p>
          <p>After matching the transfer, a <strong>35¢ loss</strong> remains. Interchange and card network fees alone cost $2.55. The processor charged another 30¢.</p>
        </div>
        <FeeTrace row={baseline.find(row => row.id === "B1")} />
      </div>
      <p>Changing the report explains $2.50. Repeating the same sale under the same terms would still cost the platform 35¢ each time.</p>
    </section>
    <section>
      <h2>How I traced the platform’s share</h2>
      <p>I separated the different Stripe payment flows before calculating margin. Each one changed what the event could tell us and whose costs belonged in the calculation.</p>
      <div className="fm-flows">{project.contributions.map((text, i) =>
        <div key={flows[i]}><h3>{flows[i]}</h3><p>{text}</p></div>)}</div>
    </section>
    <section>
      <h2>The payment succeeded before the costs were known</h2>
      <p>Stripe could confirm a payment long before we had its itemized card fees. A large Stripe report could take hours to generate. If the pipeline treated a missing report as zero cost, the newest payments would look like the most profitable ones.</p>
      <p>I built a queue that tracked each report request, checked for completion and retried failed requests. Once a file was ready, I streamed it in batches. A single charge could have several rows for interchange, card network fees and processing. I kept the individual entries so the total could be explained.</p>
      <p>The report could also contain a charge missing from the original import. Where the report supplied the merchant and a valid sale amount, we could rebuild that transaction. When we ran a batch again, the import replaced the matched fee lines and recalculated the total. Appending them again would have manufactured a loss.</p>
    </section>
    <section>
      <h2>A correct total could still name the wrong merchant</h2>
      <p>In some flows, we could see money reach the platform before we knew which seller earned it. The platform’s books could balance while the seller’s revenue appeared under the wrong account. Even with a correct account ID, a card statement could carry the platform’s name.</p>
      <p>Looking up every seller as payments arrived would make ingestion depend on Stripe’s API limits. I moved that work into a scheduled job that streamed balance reports we already had in S3. Within the same platform, I matched each balance transaction by ID. When that reference was missing, I used the charge ID.</p>
      <p>I protected verified merchant names from later placeholder updates and kept subscription customers separate from connected sellers. The same business might pay for software and take payments through it. Its subscription could cover up a loss on its card sales if we mixed the two.</p>
    </section>
    <section>
      <h2>Could we offer the next merchant the same rate?</h2>
      <p>Once those records agreed, the payments team could trace a loss to a specific merchant, then compare the size and card type of the transactions that caused it.</p>
      <p>Here’s what that changes for a sales team comparing two fictional merchants. Both generate $100,000 in monthly sales. Both would pay the platform 2.50% per sale.</p>
      <MonthlyComparison />
      <h3>Where the $900 difference came from</h3>
      <p>Aster took 20% of its sales on credit cards. Birch took 60%. In this example, that shift added <strong>$540</strong> in interchange and network fees. Birch also took many more small payments. The extra 1,200 charges at 30¢ each added <strong>$360</strong>, even though sales volume was identical.</p>
      <p>Birch’s $170 loss is the net result. Its credit card payments lost $210, small debit payments lost $60 and larger debit payments earned $100. A single percentage across the account hides which transactions lose money.</p>
      <p className="fm-conclusion">Before quoting a new merchant, I’d ask for the distribution of order sizes and card types alongside expected sales. I’d then test the proposed terms against that mix. A higher percentage and a fixed fee per payment can cover the same total cost while putting the increase on very different orders.</p>
      <Link className="text-action" to="/samples/payments/">Compare both contracts across 2,200 payments <ArrowRight size={16} /></Link>
    </section>
  </div>;
}
