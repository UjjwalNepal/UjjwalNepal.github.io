import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { experience, profile, projects, skillGroups, type Project, type Channel } from "@/data/portfolio";
import ProjectMark from "./ProjectMark";
import FluxmapCase from "./FluxmapCase";

export function AboutContent() {
  return <div className="portfolio-content">
    <p className="eyebrow">Background</p>
    <h1>About me.</h1>
    <p className="content-lead">{profile.biography}</p>
    <p className="about-links">I’m co-founder and CTO at <Link className="text-action" to="/work/whoslive/">WhosLive</Link>. I also consult for <a className="text-action" href="https://simpletech.com.np/">Simple Tech Solutions</a> and work on commerce systems at <Link className="text-action" to="/work/lofam/">LOFAM Agri Lab</Link>.</p>
    <div className="about-facts"><span>BASED IN <strong>Nepal</strong></span><span>BUILDING SINCE <strong>2016</strong></span><span>US TEAM OVERLAP <strong>3–4 hours</strong></span></div>
    <div className="section-label"><h3>Experience</h3><Link to="/resume/">View CV <ArrowUpRight size={14} /></Link></div>
    <div className="career-list">{experience.map(item => <article className="career-item" key={item.company}>
      <span className="career-year">{item.year && item.year !== "Now" ? "Start " + item.year : item.year}</span><div><h4>{item.company}</h4><p className="career-role">{item.role}</p><p>{item.description}</p></div>
    </article>)}</div>
  </div>;
}

export function ProjectIndex({ items }: { items: Project[] }) {
  return <div className="project-index">{items.map(project =>
    <Link key={project.id} className="project-index-row" to={"/work/" + project.id + "/"}>
      <ProjectMark id={project.id} />
      <div className="project-index-name"><h3>{project.title}</h3><span>{project.type}</span></div>
      <p>{project.summary}</p><ArrowUpRight size={22} />
    </Link>
  )}</div>;
}

export function WorkContent({ project }: { project?: Project }) {
  const [filter, setFilter] = useState("All");
  if (project) {
    const next = projects[(projects.indexOf(project) + 1) % projects.length];
    return <article className="portfolio-content project-detail">
      <div className="case-heading"><div><p className="eyebrow">{project.type}</p><h1>{project.title}</h1></div><ProjectMark id={project.id} /></div>
      <p className="content-lead">{project.description}</p>
      <div className="case-meta"><strong>{project.role}</strong><span>{project.tools.join(" · ")}</span></div>
      {project.id === "fluxmap" ? <FluxmapCase project={project} /> : <>
        <h2>{project.heading ?? "What I built"}</h2>
        <ul className="contributions">{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        {project.takeaway && <p className="case-takeaway">{project.takeaway}</p>}
      </>}
      <div className="case-links">
        {project.links?.map(([label, url]) => <a key={url} className="text-action" href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={15} /></a>)}
        {project.sample === "ingestion" && <Link className="text-action" to={"/samples/" + project.sample + "/"}>Inspect a partial scoring run <ArrowRight size={15} /></Link>}
        <a className="text-action" href={"mailto:" + profile.email + "?subject=" + encodeURIComponent("A project similar to " + project.title)}>Discuss a similar project <ArrowUpRight size={15} /></a>
      </div>
      <Link className="next-project" to={"/work/" + next.id + "/"}><span>Next project<strong>{next.title}</strong></span><ArrowRight size={22} /></Link>
    </article>;
  }
  return <div className="portfolio-content work-collection">
    <h1>Selected work</h1>
    <div className="project-filters" role="group" aria-label="Filter projects">{["All", ...new Set(projects.map(p => p.category))].map(category =>
      <button key={category} onClick={() => setFilter(category)} aria-pressed={filter === category}>{category}</button>)}</div>
    <ProjectIndex items={projects.filter(p => filter === "All" || p.category === filter)} />
    <Link className="text-action" to="/consulting/">How we can work together <ArrowRight size={17} /></Link>
  </div>;
}

const services = [
  { title: "Fractional CTO & project takeovers", body: "I review the code and the running product with your team, flag risks and agree on the next release. I lead delivery, write code and leave the team with a release plan and handover notes.", to: "/work/farspeak/", example: "CTO work at FarSpeak" },
  { title: "SaaS builds & AI integration", body: "We pick a workflow and build it end to end, from the interface to billing and deployment. For AI features like translation or classification, we test the output together on real examples.", to: "/work/whoslive/", example: "AI-assisted discovery at WhosLive" },
  { title: "End-to-end automation", body: "I trace leads from ads, social media and outreach through to a sale. I set up HubSpot pipelines, assign owners, automate follow-ups and connect the handoff to orders, invoicing and fulfilment.", to: "/samples/sales/", example: "Review a sales handoff" },
  { title: "Data pipelines & payments", body: "I trace what you earn on a payment after fees and which accounts cost more to serve than they bring in. For data products, I build checks for partial imports and ways to repair missing history.", to: "/work/fluxmap/", example: "Payment intelligence at Fluxmap" },
];

export function ConsultingContent() {
  return <div className="portfolio-content consulting">
    <p className="eyebrow">Consulting · Fractional roles · Project contracts</p>
    <h1>Work with me</h1>
    <p className="content-lead">I work directly with founders and product teams. If you’re a nontechnical founder, we’ll agree on what you should be able to do in the product and test it together.</p>
    <div className="services">{services.map(service => <section key={service.to}>
      <h2>{service.title}</h2><div><p>{service.body}</p><Link className="text-action" to={service.to}>{service.example}<ArrowRight size={16} /></Link></div>
    </section>)}</div>
    <p>{profile.availability}</p>
    <Link className="solid-link" to="/contact/">Discuss a project <ArrowRight size={17} /></Link>
  </div>;
}

export function ToolboxContent() {
  const [lens, setLens] = useState("All disciplines");
  const visible = skillGroups.filter((_, index) => lens === "All disciplines" || (lens === "Product & people" ? index < 2 : index >= 2));
  return <div className="portfolio-content">
    <p className="eyebrow">Skills & tools</p><h1>What I work with.</h1>
    <p className="content-lead">I work across product strategy, technical leadership, and engineering. These are the disciplines and tools behind the projects.</p>
    <div className="project-filters" aria-label="Filter capabilities">{["All disciplines", "Product & people", "Engineering"].map(item => <button key={item} aria-pressed={lens === item} onClick={() => setLens(item)}>{item}</button>)}</div>
    <div className="skill-list">{visible.map(group => <article key={group.name}><span>0{skillGroups.indexOf(group) + 1}</span><div><h3>{group.name}</h3><p className="skill-description">{group.description}</p><div className="tool-tags">{group.tools.map(tool => <span key={tool}>{tool}</span>)}</div><Link className="skill-evidence" to={`/work/${group.project}/`}>{group.evidence}<ArrowUpRight size={12} /></Link></div></article>)}</div>
  </div>;
}

export function ContactContent() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true); setCopyFailed(false);
      clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 2500);
    } catch { setCopyFailed(true); }
  }
  return <div className="portfolio-content contact-content">
    <p className="eyebrow">Contact</p><h1>Get in touch.</h1>
    <p className="content-lead">Tell me what you’re building, where you’re stuck and what you’d like to have working next.</p>
    <div className="contact-intents" aria-label="Start a conversation">{["Fractional CTO", "Project takeover", "SaaS build", "Workflow automation", "Data engineering"].map(topic => <a key={topic} href={`mailto:${profile.email}?subject=${encodeURIComponent(topic)}`}>{topic}<ArrowUpRight size={12} /></a>)}</div>
    <div className="email-link"><a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={20} /></a><button onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"}>{copied ? <Check size={17} /> : <Copy size={17} />}</button></div>
    <p className="copy-status" role="status">{copied ? "Email copied. Talk soon!" : copyFailed ? "Select the email address above to copy it, or click to open your email app." : ""}</p>
    <div className="social-directory">
      <a href={profile.github} target="_blank" rel="noreferrer"><Github size={20} /><span>GitHub<small>Code and projects</small></span><ArrowUpRight size={20} /></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /><span>LinkedIn<small>Professional profile</small></span><ArrowUpRight size={20} /></a>
      <a href={`mailto:${profile.email}`}><Mail size={20} /><span>Email<small>Send a message</small></span><ArrowUpRight size={20} /></a>
    </div>
    <p className="contact-signoff">{profile.availability}</p>
  </div>;
}

