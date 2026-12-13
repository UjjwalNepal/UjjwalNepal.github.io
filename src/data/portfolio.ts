export const profile = {
  name: "Ujjwal Raj Nepal",
  role: "Product engineer & automation consultant",
  email: "nepalujjwal95@gmail.com",
  github: "https://github.com/UjjwalNepal",
  linkedin: "https://www.linkedin.com/in/ujjwal-raj-nepal-6526a2b0/",
  website: "https://ujjwalnepal.me",
  cv: "/Ujjwal-Raj-Nepal-CV.pdf",
  introduction: "I build SaaS products with founders, take over existing projects and automate sales, billing and day-to-day operations.",
  biography: "I’m a hands-on engineer based in Nepal. I’ve been building software since 2016, from GPS tracking for fleet operators to AI-assisted discovery at WhosLive.",
  availability: "I work remotely from Nepal and can overlap 3–4 hours with a US team’s working day.",
};

export type Project = {
  id: string;
  title: string;
  type: string;
  category: "Data & AI" | "Business systems" | "Apps & devices";
  role: string;
  summary: string;
  description: string;
  contributions: string[];
  tools: string[];
  links?: [string, string][];
  sample?: "ingestion" | "payments";
};

export const projects: Project[] = [
  {
    id: "whoslive", title: "WhosLive Discovery", type: "AI & workflow automation",
    category: "Data & AI", role: "Co-founder & CTO",
    summary: "I built the discovery pipeline that checks live streams across four platforms, translates titles and groups streams by category.",
    description: "A stream can end between the time a platform lists it and the time a viewer opens the feed. I built the pipeline that brings Twitch, YouTube, Kick and Rumble into one searchable feed.",
    contributions: [
      "I scheduled collection across streaming platforms and matched each stream by platform and ID so a second pass could update the same record.",
      "I separated discovery from live checks. If a platform is temporarily unavailable, the app can say so without marking the stream as over.",
      "I integrated Gemini for title translation and unfamiliar categories. The pipeline checks existing category mappings first.",
    ],
    tools: ["Node.js", "Gemini", "Google Cloud", "Scheduled jobs", "Search"],
    links: [["WhosLive", "https://whoslive.io/"]],
  },
  {
    id: "fluxmap", title: "Fluxmap", type: "Payment Intelligence System",
    category: "Business systems", role: "Core backend and financial data pipeline",
    summary: "I built the backend that reads Stripe reports, separates charges from fees and matches transactions to accounts.",
    description: "A payment report can contain several entries for a single sale. Finance teams need to trace the amount a customer paid through to the fees and the account that received it.",
    contributions: [
      "I built the pipeline from Stripe report ingestion through transaction classification and account matching.",
      "I streamed large reports in smaller pieces so the service could start work without loading the entire file into memory.",
      "I separated charges and fee entries so the reporting layer could show where the difference came from.",
    ],
    tools: ["Stripe", "File streaming", "Transaction classification", "Reconciliation"],
    links: [["Fluxmap", "https://www.fluxmap.io/"], ["Stripe App Marketplace", "https://marketplace.stripe.com/apps/fluxmap"]],
    sample: "payments",
  },
  {
    id: "radar", title: "WhosLive Radar", type: "Commerce data pipelines",
    category: "Data & AI", role: "Data engineering and operations",
    summary: "I run the pipelines that bring TikTok Shop product data and Whatnot seller data into Radar’s analytics.",
    description: "A missing day in a product’s history can look like a drop in activity. I run the pipelines that bring TikTok Shop product data and Whatnot seller data into Radar’s analytics.",
    contributions: [
      "I built and operate scheduled ingestion and aggregation for product and seller analytics.",
      "I built a recovery job that recalculates missing daily scores after a missed run.",
      "I worked on database queries and the product and seller views that use those records.",
    ],
    tools: ["PostgreSQL", "Data ingestion", "Backfills", "Query tuning"],
    links: [["WhosLive Radar", "https://radar.whoslive.io/"]],
    sample: "ingestion",
  },
  {
    id: "fresh-ktm", title: "Fresh KTM", type: "Retail ERP",
    category: "Business systems", role: "Lead technical consultant",
    summary: "I led the team that connected purchasing, inventory, checkout and accounting in one system for a fresh food retailer.",
    description: "When a shop returns goods to a supplier, the inventory team needs to know what left the shop and the finance team needs to know which supplier account changed.",
    contributions: [
      "I designed the system and led development across procurement, inventory and point of sale.",
      "I connected purchase returns to vendors and worked on payments, invoices and the accounting ledgers behind them.",
      "I set up automated builds and deployments for the engineering team.",
    ],
    tools: ["ERP", "Supply chain", "Point of sale", "Accounting", "CI/CD"],
  },
  {
    id: "farspeak", title: "FarSpeak", type: "Natural language database queries",
    category: "Data & AI", role: "Chief Technology Officer",
    summary: "As CTO, I worked on a way to ask questions about MySQL and MongoDB data in plain language and turn answers into reports.",
    description: "A team member could ask which tasks were highest priority and inspect the records behind the answer. I led engineering and worked directly on the desktop app.",
    contributions: [
      "Our team worked with MySQL and MongoDB. I implemented the desktop app’s MySQL connection.",
      "I worked on streaming answers into the interface and presenting results as tables and reports.",
    ],
    tools: ["MySQL", "MongoDB", "TypeScript", "AI integration"],
    links: [["FarSpeak JavaScript SDK", "https://github.com/farspeak/farspeak-js"]],
  },
  {
    id: "goldengoose", title: "Goldengoose", type: "Jewellery retail",
    category: "Business systems", role: "Product engineering",
    summary: "I built a jewellery management system covering purity-based gold pricing, worker ledgers and payments.",
    description: "A jewellery shop needs to price gold by purity, track balances with workers and account for payments on both sides of a trade.",
    contributions: [
      "I implemented price calculations that take gold purity into account.",
      "I built worker ledgers and payment workflows for purchases and sales.",
    ],
    tools: ["Retail software", "Pricing", "Ledgers", "Payments"],
  },
  {
    id: "lofam", title: "LOFAM Agri Lab", type: "E-commerce operations",
    category: "Business systems", role: "E-commerce engineering",
    summary: "I connected stock updates, barcode assignment, payments and checkout for an agricultural business.",
    description: "I worked directly on the tools behind LOFAM’s online shop. The practical challenge was keeping the stock people could order aligned with inventory.",
    contributions: [
      "I worked on stock synchronization and barcode assignment for products.",
      "I configured payments and built parts of the checkout flow.",
    ],
    tools: ["Inventory", "Barcodes", "E-commerce", "Payments"],
    links: [["LOFAM Agri Lab", "https://lofamagri.com/"]],
  },
  {
    id: "howapp", title: "HowApp", type: "Family activities · EduBaba GmbH",
    category: "Apps & devices", role: "Full-stack developer and project manager",
    summary: "I led developers and designers building a way for parents to find activities and plan time with their children.",
    description: "At EduBaba GmbH in Berlin, we built HowApp around a simple question parents face every day. What can we do together today?",
    contributions: [
      "I led the team from the initial idea to delivery and built the activity discovery flow.",
      "I connected activities such as home experiments to plans, calendars and recurring routines.",
    ],
    tools: ["Product ownership", "Mobile development", "APIs", "Scheduling"],
  },
  {
    id: "spelly", title: "Spelly AI", type: "Augmented reality & video",
    category: "Apps & devices", role: "Lead full-stack developer",
    summary: "I built tools for creating 3D scenes and recording, rendering and exporting video on a phone.",
    description: "Spelly brought AI-assisted storytelling into augmented reality. A creator could place a 3D scene in the room, capture a performance and export the result as a video.",
    contributions: [
      "I worked on scene creation and AI-assisted prompts for stories.",
      "I built the on-device video workflow, including recording, combining clips, rendering and export.",
      "I built backend services on AWS to support the app.",
    ],
    tools: ["ARKit", "RealityKit", "CoreML", "Video rendering", "AWS"],
  },
  {
    id: "otonomis", title: "Otonomis", type: "GPS fleet management",
    category: "Apps & devices", role: "Machine learning and full-stack engineering",
    summary: "I built the tracking server and apps that let fleet operators follow vehicle locations and review reports.",
    description: "Fleet operators needed both a live location and a way to look back at a vehicle’s movements. I worked across the devices, the server and the apps people used in the field.",
    contributions: [
      "I integrated GPS devices with a tracking server that received vehicle positions.",
      "I built mobile apps and connected location data to web and mobile reporting.",
    ],
    tools: ["GPS", "IoT", "Real-time systems", "Mobile development"],
  },
];

