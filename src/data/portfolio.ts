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
  heading?: string;
  contributions: string[];
  takeaway?: string;
  tools: string[];
  links?: [string, string][];
  sample?: "ingestion" | "payments";
};

export const projects: Project[] = [
  {
    id: "whoslive", title: "WhosLive Discovery", type: "AI & workflow automation",
    category: "Data & AI", role: "Co-founder & CTO",
    summary: "I built WhosLive’s discovery engine across four streaming platforms. It checks what’s still live, translates titles and maps unfamiliar categories into one searchable feed.",
    description: "A viewer can find a stream in search just as it ends. But a stream can also disappear from a platform’s response during an outage. Treating both cases as “offline” would pull live creators out of the feed.",
    heading: "How I separated discovery from verification",
    contributions: [
      "I built the scheduled pipeline for Twitch, YouTube, Kick and Rumble. Repeat visits update the same stream using its platform and ID.",
      "I separated the job that finds streams from the check that confirms whether they’re still live. When a source is unavailable, the app can show that uncertainty instead of telling viewers the broadcast ended.",
      "I integrated Gemini for title translation and category matching. The pipeline reuses known category mappings and asks the model about unfamiliar labels, so a familiar category keeps the same meaning across runs.",
    ],
    tools: ["Node.js", "Gemini", "Google Cloud", "Scheduled jobs", "Search"],
    links: [["WhosLive", "https://whoslive.io/"]],
  },
  {
    id: "fluxmap", title: "Fluxmap", type: "Payment Intelligence System",
    category: "Business systems", role: "Core backend and financial data pipeline",
    summary: "A platform could collect its commission and still lose money on a sale. I built the backend that traced those losses to individual Stripe Connect payments.",
    description: "A platform can lose money on a successful payment. When it onboards a merchant through Stripe Connect and agrees to cover processing costs, its commission is only half the calculation. The cost of accepting the cards that merchant’s customers use can wipe out the commission.",
    heading: "What did the platform keep on each charge?",
    contributions: [
      "I built Fluxmap’s core backend and data pipeline. First I had to identify the connected merchant and how the money moved. Sometimes Stripe recorded an explicit application fee. In other cases, the commission was the difference between the charge and the transfer to the merchant.",
      "A separate fee receipt could look like another payment. I classified it separately so it wouldn’t trigger a second lookup for processing costs.",
      "I streamed Stripe reports in batches and matched fee entries back to the original transactions. That put interchange, card network fees and Stripe’s own fees alongside the commission for each charge.",
    ],
    takeaway: "With that breakdown, a team could trace a loss back to a merchant’s payment mix and check whether the agreed commission still covered the cost of accepting those payments.",
    tools: ["Stripe Connect", "Charge classification", "Fee reconciliation"],
    links: [["Fluxmap", "https://www.fluxmap.io/"], ["Stripe App Marketplace", "https://marketplace.stripe.com/apps/fluxmap"]],
    sample: "payments",
  },
  {
    id: "radar", title: "WhosLive Radar", type: "Commerce data pipelines",
    category: "Data & AI", role: "Data engineering and operations",
    summary: "I run the TikTok Shop and Whatnot data pipelines. I built a way to catch days when Radar had product scores but no category or shop scores.",
    description: "Radar writes product, category and shop scores in sequence. A job that stopped after products left a date that looked complete if you only checked whether it had any records. The category and shop charts still had a hole.",
    heading: "Repairing history while keeping today’s scores current",
    contributions: [
      "I built a check for each date and each level of the report. A missing set of shop scores flags the date even when product and category scores exist.",
      "I gave the latest scores priority. Once they’re ready, the next scheduled pass can rebuild one missing day from historical inputs without replacing the current rankings.",
      "I worked on the queries and views that turn TikTok Shop product and Whatnot seller data into analytics.",
    ],
    takeaway: "The check detects an entire missing set of scores. Confirming that every individual product arrived requires a separate comparison with the source.",
    tools: ["Java", "PostgreSQL", "Scheduled ingestion", "Backfills"],
    links: [["WhosLive Radar", "https://radar.whoslive.io/"]],
    sample: "ingestion",
  },
  {
    id: "fresh-ktm", title: "Fresh KTM", type: "Retail ERP",
    category: "Business systems", role: "Lead technical consultant",
    summary: "I led the retail ERP build from purchasing to checkout. A return had to change both the stock on hand and the balance owed to the right supplier.",
    description: "Two suppliers can deliver the same produce. When a store sends part of a delivery back, a stock adjustment alone leaves the accounts team with an unanswered question. Which supplier should the store pay less?",
    heading: "Following a return through the business",
    contributions: [
      "I designed the ERP and led the team building purchasing, inventory and point of sale. That gave us the purchase and stock records behind a return.",
      "I linked returns to the vendor and worked on the invoices, payments and ledger entries the finance team uses to check the outstanding balance.",
    ],
    tools: ["ERP", "Supply chain", "Point of sale", "Accounting", "CI/CD"],
  },
  {
    id: "farspeak", title: "FarSpeak", type: "Natural language database queries",
    category: "Data & AI", role: "Chief Technology Officer",
    summary: "As CTO I led work on a natural language interface to MySQL and MongoDB. Users could inspect the underlying records and build a report from the answer.",
    description: "A written answer to a database question is hard to check on its own. At FarSpeak we wanted people to ask in plain language, inspect the rows behind the answer and use those results in a report.",
    heading: "From a question to a report",
    contributions: [
      "I led engineering across MySQL and MongoDB. In the desktop app, I implemented the MySQL connection.",
      "I worked on streaming responses into the interface and displaying query results as tables, so the person asking the question could check individual records before sharing a report.",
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
  { company: "Fluxmap", role: "Payment Intelligence System", description: "I built the backend that matched Stripe Connect payments to merchants and showed where fees exceeded the platform’s commission." },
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
