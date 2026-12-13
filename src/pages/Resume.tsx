import { useEffect } from "react";
import { Download, Printer } from "lucide-react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import { profile, skillGroups } from "@/data/portfolio";
import "@/styles/editorial.css";
import "@/styles/resume.css";

const roles = [
  {
    company: "WhosLive", role: "Co-founder & CTO · Current", project: "whoslive",
    details: [
      "I lead engineering and work with the founding team on product priorities, implementation and releases.",
      "I built the Discovery pipeline across Twitch, YouTube, Kick and Rumble, including live checks, Gemini title translation and automated category matching.",
      "I run Radar’s TikTok Shop and Whatnot data pipelines and built a recovery job for missing daily scores. I also work on Stripe subscriptions and cloud deployments.",
    ],
  },
  {
    company: "Fluxmap", role: "Payment Intelligence System · Backend engineering", project: "fluxmap",
    details: ["I built the core backend that matched Stripe Connect charges, transfers and fees to each merchant, revealing payments where costs exceeded the platform’s commission."],
  },
  {
    company: "FarSpeak", role: "Chief Technology Officer", project: "farspeak",
    details: ["I led engineering for a natural language interface to MySQL and MongoDB. I worked on the desktop MySQL connection, streamed answers, tables and reports."],
  },
  {
    company: "Fresh KTM", role: "Lead technical consultant · Started 2022", project: "fresh-ktm",
    details: ["I led development of a retail ERP linking procurement, inventory, point of sale and accounting. My work included vendor returns, invoices, payments and deployment automation."],
  },
];

export default function Resume() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  return <div className="resume-view">
    <SEOHead title="Ujjwal Raj Nepal · CV" description="Co-founder and CTO at WhosLive, former CTO at FarSpeak. SaaS engineering, AI integration, automation, payments and data platforms." ogUrl={profile.website + "/resume/"} />
    <div className="resume-toolbar">
      <Link to="/">← Home</Link><button onClick={() => window.print()}><Printer size={16} />Print</button>
      <a href={profile.cv} className="solid-link" download>Download CV <Download size={16} /></a>
    </div>
    <main className="resume-paper">
      <header className="resume-header">
        <p className="eyebrow">Product engineering · SaaS · End-to-end automation</p>
        <h1>{profile.name}</h1>
        <p className="resume-role">Co-founder & CTO at WhosLive · Former CTO at FarSpeak</p>
        <div className="resume-links"><span>Nepal</span><a href={"mailto:" + profile.email}>{profile.email}</a><a href={profile.website + "/"}>ujjwalnepal.me</a><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></div>
        <p className="cv-summary">I work with founders to launch SaaS products, take over existing projects and automate sales and operations. I lead teams and write code, from the first demo through deployment and maintenance.</p>
      </header>
      <section><h2>Selected experience</h2>{roles.map(job => <article key={job.company}>
        <div className="resume-job-heading"><h3><a href={profile.website + "/work/" + job.project + "/"}>{job.company}</a></h3><span>{job.role}</span></div>
        {job.details.map(detail => <p key={detail}>{detail}</p>)}
      </article>)}</section>
      <section><h2>Other work</h2>
        <p>I consult for Simple Tech Solutions. My retail work includes purity-based pricing and worker ledgers for Goldengoose, plus stock synchronization, barcodes and checkout for LOFAM Agri Lab.</p>
        <p>Earlier projects include AR video tools at Spelly AI (2021), HowApp at EduBaba GmbH (2019) and GPS fleet management at Otonomis (2017). I began building software in 2016.</p>
      </section>
      <section><h2>Skills & tools</h2>
        {skillGroups.map(group => <div className="resume-skill" key={group.name}><h3>{group.name}</h3><p>{group.tools.join(" · ")}</p></div>)}
      </section>
      <footer className="resume-footer"><a href={profile.website + "/work/"}>ujjwalnepal.me/work</a><a href={profile.website + "/samples/"}>Interactive samples</a><a href={profile.website + "/contact/"}>Contact</a></footer>
    </main>
  </div>;
}
