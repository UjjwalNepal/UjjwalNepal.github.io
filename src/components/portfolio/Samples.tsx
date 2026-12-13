import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { enquiries, initialDays, readings, reconcile, replay, report, routeLeads, samples, type Sample } from "@/lib/samples";

function Ingestion() {
  const [batch, setBatch] = useState<ReturnType<typeof replay>>();
  const rows = batch?.rows ?? initialDays;
  const total = rows.reduce((sum, row) => sum + row.orders, 0);
  return <>
    <h2>Weekly orders</h2>
    <p>Wednesday’s import failed. The source can resend all five days. What happens to the four we already have?</p>
    <div className="daily-bars">{readings.map(({ day }) => {
      const row = rows.find(r => r.day === day);
      return <div key={day}><strong>{row?.orders ?? "Missing"}</strong><span style={{ height: row ? row.orders * 4 : 3 }} /><small>{day}</small></div>;
    })}</div>
    <div role="status" className="result">
      <strong>{total} orders across {rows.length} days</strong>
      {batch ? <span>{batch.added} new {batch.added === 1 ? "day" : "days"} added. Skipped {batch.repeated} existing days.</span>
        : <span>The weekly total is incomplete.</span>}
    </div>
    <button className="solid-link" onClick={() => setBatch(replay(rows, readings))}>{batch ? "Replay again" : "Replay all five days"} <RotateCcw size={16} /></button>
  </>;
}

const usd = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

function Payments() {
  const [refund, setRefund] = useState(false);
  const { expected, difference } = reconcile(refund);
  return <>
    <h2>Bank deposit · {usd(report.deposit)}</h2>
    <p>Two sales came to {usd(report.charges)}. The deposit is smaller than expected. A refund sits in a separate report.</p>
    <dl className="sample-ledger">
      <div><dt>Charges</dt><dd>{usd(report.charges)}</dd></div>
      <div><dt>Processing fees</dt><dd>{usd(-report.fees)}</dd></div>
      <div><dt><label><input type="checkbox" checked={refund} onChange={e => setRefund(e.target.checked)} />Include refund</label></dt><dd>{usd(-report.refund)}</dd></div>
      <div><dt>Expected payout</dt><dd>{usd(expected)}</dd></div>
    </dl>
    <div role="status" className="result"><strong>{usd(difference)} difference</strong>
      <span>{difference ? "The report still shows more money than the bank received." : "The payout matches the deposit once the refund is included."}</span>
    </div>
  </>;
}

function Sales() {
  const [step, setStep] = useState(0);
  const contacts = routeLeads(enquiries.slice(0, step + 1));
  const contact = contacts.get(enquiries[0].email);
  return <>
    <h2>One buyer, two enquiries</h2>
    <p>Lee requests a demo, then signs up for a webinar. Alex owns the demo request. Sam usually handles webinars.</p>
    <dl className="sample-ledger">
      <div><dt>Contact</dt><dd>{enquiries[0].email}</dd></div>
      <div><dt>Sources</dt><dd>{[...contact.sources].join(" + ")}</dd></div>
      <div><dt>Owner</dt><dd>{contact.owner}</dd></div>
      <div><dt>Follow-up</dt><dd>{step === 2 ? "Cancelled" : "Tomorrow"}</dd></div>
    </dl>
    <div role="status" className="result"><strong>{contacts.size} contact · {step === 2 ? "No reminders" : "1 reminder"}</strong>
      <span>{["The first enquiry goes to Alex.", "The email matches. Alex keeps the lead and both sources stay on the record.", "Lee replied. The workflow cancels the reminder so Alex can continue the conversation."][step]}</span>
    </div>
    {step < 2 && <button className="solid-link" onClick={() => setStep(step + 1)}>{step ? "Receive Lee’s reply" : "Add webinar signup"} <ArrowRight size={16} /></button>}
  </>;
}

const demos = { ingestion: Ingestion, payments: Payments, sales: Sales };

export default function Samples({ selected }: { selected?: Sample }) {
  const [run, setRun] = useState(0);
  if (!selected) return <div className="portfolio-content">
    <h1>Workflow samples</h1>
    <p className="content-lead">Try a workflow with fictional records. Everything runs in your browser. No messages, payments or live data are involved.</p>
    <div className="sample-index">{samples.map(item => <Link className="work-row" key={item.id} to={"/samples/" + item.id + "/"}>
      <span className="work-description"><strong>{item.title}</strong><span>{item.summary}</span></span><ArrowRight size={22} />
    </Link>)}</div>
  </div>;
  const Demo = demos[selected.id];
  return <article className="portfolio-content samples">
    <p className="eyebrow">Interactive sample · Fictional data · Runs in your browser</p>
    <h1>{selected.title}</h1>
    <div className="demo-area">
      <Demo key={run} />
      <button className="text-action" onClick={() => setRun(run + 1)}>Reset example</button>
    </div>
    <div className="case-links">
      <Link className="text-action" to="/samples/">All samples <ArrowRight size={16} /></Link>
      <Link className="text-action" to="/consulting/">Discuss your workflow <ArrowRight size={16} /></Link>
    </div>
  </article>;
}