export function TerminalContent({ onNavigate }: { onNavigate: (channel: Channel) => void }) {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState(["Ujjwal Raj Nepal / personal site", "Type help to look around."]);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [history]);
  function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = command.trim().toLowerCase();
    setCommand("");
    if (!value) return;
    if (value === "clear") { setHistory([]); return; }
    const destinations: Record<string, Channel> = { consulting: "consulting", samples: "samples", about: "about", work: "work", skills: "toolbox", toolbox: "toolbox", contact: "contact", home: "home", play: "arcade", arcade: "arcade", leadership: "leadership", playbook: "leadership", calendar: "almanac", almanac: "almanac" };
    const responses: Record<string, string> = {
      help: "Take a look around:\n  about     Meet the person\n  work      Browse selected projects\n  consulting  Work with me\n  samples   Try a workflow\n  skills    Open the toolbox\n  playbook  Product & leadership\n  play      Take an arcade break\n  calendar  Nepal + US almanac\n  contact   Say hello\n  whoami    A quick introduction\n  date      The time in Nepal\n  clear     Clear this screen\n  home      Back to the homepage",
      whoami: `${profile.name}\n${profile.role}\nBuilding from Nepal since 2016.`,
      date: new Date().toLocaleString("en-GB", { timeZone: "Asia/Kathmandu" }) + " NPT",
    };
    setHistory(items => [...items, `ujjwal@site:~$ ${value}`, responses[value] || (destinations[value] ? `Opening ${value}…` : `Command not found: ${value}. Try help.`)].slice(-60));
    if (destinations[value]) onNavigate(destinations[value]);
  }
  return <div className="terminal-content"><div className="terminal-title">UJJ / PERSONAL TERMINAL <span>CONNECTED</span></div><div ref={log} className="terminal-log" role="log" aria-live="polite">{history.map((line, index) => <pre key={index}>{line}</pre>)}</div><form onSubmit={submit}><label htmlFor="terminal-command">ujjwal@site:~$</label><input id="terminal-command" value={command} onChange={event => setCommand(event.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Terminal command" placeholder="help" /><button type="submit" aria-label="Run command"><ArrowRight size={18} /></button></form><p>Just a small playground. Try <button onClick={() => setCommand("help")}>help</button>.</p></div>;
}
