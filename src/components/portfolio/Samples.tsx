import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { demoRequest, initialDays, levels, missing, nextAction, nextPass, optOut, reply, routeLeads, runPass, samples, webinar, type Sample } from "@/lib/samples";
import PaymentAnalysis from "./PaymentAnalysis";

function Ingestion() {
  const [days, update] = useState(initialDays);
  const next = nextPass(days);
  const history = days.filter(day => day.day !== "Today" && missing(day).length);
  return <>
    <p className="content-lead">A daily job writes product scores first, then category and shop scores. Every past date has product data. Can an analyst compare shops across all four days?</p>
    <div className="demo-area">
      <h2>Daily score coverage</h2>
      <p>Each cell shows whether that set of scores has any records. A missing set means the score is unknown, even if the shop made sales.</p>
      <table className="margin-table coverage">
        <thead><tr><th scope="col">Day</th>{levels.map(level => <th key={level} scope="col">{level}</th>)}</tr></thead>
        <tbody>{days.map(row => <tr key={row.day}><th scope="row">{row.day}</th>{levels.map(level =>
          <td key={level} className={row.present.includes(level) ? "gain" : "loss"}>{row.present.includes(level) ? "Present" : row.day === "Today" ? "Due" : "Missing"}</td>)}</tr>)}</tbody>
      </table>
      <div role="status" className="result">
        <strong>{history.length ? "Shop history incomplete" : "All three sets are present"}</strong>
        <span>{!next ? "The date gaps are filled. A separate check against the source would be needed to confirm every shop is represented."
          : next.day === "Today" ? "Tuesday and Thursday are missing shop scores. Today’s rankings come first so rebuilding history won’t hold them up."
          : next.day + " is missing " + missing(next).join(" and ").toLowerCase() + " scores. The next pass rebuilds one historical date, leaving the current rankings alone."}</span>
      </div>
      {next && <button className="solid-link" onClick={() => update(runPass)}>{next.day === "Today" ? "Score today" : "Rebuild " + next.day} <ArrowRight size={16} /></button>}
    </div>
    <p className="method-note">This example assumes the underlying data is available for each date. <Link to="/work/radar/">Read how I handled missing scores at WhosLive Radar.</Link></p>
  </>;
}

function Sales() {
  const [response, setResponse] = useState<"none" | "reply" | "stop">("reply");
  const [firstDemo, setFirstDemo] = useState(true);
  const incoming = response === "none" ? [] : [response === "reply" ? reply : optOut];
  const events = firstDemo ? [demoRequest, ...incoming, webinar] : [webinar, ...incoming, demoRequest];
  const contact = routeLeads(events).get(demoRequest.email);
  const labels = { none: "No response", reply: "Replied", stop: "Opted out" };
  return <>
    <p className="content-lead">Alex handles demo requests. Sam handles webinars. Lee uses the same email for both, and the second form arrives after a follow-up is already queued.</p>
    <div className="demo-area">
      <h2>First enquiry</h2>
      <div className="report-switch" role="group" aria-label="First enquiry">
        <button aria-pressed={firstDemo} onClick={() => setFirstDemo(true)}>Demo request</button>
        <button aria-pressed={!firstDemo} onClick={() => setFirstDemo(false)}>Webinar</button>
      </div>
      <h2>Before the second form</h2>
      <div className="report-switch" role="group" aria-label="Buyer response">
        {(["reply", "stop", "none"] as const).map(key => <button key={key} aria-pressed={response === key} onClick={() => setResponse(key)}>{labels[key]}</button>)}
      </div>
      <dl className="sample-ledger">
        <div><dt>Contact</dt><dd>{demoRequest.email}</dd></div>
        <div><dt>Source history</dt><dd>{[...contact.sources].join(" → ")}</dd></div>
        <div><dt>Owner</dt><dd>{contact.owner}</dd></div>
      </dl>
      <div role="status" className="result"><strong>{nextAction(contact)}</strong>
        <span>{contact.optedOut ? "Lee opted out. The second form adds a source without restarting outreach."
          : contact.replied ? contact.owner + " gets the reply. The queue drops the reminder, and the second form can’t start a new sequence."
          : contact.owner + " keeps the contact. The second form adds another source without giving the other rep a second reminder."}</span>
      </div>
    </div>
    <p className="method-note">This example uses first-touch ownership and a single email address as the match key. A team with shared inboxes would need an additional identity check.</p>
  </>;
}

const demos = { ingestion: Ingestion, payments: PaymentAnalysis, sales: Sales };

export default function Samples({ selected }: { selected?: Sample }) {
  const [run, setRun] = useState(0);
  if (!selected) return <div className="portfolio-content">
    <h1>Workflow samples</h1>
    <p className="content-lead">Explore three decisions using fictional records. Everything runs in your browser. No messages or payments are sent.</p>
    <div className="sample-index">{samples.map(item => <Link className="work-row" key={item.id} to={"/samples/" + item.id + "/"}>
      <span className="work-description"><strong>{item.title}</strong><span>{item.summary}</span></span><ArrowRight size={22} />
    </Link>)}</div>
  </div>;
  const Demo = demos[selected.id];
  return <article className="portfolio-content samples">
    <p className="eyebrow">Interactive sample · Fictional data</p>
    <h1>{selected.title}</h1>
    <Demo key={run} />
    <div className="case-links">
      <button className="text-action" onClick={() => setRun(run + 1)}>Reset example</button>
      <Link className="text-action" to="/samples/">All samples <ArrowRight size={16} /></Link>
      <Link className="text-action" to="/consulting/">Discuss your workflow <ArrowRight size={16} /></Link>
    </div>
  </article>;
}
