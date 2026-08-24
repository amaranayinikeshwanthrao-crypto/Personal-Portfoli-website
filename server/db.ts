import fs from 'fs';
import path from 'path';
import { Project, Skill, Experience, Education, Testimonial, ContactMessage, Profile, SiteStats } from '../src/types.js';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'portfolio-db.json');

export interface PortfolioDatabase {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  testimonials: Testimonial[];
  messages: ContactMessage[];
  stats: SiteStats;
}

const DEFAULT_PROFILE: Profile = {
  name: 'Nikeshwanth Rao',
  headline: 'Full-Stack Software Engineer & Systems Architect',
  subheadline: 'Crafting robust, scalable web applications with Node.js, React, TypeScript, and modern Cloud Databases.',
  bio: [
    'I am a passionate Full-Stack Engineer with deep expertise in designing and scaling end-to-end web applications, microservices, and modern database architectures.',
    'With a strong foundation in both frontend craft (React, Tailwind CSS, Motion) and backend engineering (Node.js, Express, PostgreSQL, MongoDB, Docker, REST/GraphQL APIs), I bridge the gap between user-centric aesthetics and high-performance server systems.',
    'Constantly exploring distributed systems, cloud-native deployments, and AI-assisted workflows to build products that solve real-world problems.'
  ],
  location: 'San Francisco, CA (Open to Remote)',
  email: 'amaranayinikeshwanthrao@gmail.com',
  phone: '+1 (555) 349-2810',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  website: 'https://portfolio-live.dev',
  availableForHire: true,
  availabilityNote: 'Available for Full-time Roles, Tech Lead Opportunities & High-Impact Consulting',
  yearsOfExperience: 4,
  projectsCompleted: 28,
  satisfiedClients: 18,
  codeCommits: 3420,
  resumeUrl: '#resume',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
};

