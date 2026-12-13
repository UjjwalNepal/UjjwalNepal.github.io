import { lazy, Suspense, useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import { AboutContent, ContactContent, ConsultingContent, ProjectIndex, TerminalContent, ToolboxContent, WorkContent } from "@/components/portfolio/PortfolioContent";
import LeadershipContent from "@/components/portfolio/LeadershipContent";
import Samples from "@/components/portfolio/Samples";
import { samples } from "@/lib/samples";
import { channels, profile, projects, type Channel } from "@/data/portfolio";
import { useDeskSeason, type DeskSeason } from "@/hooks/useDeskSeason";
import { formatDay } from "@/lib/calendar";
import NotFound from "./NotFound";
import "@/styles/editorial.css";

const ArcadeContent = lazy(() => import("@/components/portfolio/ArcadeContent"));
const AlmanacContent = lazy(() => import("@/components/portfolio/AlmanacContent"));

function Home({ season }: { season: DeskSeason }) {
  return <>
    <section className="intro-section" aria-labelledby="intro-title">
      <div className="intro-copy">
        <p className="intro-kicker">SaaS engineering & AI automation</p>
        <h1 id="intro-title">Ujjwal Raj Nepal<span>.</span></h1>
        <p className="intro-description">{profile.introduction}</p>
        <p className="intro-history">Co-founder & CTO at <Link to="/work/whoslive/">WhosLive</Link>. Previously CTO at <Link to="/work/farspeak/">FarSpeak</Link>.</p>
        <div className="intro-links">
          <Link className="solid-link" to="/consulting/">Work with me <ArrowRight size={17} /></Link>
          <a href={profile.cv} download>Download CV <Download size={16} /></a>
        </div>
      </div>
      <aside className="intro-portrait">
        <img src="/images/ujjwal-nepal.jpg" width="460" height="460" alt="Ujjwal Raj Nepal outdoors" />
        <div className="portrait-caption"><span><span lang="ne">नमस्ते</span> from Nepal</span>
          <time dateTime={season.now.toISOString()}>{new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit" }).format(season.now)} NPT</time>
        </div>
      </aside>
    </section>
    <section className="selected-section" id="selected-work" aria-labelledby="selected-title">
      <div className="section-heading"><h2 id="selected-title">Selected work</h2><Link to="/work/">All projects <ArrowRight size={17} /></Link></div>
      <ProjectIndex items={projects.slice(0, 4)} />
    </section>
    <section className="home-notes" aria-label="Working together">
      <div><p className="section-label-text">Payment margins · Worked example</p><h2>Did both merchants cover their costs?</h2>
        <p>Two merchants sell the same amount and pay the same commission. The platform makes money on one and loses money on the other. Follow the fees in a fictional settlement.</p>
        <Link to="/samples/payments/">Trace the margin by merchant <ArrowRight size={17} /></Link>
      </div>
      <div><p className="section-label-text">Fractional & contract work</p><h2>Taking over an existing build?</h2>
        <p>I’ll walk through the product with you, check what’s running and agree on the next release. I lead the work and write code alongside your team.</p>
        <Link to="/contact/">Discuss a project <ArrowUpRight size={17} /></Link>
      </div>
    </section>
  </>;
}

const pageDescriptions: Partial<Record<Channel, string>> = {
  home: profile.introduction,
  work: "Explore my work on live discovery, AI workflows, payment intelligence, commerce data and retail systems.",
  about: profile.biography,
  consulting: "Hands-on fractional CTO and contract engineering for founders. Project takeovers, SaaS delivery, AI integrations, HubSpot automation and data pipelines.",
  samples: "Trace payment margins by merchant, check for partial analytics runs and review a CRM handoff using fictional records.",
  contact: "Contact Ujjwal Raj Nepal about a project, contract or fractional engineering role. Based in Nepal with US working hours overlap.",
};

function route(id: Channel) {
  if (id === "home") return "/";
  return ["almanac", "arcade", "terminal", "leadership", "toolbox"].includes(id) ? "/#" + id : "/" + id + "/";
}

export default function Index() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const season = useDeskSeason();
  const main = useRef<HTMLElement>(null);
  const [legacy, legacyItem] = hash.slice(1).split("/");
  const [path, pathItem] = pathname.split("/").slice(1);
  const channel = channels.find(item => item.id === (path || legacy)) ?? (path ? undefined : channels[0]);
  const id = channel?.id;
  const item = path ? pathItem : legacyItem;
  const project = id === "work" && projects.find(p => p.id === (item === "ar-stories" ? "spelly" : item));
  const sample = id === "samples" && samples.find(s => s.id === item);
  const detail = project || sample;
  const currentPage = id + "/" + (item || "");
  const previousPage = useRef<string>();

  useEffect(() => {
    if (previousPage.current !== currentPage) {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (previousPage.current) main.current?.focus({ preventScroll: true });
      if (hash === "#selected-work") document.getElementById("selected-work")?.scrollIntoView();
      previousPage.current = currentPage;
    }
  }, [currentPage, hash]);

  if (!channel || (item && !detail)) return <NotFound />;
  const canonical = profile.website + route(id) + (detail ? detail.id + "/" : "");
  const title = id === "home" ? profile.name + " — Product engineering & automation" :
    (project ? project.title + " · " + project.type : sample ? sample.title : channel.label) + " · " + profile.name;
  const go = (next: Channel) => navigate(route(next));

  return <div className="portfolio-site" data-mood={season.mood}>
    <SEOHead title={title} description={detail ? detail.summary : pageDescriptions[id] || profile.introduction} ogUrl={canonical} />
    <a className="site-skip" href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus(); }}>Skip to content</a>
    <div className="site-shell">
      <header className="site-header">
        <Link to="/" className="site-wordmark" aria-label="Ujjwal Raj Nepal, home">UJJ<span>.</span></Link>
        <nav aria-label="Main navigation">
          {(["work", "consulting", "samples", "about"] as const).map(key =>
            <Link key={key} to={route(key)} aria-current={id === key ? "page" : undefined}>{channels.find(c => c.id === key).label}</Link>)}
          <Link to="/resume/">CV</Link>
        </nav>
        <Link className="header-contact" to="/contact/">Get in touch <ArrowUpRight size={16} /></Link>
      </header>
      {season.preview && <div className="preview-notice" role="status"><span>Previewing {season.theme.label} · {formatDay(season.date)}</span><button onClick={() => season.setPreview(null)}>Back to today ×</button></div>}
      <main ref={main} id="main-content" tabIndex={-1} className={id === "home" ? "site-home" : "site-page page-" + id}>
        {id === "home" ? <Home season={season} /> : <>
          <nav className="page-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span>
            {detail ? <><Link to={route(id)}>{channel.label}</Link><span>/</span><span>{detail.title}</span></> : <span>{channel.label}</span>}
          </nav>
          {id === "about" && <AboutContent />}
          {id === "work" && <WorkContent project={project || undefined} />}
          {id === "consulting" && <ConsultingContent />}
          {id === "samples" && <Samples selected={sample || undefined} />}
          {id === "toolbox" && <ToolboxContent />}
          {id === "contact" && <ContactContent />}
          {id === "leadership" && <LeadershipContent />}
          {id === "terminal" && <><h1 className="terminal-heading">A command line, if you prefer.</h1><TerminalContent onNavigate={go} /></>}
          <Suspense fallback={<p className="page-loading" role="status">Loading…</p>}>
            {id === "arcade" && <ArcadeContent />}
            {id === "almanac" && <AlmanacContent season={season} onPreviewHome={() => go("home")} />}
          </Suspense>
        </>}
      </main>
      <footer className="site-footer">
        <div><Link to="/" className="footer-name">{profile.name}</Link><a href={"mailto:" + profile.email}>{profile.email}</a></div>
        <nav aria-label="More links">
          <Link to="/#toolbox">Skills</Link><Link to="/#leadership">Approach</Link><Link to="/#arcade">Play</Link><Link to="/#almanac">Almanac</Link><Link to="/#terminal">Terminal</Link>
          <a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a>
        </nav>
        <span className="footer-year">© {season.now.getFullYear()}</span>
      </footer>
    </div>
  </div>;
}
