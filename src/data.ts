// All site content lives here. Edit text in this file; layout lives in App.tsx.

export const profile = {
  name: 'Aditya Singh',
  role: 'Full-Stack AI Engineer',
  tagline:
    'I build production platforms that businesses run on every day, and add AI where it actually helps.',
  current: 'Software Engineer – AI & Platforms at ELETTRO',
  location: 'Mumbai, India',
  email: 'adityasingh3499@gmail.com',
  github: 'https://github.com/Commanderadi',
  linkedin: 'https://www.linkedin.com/in/aditya-singh-89b884189/',
  avatar: 'https://avatars.githubusercontent.com/u/92989828?v=4',
  resume: '/resume.pdf',
};

export const stats = [
  { value: '2', label: 'production platforms used daily' },
  { value: '190', label: 'REST endpoints in FieldPulse' },
  { value: '28', label: 'database entities' },
  { value: '26K+', label: 'sales records analysed' },
];

export interface CaseStudy {
  slug: string;
  name: string;
  status: string;
  summary: string;
  problem: string;
  results: string[];
  built: string[];
  infra: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  link?: { href: string; label: string };
  caseStudy?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'fieldpulse',
    name: 'FieldPulse',
    status: 'In production · used daily · now a SaaS',
    summary:
      'Field sales force automation for a manufacturer’s sales team, later spun out as a SaaS product for Indian distributors.',
    problem:
      'Field visits, odometer readings and quotations were tracked over WhatsApp and Excel, with no reliable way to verify where sales reps actually were.',
    results: [
      'Used daily by a 10–25 person sales team',
      'Visit reporting moved fully off WhatsApp and Excel',
      'Managers see every rep’s visits live, the same day',
      'Check-ins away from the shop are blocked; mock GPS, speed jumps and idling get flagged',
    ],
    built: [
      'Flutter app with GPS-checked visits (50 m geofence), background location tracking and offline sync',
      'On-device OCR (Google ML Kit) reads odometer photos; photos stored in Cloudflare R2',
      'NestJS + PostgreSQL backend: 22 modules, 190 REST endpoints, 28 entities (TypeORM)',
      'Fraud checks for mock GPS, speed jumps and idle time via a Redis/Bull queue and scheduled jobs, plus a live Socket.IO map',
      'Quotations, sale orders, reimbursements, a distributor portal and a React admin dashboard',
    ],
    infra:
      'Self-hosted on Hetzner with Docker, nginx, PostgreSQL, Redis and Cloudflare R2. GitHub Actions builds, tests and deploys the backend and dashboard.',
    metrics: [
      { value: '190', label: 'REST endpoints' },
      { value: '28', label: 'database entities' },
      { value: '8', label: 'scheduled jobs' },
      { value: '10–25', label: 'daily users' },
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Flutter', 'React', 'Redis', 'Socket.IO', 'Docker'],
    link: { href: 'https://fieldpulse.in', label: 'fieldpulse.in' },
    caseStudy: 'https://github.com/Commanderadi/fieldpulse-case-study',
  },
  {
    slug: 'intelligence',
    name: 'ELETTRO Intelligence Portal',
    status: 'In production · used by management',
    summary:
      'A sales intelligence platform that turns a manufacturer’s raw sales exports into decisions.',
    problem:
      'Sales data lived in Excel exports. Management had no single view of customers, regions or product performance.',
    results: [
      'Sales reporting cut from days of manual Excel work to minutes',
      'One view of 26K+ records and ₹29.65 Cr of revenue for management',
      'Silent data bug found and fixed: 1,200+ production rows repaired',
    ],
    built: [
      'Excel/CSV upload and an hourly Tally sync, with geo-enrichment of customer locations',
      'RFM customer segmentation, risk scoring and product analytics',
      'India map (MapLibre), PDF and Excel reports on demand, and a plain-English question box for common sales questions',
      'Pending orders, stock, party outstanding, ledger matching against customer PDFs, and emailing bills',
      'Multi-tenant: every query is scoped to the company in the login token',
      'In progress: an LLM assistant with text-to-SQL and RAG over the sales data',
      'Found and fixed a silent customer-matching bug, backfilling 1,200+ production rows',
    ],
    infra:
      'Next.js front end, FastAPI with raw SQL through SQLAlchemy Core, PostgreSQL, JWT auth. Runs on Hetzner with Docker Compose and Caddy, deployed by GitHub Actions, with nightly backups to Cloudflare R2.',
    metrics: [
      { value: '133', label: 'API endpoints' },
      { value: '~31K', label: 'lines of code' },
      { value: '26K+', label: 'sales records' },
      { value: 'Days → min', label: 'reporting time' },
    ],
    stack: ['Next.js', 'FastAPI', 'Python', 'PostgreSQL', 'SQLAlchemy Core', 'MapLibre', 'Recharts', 'Docker'],
    caseStudy: 'https://github.com/Commanderadi/elettro-intelligence-case-study',
  },
];