const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'CloudScale Microservices Engine',
    tagline: 'High-throughput distributed API gateway with real-time telemetry',
    description: 'A production-grade distributed microservices platform featuring event-driven architecture, resilient Redis caching, and live metrics observability.',
    detailedDescription: 'Engineered a scalable microservices orchestrator capable of handling 25,000+ req/sec with sub-15ms p99 latency. Implemented token-bucket rate limiting, circuit breaker resilience patterns, distributed tracing with OpenTelemetry, and automated database sharding.',
    category: 'fullstack',
    tags: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Redis', 'Docker', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://cloudscale-demo.dev',
    githubUrl: 'https://github.com/nikeshwanth/cloudscale-engine',
    featured: true,
    likes: 142,
    views: 1890,
    keyHighlights: [
      'Engineered an Express.js & Node clustering API gateway processing 25k+ req/sec',
      'Optimized PostgreSQL query execution using compound indexes and connection pooling',
      'Integrated Redis pub/sub for real-time cache invalidation and distributed session locks',
      'Built a reactive React dashboard for live service health monitoring and traffic graphs'
    ],
    architecture: {
      frontend: 'React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts visualizer',
      backend: 'Node.js, Express.js REST API with cluster workers and rate limiters',
      database: 'PostgreSQL 16 with TimescaleDB extension and Redis 7 cache layer',
      deployment: 'Docker containers orchestrated with GitHub Actions CI/CD to Cloud Run'
    },
    metrics: '99.99% Uptime, 12ms average latency, 40% reduction in database load',
    createdAt: '2025-01-15'
  },
  {
    id: 'proj-2',
    title: 'OmniFlow AI Workflow Canvas',
    tagline: 'Interactive node-based AI orchestration and pipeline builder',
    description: 'A visual drag-and-drop workspace for building multi-step LLM workflows, automated data extraction, and semantic search agents.',
    detailedDescription: 'Built an interactive visual pipeline builder where developers and analysts can connect AI reasoning steps, vector embeddings, external API webhooks, and database mutations. Features instant step testing, streaming token output, and versioned prompts.',
    category: 'ai',
    tags: ['React', 'TypeScript', 'Node.js', 'Gemini AI', 'Vector DB', 'Tailwind CSS', 'WebSockets'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://omniflow-ai.dev',
    githubUrl: 'https://github.com/nikeshwanth/omniflow-ai-platform',
    featured: true,
    likes: 215,
    views: 3120,
    keyHighlights: [
      'Implemented streaming token responses via Server-Sent Events (SSE)',
      'Vector similarity search integration with hybrid keyword and semantic ranking',
      'Real-time collaborative canvas state synchronized over WebSocket connections',
      'Interactive prompt playground with cost estimation and token usage counters'
    ],
    architecture: {
      frontend: 'React with Motion animations, custom SVG canvas nodes, Tailwind CSS',
      backend: 'Express.js backend with Gemini 2.5 Flash / Pro integration and prompt sandboxing',
      database: 'MongoDB with Vector Search indexes & local persistent JSON fallback',
      deployment: 'Cloud Run containerized backend with CDN edge caching'
    },
    metrics: 'Over 12,000 workflows executed, 3.2x faster prompt iteration speed',
    createdAt: '2025-02-20'
  },
  {
    id: 'proj-3',
    title: 'DevPulse Developer Productivity Hub',
    tagline: 'Git intelligence, CI/CD health metrics, and automated PR review summaries',
    description: 'An all-in-one developer portal tracking pull request cycle time, code review bottlenecks, and repository commit velocity with automated insights.',
    detailedDescription: 'DevPulse aggregates webhook events from GitHub and GitLab into actionable engineering dashboards. Features automated pull request summary generation, test coverage tracking, and customizable team velocity scorecards.',
    category: 'fullstack',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'GraphQL', 'Tailwind CSS', 'Docker'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://devpulse-hub.dev',
    githubUrl: 'https://github.com/nikeshwanth/devpulse-analytics',
    featured: true,
    likes: 98,
    views: 1450,
    keyHighlights: [
      'Webhook ingestion engine supporting 50+ GitHub/GitLab repository events/sec',
      'Automated schema migrations with rollback protection and audit logs',
      'Custom metrics dashboard with dynamic date ranges and exportable PDF reports',
      'Granular Role-Based Access Control (RBAC) for engineering teams and managers'
    ],
    architecture: {
      frontend: 'React 19, Lucide React, Tailwind CSS utility design system',
      backend: 'Express.js with GraphQL and REST endpoints, webhook verification',
      database: 'PostgreSQL with JSONB document columns for raw webhook payloads',
      deployment: 'Kubernetes cluster with automated blue-green deployments'
    },
    metrics: '35% faster PR merge times, trusted by 14 engineering squads',
    createdAt: '2024-11-10'
  },
  {
    id: 'proj-4',
    title: 'SecureVault Zero-Knowledge Cloud Storage',
    tagline: 'End-to-end client-side encrypted document and credential manager',
    description: 'A security-focused file storage and document sharing solution with client-side WebCrypto encryption and zero-knowledge architecture.',
    detailedDescription: 'Designed for privacy-conscious teams needing secure file distribution. Files are chunked and encrypted in the browser using AES-GCM-256 before upload, ensuring the server never stores or views unencrypted data or master keys.',
    category: 'cloud',
    tags: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'WebCrypto', 'AWS S3'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://securevault-app.dev',
    githubUrl: 'https://github.com/nikeshwanth/securevault-storage',
    featured: false,
    likes: 87,
    views: 920,
    keyHighlights: [
      'Browser-native WebCrypto API implementation for zero-knowledge key derivation',
      'Multipart chunked upload with sha256 checksum integrity verification',
      'Expiring, password-protected time-limited download links with view quotas',
      'Audit log tracking access attempts, IP geolocations, and tamper detection'
    ],
    architecture: {
      frontend: 'React with WebCrypto API and drag-and-drop file uploader',
      backend: 'Express.js with signed S3 URLs and presigned upload tokens',
      database: 'PostgreSQL with row-level encryption metadata',
      deployment: 'AWS ECS with CloudFront CDN and S3 bucket policies'
    },
    metrics: 'Zero security breaches, 100% client-side privacy compliance',
    createdAt: '2024-09-05'
  },
  {
    id: 'proj-5',
    title: 'FinEdge Market Portfolio & Algorithmic Tracker',
    tagline: 'Real-time asset valuation, dividend forecasting, and portfolio backtesting',
    description: 'Financial portfolio tracker integrating market data feeds, interactive candlestick charts, automated tax-loss harvesting calculations, and risk metrics.',
    detailedDescription: 'Built for active investors and fund managers to consolidate holdings across crypto, equities, and bonds. Includes interactive Sharpe ratio calculators, historical backtesting, and customizable push notifications for price targets.',
    category: 'fullstack',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://finedge-tracker.dev',
    githubUrl: 'https://github.com/nikeshwanth/finedge-portfolio',
    featured: false,
    likes: 110,
    views: 1280,
    keyHighlights: [
      'WebSocket price streaming pipeline with automatic reconnection fallbacks',
      'Comprehensive financial formulas: Sharpe Ratio, Beta, Max Drawdown, CAGR',
      'Interactive candlestick and asset allocation charts with responsive tooltips',
      'CSV / OFX statement import parser with automated transaction categorization'
    ],
    architecture: {
      frontend: 'React 19, Motion animations, Tailwind CSS, SVG financial charts',
      backend: 'Node.js Express API server with background ticker sync worker',
      database: 'PostgreSQL with relational asset models and ledger transactions',
      deployment: 'Vercel frontend + Heroku / Cloud Run backend'
    },
    metrics: '$4.2M+ simulated assets tracked across 1,200 active users',
    createdAt: '2024-08-18'
  },
  {
    id: 'proj-6',
    title: 'HyperMart Headless E-Commerce & Checkout Engine',
    tagline: 'Sub-second page loads, inventory sync, and Stripe webhook payment system',
    description: 'A modern headless commerce storefront featuring instant full-text search, persistent cart state, multi-currency pricing, and secure checkout.',
    detailedDescription: 'A lightning-fast e-commerce engine built for high-conversion retail brands. Features atomic inventory reservation to prevent double-selling during flash sales, dynamic discount code validation, and automated shipping label generation.',
    category: 'web',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Redis'],
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
    demoUrl: 'https://hypermart-store.dev',
    githubUrl: 'https://github.com/nikeshwanth/hypermart-ecommerce',
    featured: false,
    likes: 76,
    views: 890,
    keyHighlights: [
      'Optimistic cart updates with seamless offline recovery and sync',
      'Stripe Elements payment flow with 3D-Secure and Apple Pay / Google Pay support',
      'Inventory locking via Redis transactions to prevent flash-sale race conditions',
      'Full-text product search with typo tolerance and category facet filters'
    ],
    architecture: {
      frontend: 'React 19 with Tailwind CSS and responsive checkout flow',
      backend: 'Express.js with Stripe Webhook handling and idempotency keys',
      database: 'PostgreSQL for orders, customers, and catalog management',
      deployment: 'Netlify Edge frontend + Render backend API with Redis cache'
    },
    metrics: '99.8% checkout completion rate, 450ms average page load',
    createdAt: '2024-06-30'
  }
];