export const experience = [
  { company: "WhosLive", role: "Co-founder & CTO", year: "Now", description: "I lead engineering and work with the founding team on product priorities. I built the Discovery automation engine, run Radar’s data pipelines and work on Stripe subscriptions, cloud infrastructure and releases." },
  { company: "Simple Tech Solutions", role: "Consultant", year: "Now", description: "I advise the team on technology and product decisions." },
  { company: "FarSpeak", role: "Chief Technology Officer", description: "I led engineering for a natural language interface to MySQL and MongoDB and built desktop features for queries, tables and reports." },
  { company: "Fresh KTM", role: "Lead technical consultant", year: "2022", description: "I led development of an ERP spanning procurement, stock, point of sale, accounting and billing." },
  { company: "Spelly AI", role: "Lead full-stack developer", year: "2021", description: "I built augmented reality and on-device video tools for AI-assisted storytelling." },
  { company: "EduBaba GmbH · HowApp", role: "Full-stack developer & project manager", year: "2019", description: "I led developers and designers from the first concept to a working family activity planner." },
  { company: "Otonomis", role: "ML engineer & full-stack developer", year: "2017", description: "I connected GPS devices, a tracking server and apps for fleet operators." },
  { company: "Computer Science Research and Development Center", role: "Engineer", year: "2016", description: "I began my career researching and building cross-platform mobile applications." },
];

