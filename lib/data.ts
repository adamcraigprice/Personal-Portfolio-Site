/**
 * Single source of truth for every piece of copy on the site.
 * Edit here — no JSX changes needed.
 */

export const siteConfig = {
  name: "Adam Price",
  tagline: "Forward Deployed Engineer & Full-Stack Developer",
  bio: "Hey, welcome to my website! I'm a tech-lover who does everything from end-to-end architecture all the way through implementation.",
  email: "acprice@uwaterloo.ca",
  location: "Toronto, ON",
  github: "https://github.com/AdamCraigPrice",
  linkedin: "https://www.linkedin.com/in/AdamCraigPrice",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is live.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adamcraigprice.vercel.app",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];

export const about = {
  heading: "About",
  paragraphs: [
    "I'm a Computer Science student at the University of Waterloo specializing in Artificial Intelligence, with a minor in Entrepreneurship. Most of my work sits where machine learning meets real production systems: pipelines that move millions of records, graphs that model messy real-world catalogs, and agents that do something useful on the other end.",
    "As a forward deployed/software engineer I love interacting with clients/stakeholders as well as implementing/shipping code. My specialty lies in understanding stakeholders, scoping delivery, and then building out the solution myself.",
    "Next up, I'm thrilled to be joining BetterUp in January 2027 as an incoming AI Product Manager co-op, helping shape the AI coaching experience that supports people in the flow of their workday. I can't wait to bring my engineering and client-facing background to the product side!",
  ],
  education: {
    school: "University of Waterloo",
    degree: "Bachelor of Computer Science — AI Specialization, Entrepreneurship Minor",
    dates: "Sep 2023 – April 2028",
    location: "Waterloo, ON",
    logo: "/logos/waterloo.png",
  },
} as const;

export type Resume = {
  label: string;
  description: string;
  file: string;
};

export const resumes: Resume[] = [
  {
    label: "Forward Deployed",
    description: "Client delivery, solutions engineering, and platform work.",
    file: "/resume.pdf",
  },
  {
    label: "Software Engineering",
    description: "Systems depth, pipelines, and backend engineering.",
    file: "/resume-swe.pdf",
  },
];

export type Experience = {
  company: string;
  role: string;
  dates: string;
  location: string;
  /** Logo in /public/logos. Drop a new file there and point this at it. */
  logo: string;
  summary: string;
  bullets: string[];
  /** Optional closing paragraph shown inside the dropdown, after the bullets. */
  details?: string;
  /** Optional pill shown next to the company name, e.g. "Incoming". */
  tag?: string;
};

export const experience: Experience[] = [
  {
    company: "BetterUp",
    role: "AI Product Manager Co-op",
    dates: "Jan 2027 – Apr 2027",
    location: "Remote, Canada",
    logo: "/logos/betterup.png",
    tag: "Incoming",
    summary:
      "Incoming AI Product Manager co-op at BetterUp, the coaching platform that pairs professional coaches with an AI Coach for employees at partner companies. Joining the product team to help shape the AI coaching experience.",
    bullets: [],
    details:
      "BetterUp works with companies to give their employees access to coaching, combining human coaches with AI. Its AI Coach supports people in the flow of their workday, from rehearsing a difficult conversation to staying on track with their goals, and hands off to a human coach when someone needs more. Joining in January 2027 as an AI Product Manager co-op, working on BetterUp's AI coaching products.",
  },
  {
    company: "Conscia AI",
    role: "Forward Deployed Solutions Engineer",
    dates: "May 2026 – Dec 2026",
    location: "Toronto, ON",
    logo: "/logos/conscia.png",
    summary:
      "Sole technical lead delivering Holt Renfrew's product data platform; engineering large-scale ingestion, graph modeling, and vector search over 1M+ SKUs while integrating SAP and Shopify end to end.",
    bullets: [
      "Led end-to-end delivery of Holt Renfrew's product platform (PIM) as the sole technical resource.",
      "Ran discovery workshops across 4 client teams, translating conflicting requirements into a scoped delivery plan.",
      "Authored SoWs, architecture diagrams, and test suites to set scope and expectations with client stakeholders.",
      "Ingested 1M+ SKUs via GraphQL/REST into a directed graph of taxonomies and variants, applying backpressure and checkpointed retries for rate limits, with event-driven transformers propagating updates downstream.",
      "Implemented semantic vector search over 1M+ SKUs, embedding product copy and attributes for merchant lookup.",
      "Integrated SAP and Shopify via webhooks, replacing manual CSV handoffs and cutting 20+ hours per launch cycle.",
      "Cut time-to-publish 90% by automating copywriting, imaging, and AWS Bedrock/SageMaker translation workflows.",
      "Secured a full platform corporate license by pitching the technical solution to Holt Renfrew executives.",
    ],
    details:
      "Conscia AI is a startup that provides a Product Data Layer and Experience Orchestration to big-name retailers like Dr. Martens, Lovesac, Jaguar Land Rover, and Holt Renfrew. Spearheading client delivery, I loved workshopping with clients and translating their requirements into full-scale production solutions for their product catalogues. Exposure to product architecture, stakeholder management, AI solutioning, and back-end implementation made it an invaluable experience.",
  },
  {
    company: "Marsh McLennan",
    role: "Software Developer",
    dates: "Sep 2025 – Jan 2026",
    location: "Toronto, ON",
    logo: "/logos/marsh-mclennan.png",
    summary:
      "Built CI-gated database deployment pipelines across 300 databases and a security-focused prompt-injection scanner screening 1,000+ weekly pull requests.",
    bullets: [
      "Architected and shipped a database deployment pipeline across 300 databases with Git-versioned migrations, CI-gated releases, automated rollback, and HashiCorp Vault secret injection, saving 100+ hours weekly.",
      "Created a prompt injection scanner with Mastra AI and GitGuardian, catching 40+ vectors across 1,000+ weekly PRs.",
      "Built a TypeScript email classifier on the OpenAI API, embedding cases into a MongoDB vector store at 95% accuracy.",
      "Ran root cause analysis on platform issues for teams organization-wide, cutting average resolution time by ~2 weeks.",
      "Won an org-wide security tournament among 1,000+ developers by remediating hundreds of exposed credentials.",
    ],
  },
  {
    company: "Sun Life",
    role: "Site Reliability Engineer",
    dates: "Jan 2025 – Apr 2025",
    location: "Toronto, ON",
    logo: "/logos/sun-life.png",
    summary:
      "Automated ticketing workflows and built an agentic LangGraph assistant while supporting Kubernetes infrastructure for 100+ teams.",
    bullets: [
      "Automated ticket workflows with Jenkins, Python, and Groovy, cutting manual effort on critical tickets by 95%.",
      "Developed an agentic Python assistant with LangGraph for daily tasks, saving each user roughly an hour per week.",
      "Supported Kubernetes clusters and ServiceNow queues for 100+ teams org-wide, holding 99% uptime on applications.",
    ],
  },
  {
    company: "CIBC",
    role: "QA Data Analyst",
    dates: "May 2024 – Aug 2024",
    location: "Toronto, ON",
    logo: "/logos/cibc.png",
    summary:
      "Managed and remediated test data for a tier-one banking application, automating QA reporting for the team.",
    bullets: [
      "Managed test data for a tier-one critical banking application, remediating 2,000+ accounts.",
      "Automated QA reporting with VBA, Power Automate, and Power BI dashboards.",
      "Selected as student co-op leader for the cohort.",
    ],
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      "Python",
      "TypeScript/JavaScript",
      "Java",
      "C++",
      "Go",
      "SQL",
      "Groovy",
      "YAML",
      "HTML/CSS",
    ],
  },
  {
    category: "AI & Agents",
    items: [
      "LLM Orchestration",
      "RAG",
      "MCP",
      "Vector Search",
      "PyTorch",
      "LangGraph",
      "Mastra AI",
      "Bedrock",
      "SageMaker",
    ],
  },
  {
    category: "Full Stack",
    items: [
      "React",
      "Next.js",
      "Angular",
      "Node.js",
      "Express",
      "FastAPI",
      "Prisma",
      "REST",
      "GraphQL",
      "Webhooks",
    ],
  },
  {
    category: "Data & Platforms",
    items: [
      "PostgreSQL",
      "Oracle DB",
      "MongoDB",
      "Conscia DX Engine",
      "SAP",
      "Shopify",
      "Power BI",
    ],
  },
  {
    category: "Infra & Cloud",
    items: ["AWS", "Docker", "Kubernetes", "Jenkins", "Git/GitHub", "Vault"],
  },
];