const DEFAULT_SKILLS: Skill[] = [
  // Frontend
  { id: 'sk-1', name: 'React 19 & Next.js', category: 'Frontend', proficiency: 96, iconName: 'Code2', experienceYears: 4, description: 'Component architecture, Hooks, Server Components, State Management, Custom Hooks', featured: true },
  { id: 'sk-2', name: 'TypeScript', category: 'Frontend', proficiency: 94, iconName: 'FileCode2', experienceYears: 4, description: 'Strict typing, Generics, Utility types, AST validation, Full-stack type safety', featured: true },
  { id: 'sk-3', name: 'Tailwind CSS & Modern CSS', category: 'Frontend', proficiency: 95, iconName: 'Palette', experienceYears: 4, description: 'Responsive layouts, Dark/Light theming, Design systems, CSS Grid/Flexbox', featured: true },
  { id: 'sk-4', name: 'HTML5 & Modern Web APIs', category: 'Frontend', proficiency: 98, iconName: 'Globe', experienceYears: 4, description: 'Semantic markup, WebSockets, WebCrypto, Canvas, LocalStorage, SSE', featured: false },
  { id: 'sk-5', name: 'Motion & UI Transitions', category: 'Frontend', proficiency: 90, iconName: 'Sparkles', experienceYears: 3, description: 'Interactive micro-interactions, layout transitions, physics-based springs', featured: false },

  // Backend
  { id: 'sk-6', name: 'Node.js & Express.js', category: 'Backend', proficiency: 95, iconName: 'Server', experienceYears: 4, description: 'RESTful APIs, Middleware design, Event Loop optimization, Clustering, Auth (JWT)', featured: true },
  { id: 'sk-7', name: 'REST & GraphQL APIs', category: 'Backend', proficiency: 92, iconName: 'Network', experienceYears: 4, description: 'API versioning, Rate limiting, OpenAPI specs, Schema design, Webhooks', featured: true },
  { id: 'sk-8', name: 'Python & FastAPI', category: 'Backend', proficiency: 84, iconName: 'Terminal', experienceYears: 2, description: 'Async endpoints, Pydantic validation, AI pipeline bridging, Data processing', featured: false },
  { id: 'sk-9', name: 'Microservices & Distributed Systems', category: 'Backend', proficiency: 88, iconName: 'Cpu', experienceYears: 3, description: 'Event-driven architectures, Message queues, Circuit breakers, Load balancing', featured: false },

  // Databases
  { id: 'sk-10', name: 'PostgreSQL & SQL', category: 'Databases', proficiency: 92, iconName: 'Database', experienceYears: 4, description: 'Complex queries, Indexing strategies, Query optimization, ACID transactions, Migrations', featured: true },
  { id: 'sk-11', name: 'MongoDB & NoSQL', category: 'Databases', proficiency: 90, iconName: 'Boxes', experienceYears: 3, description: 'Document schema design, Aggregation pipelines, Sharding, Vector search', featured: true },
  { id: 'sk-12', name: 'MySQL & Relational DBs', category: 'Databases', proficiency: 88, iconName: 'Layers', experienceYears: 4, description: 'Foreign keys, Normalization, Stored procedures, Backup & replication', featured: false },
  { id: 'sk-13', name: 'Redis Caching & In-Memory', category: 'Databases', proficiency: 86, iconName: 'Zap', experienceYears: 3, description: 'Key-value caching, Pub/Sub channels, Rate limit counters, Session stores', featured: false },

  // Cloud & DevOps
  { id: 'sk-14', name: 'Docker & Containerization', category: 'Cloud & DevOps', proficiency: 90, iconName: 'Box', experienceYears: 3, description: 'Multi-stage builds, Docker Compose, Container security, Minimal image optimization', featured: true },
  { id: 'sk-15', name: 'Cloud Deployment (Cloud Run / Vercel / Heroku / Netlify)', category: 'Cloud & DevOps', proficiency: 92, iconName: 'Cloud', experienceYears: 4, description: 'Serverless deployment, Container hosting, DNS/SSL management, Edge routing', featured: true },
  { id: 'sk-16', name: 'CI/CD Pipelines (GitHub Actions)', category: 'Cloud & DevOps', proficiency: 88, iconName: 'GitBranch', experienceYears: 3, description: 'Automated testing, Linting, Multi-environment releases, Semantic release tagging', featured: false },
  { id: 'sk-17', name: 'AWS & Cloud Infrastructure', category: 'Cloud & DevOps', proficiency: 82, iconName: 'ShieldCheck', experienceYears: 3, description: 'S3 storage, EC2, IAM policies, CloudWatch logs, CloudFront CDN', featured: false },

  // AI & Tools
  { id: 'sk-18', name: 'Gemini AI & LLM Integration', category: 'AI & Tools', proficiency: 90, iconName: 'Bot', experienceYears: 2, description: 'Prompt engineering, Function calling, Streaming responses, Multimodal workflows', featured: true },
  { id: 'sk-19', name: 'Git & Version Control', category: 'AI & Tools', proficiency: 96, iconName: 'GitCommit', experienceYears: 4, description: 'Git flow, Interactive rebasing, Cherry-picking, Conflict resolution, Submodules', featured: true },
  { id: 'sk-20', name: 'Testing (Jest, Vitest, Playwright)', category: 'AI & Tools', proficiency: 86, iconName: 'CheckCircle2', experienceYears: 3, description: 'Unit testing, Integration suites, E2E browser automation, Mocking', featured: false }
];