export type ProjectCategory = 'AI & ML' | 'Full-stack' | 'Data & BI' | 'Computer vision';

export interface Project {
  name: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  repo: string;
  demo?: string;
}

const GH = 'https://github.com/Commanderadi';

export const projects: Project[] = [
  {
    name: 'Autonomous Research Agent',
    category: 'AI & ML',
    description:
      'Scheduled NLP agent: collects articles, extracts entities and keywords with spaCy, summarises them with a Hugging Face T5 model, and serves results in a Gradio UI.',
    stack: ['Python', 'spaCy', 'Transformers', 'Gradio'],
    repo: `${GH}/autonomous_research_agent`,
  },
  {
    name: 'QuantumTrade Pro',
    category: 'Full-stack',
    description:
      'Market intelligence for Indian and global markets: live index and crypto data, portfolio tracking and risk scoring, with JWT auth.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    repo: `${GH}/quantumtrade-pro`,
  },
  {
    name: 'Crypto Dashboard',
    category: 'Full-stack',
    description:
      'Live crypto market data and interactive charts from CoinGecko (server-side caching), a news-sentiment API, and JWT login with a personal watchlist and portfolio.',
    stack: ['React', 'TypeScript', 'Express', 'Chart.js', 'JWT'],
    repo: `${GH}/crypto-dashboard`,
    demo: 'https://intelicrypto.netlify.app',
  },
  {
    name: 'Sahay',
    category: 'Full-stack',
    description:
      'Connects communities with verified health clinics: role-based access for three user types, clinic search, and a hardened REST API (rate limiting, Helmet, bcrypt).',
    stack: ['React', 'Node.js', 'MongoDB', 'JWT'],
    repo: `${GH}/Sahay-Community-Health`,
    demo: 'https://sahaycommunity.netlify.app',
  },
  {
    name: 'CSV-to-JSON API',
    category: 'Full-stack',
    description:
      'Node.js REST API with a hand-written CSV parser that converts large CSV files to JSON and batch-loads them into MySQL.',
    stack: ['Node.js', 'Express', 'MySQL'],
    repo: `${GH}/csv-to-json-api`,
  },
  {
    name: 'Student Result Management System',
    category: 'Full-stack',
    description:
      'Multi-portal system for managing student results, with CRUD operations, notices and session-based logins.',
    stack: ['PHP', 'MySQL'],
    repo: `${GH}/Student-Result-Management-System`,
  },
  {
    name: 'Financial Analytics',
    category: 'AI & ML',
    description:
      'Stock analytics for AAPL, GOOGL and MSFT: yfinance data, moving-average/EMA/RSI features, exploratory analysis and Random Forest price regression.',
    stack: ['Python', 'pandas', 'scikit-learn', 'yfinance'],
    repo: `${GH}/Financial-Analytics`,
  },
  {
    name: 'College Event Feedback Analysis',
    category: 'Data & BI',
    description:
      'Survey KPI analysis and VADER sentiment scoring of college event feedback.',
    stack: ['Python', 'pandas', 'NLTK', 'seaborn'],
    repo: `${GH}/College-Event-Feedback-Analysis`,
  },
  {
    name: 'E-commerce Sales Dashboard',
    category: 'Data & BI',
    description:
      'Power BI dashboard with sales KPIs, DAX measures, and seasonal and regional trends.',
    stack: ['Power BI', 'DAX'],
    repo: `${GH}/E-commerce-Sales-Dashboard`,
  },
  {
    name: 'Social Media Campaign Dashboard',
    category: 'Data & BI',
    description:
      'Power BI dashboard analysing campaign ROI and ad spend across social channels.',
    stack: ['Power BI', 'DAX'],
    repo: `${GH}/Social-Media-Campaign-Performance-Dashboard`,
  },
  {
    name: 'Vehicle Detection',
    category: 'Computer vision',
    description:
      'Detects vehicles in images and video using Haar cascades and YOLOv3 (COCO).',
    stack: ['Python', 'OpenCV', 'YOLOv3'],
    repo: `${GH}/Vehicle-Detection`,
  },
  {
    name: 'Pedestrian Detection',
    category: 'Computer vision',
    description:
      'Detects pedestrians in images and live webcam feeds using HOG features and a linear SVM.',
    stack: ['Python', 'OpenCV', 'HOG', 'SVM'],
    repo: `${GH}/Pedestrian-detection`,
  },
];

