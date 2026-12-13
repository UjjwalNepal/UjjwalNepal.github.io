import { useState } from "react";
import { ArrowRight, ArrowUpRight, Compass, Layers3, Rocket, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "@/data/portfolio";

const chapters = [
  { label: "Discovery", icon: Compass, question: "Who needs this?", title: "Walk through a real task.", description: "I ask the person doing the work to show me a recent case. A returned order, for instance, tells us which screens, people and accounts a change will affect.", artifact: "A short workflow map and a check for each handoff.", example: "Fresh KTM", evidence: "I connected purchase returns to the right vendor in the ERP.", project: "fresh-ktm" },
  { label: "Scope", icon: Layers3, question: "What comes first?", title: "Start with a decision.", description: "A payments team wants to know whether a merchant’s commission covers processing costs. To answer that, I need to follow a charge through the merchant transfer and the fee report before choosing what to put on a dashboard.", artifact: "A calculation the team can trace back to a single payment.", example: "Fluxmap", evidence: "I built the pipeline that matched connected accounts, charges and fee records.", project: "fluxmap" },
  { label: "Delivery", icon: Users, question: "How do we check the work?", title: "Review a difficult case together.", description: "I bring a working version to the review and show what happens when an input is missing or a service is unavailable. We decide what the person using it needs to know.", artifact: "A working demo and clear release criteria.", example: "WhosLive Discovery", evidence: "A failed platform check and a confirmed stream ending lead to different messages.", project: "whoslive" },
  { label: "Operations", icon: Rocket, question: "What happens after launch?", title: "Plan for a missed run.", description: "I check what reached the user, identify any gaps and test the recovery process. For a data product, that means comparing reports against the records we expected to receive.", artifact: "Checks the team can run and a way to recover missing data.", example: "WhosLive Radar", evidence: "I built a check that catches missing shop scores even when product scores exist for the same day.", project: "radar" },
];

export default function LeadershipContent() {
  const [active, setActive] = useState(0);
  const chapter = chapters[active];
  return <div className="portfolio-content leadership-content">
    <p className="eyebrow">Product & leadership</p>
    <h1>How I work</h1>
    <p className="content-lead">I work best when I can help decide what to build and take responsibility for getting it out. Here’s how I approach those decisions.</p>
    <div className="leadership-statement"><span>Starting point</span><p>What should someone be able to do when we’re done?</p></div>
    <p className="playbook-invite">Four parts of the process.</p>
    <div className="playbook-tabs" role="tablist" aria-label="Product leadership playbook">{chapters.map((item, index) => <button key={item.label} id={`chapter-tab-${index}`} role="tab" aria-selected={active === index} aria-controls="chapter-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => {
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % chapters.length;
      else if (event.key === "ArrowLeft") next = (index + chapters.length - 1) % chapters.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = chapters.length - 1;
      else return;
      event.preventDefault(); setActive(next); document.getElementById(`chapter-tab-${next}`)?.focus();
    }}><item.icon size={17} /><span>0{index + 1}<strong>{item.label}</strong></span></button>)}</div>
    <section className="playbook-panel" id="chapter-panel" role="tabpanel" aria-labelledby={`chapter-tab-${active}`} tabIndex={0}>
      <span className="chapter-question">{chapter.question}</span><h3>{chapter.title}</h3><p>{chapter.description}</p>
      <div className="chapter-artifact"><span>The outcome</span><p>{chapter.artifact}</p></div>
      <div className="chapter-evidence"><small>In practice · {chapter.example}</small><p>{chapter.evidence}</p><Link to={`/work/${chapter.project}/`}>Explore the work <ArrowUpRight size={14} /></Link></div>
    </section>
    <div className="builder-invitation"><span className="builder-mark" aria-hidden="true">↗</span><div><h3>Working on something new?</h3><p>I’m interested in early products, team leadership, and technical direction.</p><a href={`mailto:${profile.email}?subject=Let's%20build%20something`}>Let’s talk about it <ArrowRight size={15} /></a></div></div>
  </div>;
}