const DEFAULT_EXPERIENCE: Experience[] = [
  {
    id: 'exp-1',
    role: 'Senior Full-Stack Engineer',
    company: 'NexusTech Systems',
    companyUrl: 'https://nexustech.example',
    location: 'San Francisco, CA',
    period: '2023 - Present',
    type: 'Full-time',
    description: [
      'Lead a cross-functional team of 6 engineers architecting scalable React & Node.js web applications serving 200,000+ monthly active users.',
      'Refactored legacy monolith into modular microservices with PostgreSQL and Redis caching, cutting page load times by 48%.',
      'Established end-to-end CI/CD pipelines with GitHub Actions and Docker, reducing release cycle deployment time from 4 hours to 8 minutes.',
      'Spearheaded integration of LLM-powered data categorization agents, boosting user task completion efficiency by 35%.'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Redis', 'Tailwind CSS']
  },
  {
    id: 'exp-2',
    role: 'Full-Stack Software Developer',
    company: 'Vanguard Digital Solutions',
    companyUrl: 'https://vanguard.example',
    location: 'Austin, TX (Remote)',
    period: '2021 - 2023',
    type: 'Full-time',
    description: [
      'Engineered responsive customer portals and administrative backends using React, Express.js, and MongoDB.',
      'Designed RESTful and GraphQL APIs with automated validation, comprehensive rate limiting, and JWT authentication.',
      'Implemented transactional billing systems using Stripe Webhooks and automated PDF invoice generation.',
      'Collaborated closely with product designers to build accessible UI design systems compliant with WCAG AA standards.'
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'GraphQL', 'Stripe', 'Jest']
  },
  {
    id: 'exp-3',
    role: 'Software Engineering Fellow',
    company: 'OpenCore Labs',
    companyUrl: 'https://opencore.example',
    location: 'Remote',
    period: '2020 - 2021',
    type: 'Open Source',
    description: [
      'Contributed core features to open-source developer tooling, database migration utilities, and React visualization components.',
      'Authored in-depth technical documentation and interactive tutorials adopted by over 10,000 developers worldwide.',
      'Conducted automated performance profiling and resolved memory leaks in web canvas render loops.'
    ],
    technologies: ['TypeScript', 'Node.js', 'MySQL', 'Git', 'Webpack', 'Tailwind CSS']
  }
];

const DEFAULT_EDUCATION: Education[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Science in Computer Science & Engineering',
    institution: 'University of California, Berkeley',
    period: '2017 - 2021',
    grade: 'GPA: 3.85 / 4.0 (Magna Cum Laude)',
    highlights: [
      'Coursework: Distributed Systems, Database Management Systems, Algorithms & Data Structures, Computer Networks, Software Engineering',
      'President of Web & Mobile Developers Guild, organizing annual hackathons with 400+ attendees',
      'Dean’s Honor List (All Semesters)'
    ]
  },
  {
    id: 'edu-2',
    degree: 'Professional Cloud Solutions Architect Certification',
    institution: 'Google Cloud Certified & AWS Certified Developer',
    period: '2022',
    highlights: [
      'Containerized deployments, serverless functions, VPC networking, and database replication',
      'Zero-downtime database migrations and automated multi-region scaling architectures'
    ]
  }
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'NexusTech Systems',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    content: 'Nikeshwanth is one of the rare engineers who excels equally at systems design and frontend polish. He overhauled our core API architecture while delivering an intuitive user experience that our clients rave about.',
    projectRelated: 'CloudScale Microservices Engine',
    rating: 5
  },
  {
    id: 'test-2',
    author: 'Marcus Vance',
    role: 'Product Lead',
    company: 'Vanguard Digital',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    content: 'Working with Nikeshwanth was a highlight for our product squad. He translates complex requirements into clean, scalable TypeScript code, moves fast, and always delivers before deadlines.',
    projectRelated: 'DevPulse Developer Productivity Hub',
    rating: 5
  },
  {
    id: 'test-3',
    author: 'Elena Rostova',
    role: 'Founder & CEO',
    company: 'OmniFlow Labs',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    content: 'Nikeshwanth brought our AI workflow canvas from an early prototype to a production-ready system with incredible speed. His attention to detail on database queries and real-time state is exceptional.',
    projectRelated: 'OmniFlow AI Workflow Canvas',
    rating: 5
  }
];