export const skillGroups = [
  { name: "Product & delivery", description: "I set priorities with founders, lead engineering and take responsibility for releases.", evidence: "HowApp", project: "howapp", tools: ["Project takeovers", "Product ownership", "Technical leadership", "Testing", "Deployment"] },
  { name: "Business automation", description: "I connect the tools that teams use to sell, fulfil orders and get paid.", evidence: "Fresh KTM", project: "fresh-ktm", tools: ["HubSpot CRM", "Sales automation", "ERP", "Stripe", "Reconciliation"] },
  { name: "Full-stack engineering", description: "I build the interface, the APIs and the services that run behind them.", evidence: "LOFAM", project: "lofam", tools: ["TypeScript", "React", "Node.js", "NestJS", "Java", "Python", "Mobile development"] },
  { name: "Data & AI", description: "I build scheduled pipelines, repair missing history and integrate AI into workflows.", evidence: "WhosLive Radar", project: "radar", tools: ["PostgreSQL", "MySQL", "MongoDB", "Gemini", "Data pipelines", "API integration"] },
  { name: "Cloud & DevOps", description: "I automate infrastructure and releases, then monitor how the services behave.", evidence: "WhosLive Discovery", project: "whoslive", tools: ["AWS", "GCP", "Terraform", "Kubernetes", "Pulumi", "CI/CD"] },
];

export const channels = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "consulting", label: "Consulting" },
  { id: "samples", label: "Samples" },
  { id: "toolbox", label: "Skills" },
  { id: "contact", label: "Contact" },
  { id: "terminal", label: "Terminal" },
  { id: "leadership", label: "Approach" },
  { id: "arcade", label: "Play" },
  { id: "almanac", label: "Almanac" },
] as const;

export type Channel = typeof channels[number]["id"];