export type ProjectLink = {
  label: "GitHub" | "DevPost" | "Showcase";
  href: string;
};

/** One screenshot in a project's stage, plus the copy that goes with it. */
export type ProjectScreen = {
  id: string;
  label: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  /** Paths in /public/projects. Leave `dark` out if there is no dark version. */
  light: string;
  dark?: string;
};

/**
 * The visual half of a project's panel.
 * - `browser`: screenshots in a browser window
 * - `phone`: screenshots in a fan of phones
 * - `pose`: the interactive squat sketch (components/projects/pose-stage.tsx)
 */
export type ProjectStage =
  | { kind: "browser" | "phone"; note: string; screens: ProjectScreen[] }
  | { kind: "pose"; note: string };

export type Project = {
  id: string;
  name: string;
  blurb: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  stage: ProjectStage;
  /** Three short facts. Keep them checkable against the project itself. */
  stats: { value: string; label: string }[];
  /** How it works, in order. Drawn as a graph with a packet on the edges. */
  flow: { title: string; detail: string }[];
  /** Marks the project in the selector and its panel. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "copia",
    name: "Copia",
    blurb: "Privacy-first budgeting app with an AI assistant",
    description:
      "A Django budgeting app that pulls bank and investment accounts into one view through Plaid and statement imports, shows what's safe to spend today, and has an AI assistant that only proposes changes users confirm.",
    tags: ["Django", "Python", "PostgreSQL", "Plaid", "htmx", "Vercel"],
    links: [
      { label: "Showcase", href: "https://adamcraigprice.github.io/copia-showcase/" },
    ],
    featured: true,
    stage: {
      kind: "browser",
      note: "Real screens, made-up demo account",
      screens: [
        {
          id: "home",
          label: "Safe to spend",
          caption:
            "The home page opens on one number: what's left to spend today after money for funds and goals is set aside.",
          alt: "Copia's home page with safe to spend today, the month-end projection, net worth, insight cards and spending by category.",
          width: 1600,
          height: 1543,
          light: "/projects/copia/home-light.webp",
          dark: "/projects/copia/home-dark.webp",
        },
        {
          id: "budgets",
          label: "Budgets",
          caption:
            "Daily, weekly and monthly budgets. Whatever's left over rolls into the next period.",
          alt: "Copia's budgets page listing each category's budget, spending, days left and amount per day.",
          width: 1600,
          height: 1000,
          light: "/projects/copia/budgets-light.webp",
          dark: "/projects/copia/budgets-dark.webp",
        },
        {
          id: "terms",
          label: "Co-op terms",
          caption:
            "Income is stored as dated periods, so co-op terms and school terms both fit in the same plan.",
          alt: "Copia's terms page comparing what each co-op and school term earned, spent and left over.",
          width: 1600,
          height: 1000,
          light: "/projects/copia/terms-light.webp",
          dark: "/projects/copia/terms-dark.webp",
        },
        {
          id: "net-worth",
          label: "Net worth",
          caption:
            "Cash, registered accounts and debt over a year, with US dollars converted at the Bank of Canada rate.",
          alt: "Copia's net worth page with a bar chart of cash, registered accounts and debt by month.",
          width: 1600,
          height: 1000,
          light: "/projects/copia/net-worth-light.webp",
          dark: "/projects/copia/net-worth-dark.webp",
        },
        {
          id: "assistant",
          label: "AI assistant",
          caption:
            "Tell it about a new job in plain words and it proposes the change with its effect worked out. Nothing applies until you confirm.",
          alt: "Copia's assistant proposing a new co-op income, with a month-by-month preview and buttons to confirm or reject it.",
          width: 1600,
          height: 2130,
          light: "/projects/copia/assistant-light.webp",
        },
      ],
    },
    stats: [
      { value: "3,900+", label: "automated tests" },
      { value: "9", label: "kinds of identifiers blocked before the AI" },
      { value: "0", label: "ways to move money" },
    ],
    flow: [
      { title: "Bank data", detail: "Plaid, read-only, or CSV and PDF statements" },
      { title: "Django", detail: "Queries scoped to the user, sensitive fields encrypted" },
      { title: "Scanner", detail: "Stops banking identifiers before a prompt is sent" },
      { title: "Assistant", detail: "Suggests a change while Python does the math" },
      { title: "You", detail: "Confirm it, or nothing happens" },
    ],
  },
  {
    id: "repright",
    name: "RepRight",
    blurb: "AI lifting-form coach",
    description:
      "Scores lifting technique from live video using a MediaPipe and OpenCV biomechanics pipeline at 90%+ precision on joint-angle detection, with LLM-generated coaching served over FastAPI from extracted pose JSON rather than raw video.",
    tags: ["React", "FastAPI", "MongoDB", "OpenCV", "MediaPipe"],
    links: [
      { label: "DevPost", href: "https://devpost.com/software/exersize-form-analyzer" },
    ],
    stage: {
      kind: "pose",
      note: "Illustration using the app's own thresholds and cues",
    },
    stats: [
      { value: "2", label: "exercises, squats and push-ups" },
      { value: "5", label: "form checks on every rep" },
      { value: "0", label: "video frames sent to the server" },
    ],
    flow: [
      { title: "Webcam", detail: "Video never leaves the device" },
      { title: "MediaPipe", detail: "Tracks body landmarks in the browser" },
      { title: "Form checks", detail: "Depth, knees, torso, heels and symmetry" },
      { title: "FastAPI", detail: "Gets a small JSON summary of the set" },
      { title: "AI coach", detail: "Writes up what to fix before the next set" },
    ],
  },
  {
    id: "cadence",
    name: "Cadence",
    blurb: "Private period tracker for two",
    description:
      "A calm, mobile-first period tracker built for exactly two accounts. It draws the current cycle as a ring, gives the next period as an honest range instead of a single date, and is the first app in a pnpm monorepo that shares one database and one sign-in.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js"],
    links: [
      { label: "Showcase", href: "https://adamcraigprice.github.io/Cadence/" },
      { label: "GitHub", href: "https://github.com/AdamCraigPrice/Cadence" },
    ],
    stage: {
      kind: "phone",
      note: "Real screens, made-up demo account",
      screens: [
        {
          id: "today",
          label: "Today",
          caption:
            "One slice per day, coloured by phase. Solid days have happened and pale ones are estimates.",
          alt: "Cadence's Today screen: a ring showing cycle day 17, with the next period and fertile window as date ranges below.",
          width: 500,
          height: 992,
          light: "/projects/cadence/today-light.webp",
          dark: "/projects/cadence/today-dark.webp",
        },
        {
          id: "calendar",
          label: "Calendar",
          caption: "The month coloured by phase. Tap any day to log it.",
          alt: "Cadence's calendar for December with each day coloured by cycle phase.",
          width: 500,
          height: 992,
          light: "/projects/cadence/calendar-light.webp",
          dark: "/projects/cadence/calendar-dark.webp",
        },
        {
          id: "log",
          label: "Logging",
          caption: "Flow, symptoms, mood and a note, all in one sheet.",
          alt: "Cadence's sheet for logging a day, with buttons for flow, symptoms and mood.",
          width: 500,
          height: 992,
          light: "/projects/cadence/log-light.webp",
          dark: "/projects/cadence/log-dark.webp",
        },
        {
          id: "insights",
          label: "Insights",
          caption:
            "Averages, how much cycles vary, and the phase each symptom tends to show up in.",
          alt: "Cadence's insights screen with cycle averages, a bar chart of recent cycle lengths and common symptoms.",
          width: 500,
          height: 992,
          light: "/projects/cadence/insights-light.webp",
          dark: "/projects/cadence/insights-dark.webp",
        },
      ],
    },
    stats: [
      { value: "2", label: "accounts, and no sign-up page" },
      { value: "6", label: "past cycles behind each estimate" },
      { value: "0", label: "trackers or third-party scripts" },
    ],
    flow: [
      { title: "Day log", detail: "Flow, symptoms, mood and a note" },
      { title: "Cycles", detail: "Rebuilt from the logs on every save" },
      { title: "Average", detail: "Rolls over the last six cycles" },
      { title: "Phases", detail: "Worked out fresh, never stored" },
      { title: "Range", detail: "Shortest to longest, never one exact date" },
    ],
  },
];