const DEFAULT_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'David Sterling',
    email: 'david.sterling@acmeventures.io',
    subject: 'Senior Full-Stack Role Opportunity at Acme',
    message: 'Hi Nikeshwanth! I came across your CloudScale project and was really impressed by your architecture. We are currently looking for a Senior Full-Stack Engineer to lead our core infrastructure team. Would you be open to a 20-minute chat this week?',
    createdAt: '2025-02-23T14:30:00Z',
    status: 'read',
    replyText: 'Hi David! Thank you for reaching out. I would love to learn more about the team and role. Sent you a scheduling invite.'
  },
  {
    id: 'msg-2',
    name: 'Priya Sharma',
    email: 'priya@fintechventures.co',
    subject: 'Consulting on PostgreSQL & API gateway optimization',
    message: 'Hey Nikeshwanth, loved your portfolio and live REST API tester! We are scaling our Node.js and PostgreSQL backend and facing query concurrency bottlenecks. Are you available for advisory or consulting?',
    createdAt: '2025-02-24T09:15:00Z',
    status: 'unread'
  }
];

const DEFAULT_STATS: SiteStats = {
  totalProjects: DEFAULT_PROJECTS.length,
  totalMessages: DEFAULT_MESSAGES.length,
  pageViews: 1420,
  totalLikes: DEFAULT_PROJECTS.reduce((acc, p) => acc + p.likes, 0),
  skillsCount: DEFAULT_SKILLS.length,
  uptime: '99.98%'
};