export const projectCategories: ProjectCategory[] = ['AI & ML', 'Full-stack', 'Data & BI', 'Computer vision'];

export interface Role {
  title: string;
  period: string;
  points: string[];
}

export interface Job {
  company: string;
  meta: string;
  roles: Role[];
}

export const experience: Job[] = [
  {
    company: 'ELETTRO',
    meta: 'Full-time · Mumbai',
    roles: [
      {
        title: 'Software Engineer – AI & Platforms',
        period: 'Jun 2026 – Present',
        points: [
          'Sole engineer on FieldPulse and the Intelligence Portal: design, build, deployment and day-to-day support.',
          'Run production on self-hosted infrastructure with automated CI/CD.',
        ],
      },
      {
        title: 'Analytics Engineer (Data & Automation)',
        period: 'Jan 2026 – May 2026',
        points: [
          'Replaced Excel-based sales and operations reporting with PostgreSQL data, Python automation and dashboards.',
        ],
      },
    ],
  },
  {
    company: 'Key Concept',
    meta: 'Family firm · Mumbai',
    roles: [
      {
        title: 'Analyst & Applied AI Engineer',
        period: 'Jul 2025 – Dec 2025',
        points: [
          'Analysed client financial data (tax filings, investments, insurance) for a tax consultancy and automated recurring reporting with Python and Excel.',
        ],
      },
    ],
  },
  {
    company: 'Future Interns',
    meta: 'Internship · Remote',
    roles: [
      {
        title: 'Data Science & Analytics Intern',
        period: 'Sep 2025 – Oct 2025',
        points: ['Power BI dashboards, LLM-assisted reporting and Python web-scraping pipelines.'],
      },
    ],
  },
  {
    company: 'Unified Mentor',
    meta: 'Internship · Gurugram',
    roles: [
      {
        title: 'Data Science Intern',
        period: 'Jul 2024 – Sep 2024',
        points: ['Data analysis, visualisation and early ML work in Python, R and SQL.'],
      },
    ],
  },
];

export const earlier =
  'Earlier: Machine Learning Intern at Suvidha Foundation · App Developer Intern at READYCODER (Flutter) · AICTE–EduSkills virtual internships with AWS Academy (AI/ML) and Palo Alto Networks Academy (cybersecurity) · Technical Coordinator (student volunteer), E-Cell, Galgotias University.';

export const education = 'B.Tech, Computer Science · Galgotias University · 2021–2025';

export const skills: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['TypeScript', 'NestJS', 'Python', 'FastAPI', 'PostgreSQL', 'TypeORM', 'SQLAlchemy', 'Redis', 'REST', 'WebSockets'] },
  { group: 'Frontend & mobile', items: ['React', 'Next.js', 'Flutter'] },
  { group: 'Applied AI', items: ['LLM APIs', 'Hugging Face Transformers', 'spaCy', 'OCR (Google ML Kit)', 'scikit-learn'] },
  { group: 'Infrastructure', items: ['Docker', 'nginx', 'GitHub Actions', 'Linux', 'Hetzner', 'Cloudflare R2'] },
  { group: 'Data', items: ['SQL', 'pandas', 'Power BI'] },
];

export const now = [
  'Adding an LLM assistant (text-to-SQL with an evaluation set) to the Intelligence Portal.',
  'Sharpening data structures & algorithms in Python, and system design.',
  'Turning FieldPulse into a product other distributors can use.',
];