class PortfolioDatabaseManager {
  private data: PortfolioDatabase;

  constructor() {
    this.data = this.loadData();
  }

  private loadData(): PortfolioDatabase {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(fileContent);
        return {
          profile: parsed.profile || DEFAULT_PROFILE,
          projects: parsed.projects || DEFAULT_PROJECTS,
          skills: parsed.skills || DEFAULT_SKILLS,
          experience: parsed.experience || DEFAULT_EXPERIENCE,
          education: parsed.education || DEFAULT_EDUCATION,
          testimonials: parsed.testimonials || DEFAULT_TESTIMONIALS,
          messages: parsed.messages || DEFAULT_MESSAGES,
          stats: parsed.stats || DEFAULT_STATS,
        };
      }
    } catch (err) {
      console.error('Error reading database file, initializing defaults:', err);
    }

    const initialData: PortfolioDatabase = {
      profile: DEFAULT_PROFILE,
      projects: DEFAULT_PROJECTS,
      skills: DEFAULT_SKILLS,
      experience: DEFAULT_EXPERIENCE,
      education: DEFAULT_EDUCATION,
      testimonials: DEFAULT_TESTIMONIALS,
      messages: DEFAULT_MESSAGES,
      stats: DEFAULT_STATS,
    };

    this.saveData(initialData);
    return initialData;
  }

  private saveData(dataToSave: PortfolioDatabase): void {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(dataToSave, null, 2), 'utf-8');
      this.data = dataToSave;
    } catch (err) {
      console.error('Failed to persist database to file:', err);
    }
  }

  // Profile
  getProfile(): Profile {
    return this.data.profile;
  }

  updateProfile(updates: Partial<Profile>): Profile {
    this.data.profile = { ...this.data.profile, ...updates };
    this.saveData(this.data);
    return this.data.profile;
  }

  // Projects
  getProjects(): Project[] {
    return this.data.projects;
  }

  getProjectById(id: string): Project | undefined {
    return this.data.projects.find(p => p.id === id);
  }

  createProject(projectData: Omit<Project, 'id' | 'likes' | 'views' | 'createdAt'>): Project {
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      likes: 0,
      views: 1,
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.data.projects.unshift(newProject);
    this.data.stats.totalProjects = this.data.projects.length;
    this.saveData(this.data);
    return newProject;
  }

  updateProject(id: string, updates: Partial<Project>): Project | null {
    const index = this.data.projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    this.data.projects[index] = { ...this.data.projects[index], ...updates };
    this.saveData(this.data);
    return this.data.projects[index];
  }

  deleteProject(id: string): boolean {
    const initialLen = this.data.projects.length;
    this.data.projects = this.data.projects.filter(p => p.id !== id);
    if (this.data.projects.length !== initialLen) {
      this.data.stats.totalProjects = this.data.projects.length;
      this.saveData(this.data);
      return true;
    }
    return false;
  }

  likeProject(id: string): { success: boolean; likes: number } {
    const project = this.data.projects.find(p => p.id === id);
    if (!project) return { success: false, likes: 0 };
    project.likes += 1;
    this.data.stats.totalLikes += 1;
    this.saveData(this.data);
    return { success: true, likes: project.likes };
  }

  incrementProjectView(id: string): void {
    const project = this.data.projects.find(p => p.id === id);
    if (project) {
      project.views = (project.views || 0) + 1;
      this.saveData(this.data);
    }
  }

  // Skills
  getSkills(): Skill[] {
    return this.data.skills;
  }

  createSkill(skillData: Omit<Skill, 'id'>): Skill {
    const newSkill: Skill = {
      ...skillData,
      id: `sk-${Date.now()}`
    };
    this.data.skills.push(newSkill);
    this.data.stats.skillsCount = this.data.skills.length;
    this.saveData(this.data);
    return newSkill;
  }

  updateSkill(id: string, updates: Partial<Skill>): Skill | null {
    const index = this.data.skills.findIndex(s => s.id === id);
    if (index === -1) return null;
    this.data.skills[index] = { ...this.data.skills[index], ...updates };
    this.saveData(this.data);
    return this.data.skills[index];
  }

  deleteSkill(id: string): boolean {
    const initialLen = this.data.skills.length;
    this.data.skills = this.data.skills.filter(s => s.id !== id);
    if (this.data.skills.length !== initialLen) {
      this.data.stats.skillsCount = this.data.skills.length;
      this.saveData(this.data);
      return true;
    }
    return false;
  }

  // Experience & Education
  getExperience(): Experience[] {
    return this.data.experience;
  }

  getEducation(): Education[] {
    return this.data.education;
  }

  // Testimonials
  getTestimonials(): Testimonial[] {
    return this.data.testimonials;
  }

  // Messages / Contact
  getMessages(): ContactMessage[] {
    return this.data.messages;
  }

  createMessage(msg: { name: string; email: string; subject: string; message: string }): ContactMessage {
    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: msg.name,
      email: msg.email,
      subject: msg.subject || 'Portfolio Inquiry',
      message: msg.message,
      createdAt: new Date().toISOString(),
      status: 'unread'
    };
    this.data.messages.unshift(newMessage);
    this.data.stats.totalMessages = this.data.messages.length;
    this.saveData(this.data);
    return newMessage;
  }

  updateMessageStatus(id: string, status: ContactMessage['status'], replyText?: string): ContactMessage | null {
    const msg = this.data.messages.find(m => m.id === id);
    if (!msg) return null;
    msg.status = status;
    if (replyText !== undefined) {
      msg.replyText = replyText;
    }
    this.saveData(this.data);
    return msg;
  }

  deleteMessage(id: string): boolean {
    const initialLen = this.data.messages.length;
    this.data.messages = this.data.messages.filter(m => m.id !== id);
    if (this.data.messages.length !== initialLen) {
      this.data.stats.totalMessages = this.data.messages.length;
      this.saveData(this.data);
      return true;
    }
    return false;
  }

  // Stats
  getStats(): SiteStats {
    return {
      ...this.data.stats,
      totalProjects: this.data.projects.length,
      totalMessages: this.data.messages.length,
      skillsCount: this.data.skills.length,
      totalLikes: this.data.projects.reduce((acc, p) => acc + (p.likes || 0), 0)
    };
  }

  recordPageView(): number {
    this.data.stats.pageViews = (this.data.stats.pageViews || 0) + 1;
    this.saveData(this.data);
    return this.data.stats.pageViews;
  }

  // Reset / Seed
  resetToDefaults(): PortfolioDatabase {
    const freshData: PortfolioDatabase = {
      profile: DEFAULT_PROFILE,
      projects: DEFAULT_PROJECTS,
      skills: DEFAULT_SKILLS,
      experience: DEFAULT_EXPERIENCE,
      education: DEFAULT_EDUCATION,
      testimonials: DEFAULT_TESTIMONIALS,
      messages: DEFAULT_MESSAGES,
      stats: DEFAULT_STATS
    };
    this.saveData(freshData);
    return freshData;
  }
}

export const db = new PortfolioDatabaseManager();
