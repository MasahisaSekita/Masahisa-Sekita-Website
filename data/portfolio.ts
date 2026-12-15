export interface ExternalLink {
  label: string;
  url: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  type?: string;
  description?: string;
  achievements: string[];
  technologies: string[];
  link?: string;
  links?: ExternalLink[];
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  description: string;
  impact: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  links?: ExternalLink[];
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const portfolioData = {
  personal: {
    name: "Masahisa Sekita",
    title: "Full-Stack Developer",
    subtitle: "AI Automation, Data Pipelines & Cloud Systems",
    availability: "Available for international & remote opportunities",
    email: "masahisasekita@gmail.com",
    linkedin: "https://www.linkedin.com/in/masahisa-sekita-57a7a8148/",
    github: "https://github.com/MasahisaSekita",
    summary:
      "University of Toronto Computer Science graduate building AI-driven automation, serverless cloud backends, and secure full-stack platforms across Python ETL (Apache Airflow), multimodal LLM analytics, TypeScript/Next.js, and Java/Spring Boot. Proven track record shipping production BigQuery fraud detection, multi-currency ERP financial telemetry pipelines, Terraform-managed AWS serverless APIs, and upstream open-source fixes backed by automated testing and RBAC security controls.",
    headline:
      "Full-Stack Developer specializing in AI automation, serverless cloud backends, and resilient data pipelines.",
  },

  experience: [
    {
      company: "YOBOLabs.ai",
      role: "Full Stack & Business Intelligence Engineer",
      type: "Full-Time",
      period: "May 2024 – Sep 2024 (Intern) | Sep 2026 – Present",
      achievements: [
        "Built a fraud detection pipeline (BigQuery + Claude API) that flagged 4 phone numbers tied to ~100 loyalty-discount transactions in 2 weeks across 3 partner outlets, exposing staff abusing the program and enabling the company to halt the abused program.",
        "Architected an automated creative QA pipeline using Apify (brand asset scraping), Gemini API (multimodal checks), and TypeSafe AI’s Jev model to score ads on logo fidelity, AI artifacts, and Meta policy compliance pre-launch.",
        "Audited AR/AP financial workflows and remediated privilege escalation and auth bypass vulnerabilities, enforcing RBAC, route protection, and rate limiting to secure sensitive financial records.",
        "Built a high-availability social automation platform using TypeScript, Supabase, and Webhooks for Instagram and Threads, enabling keyword-triggered campaigns and saving the GTM team hours of manual daily outreach.",
        "Architected an event-driven serverless JavaScript pipeline on GCP to sync live data with real-time dashboards and automate lead scoring, cutting 15+ hours of manual data triage weekly.",
        "Built a partner onboarding/lead pipeline, executing a zero-downtime blue-green migration of 18,000+ records into BigQuery."
      ],
      technologies: [
        "BigQuery",
        "Claude API",
        "Gemini API",
        "Apify",
        "TypeSafe AI",
        "TypeScript",
        "Supabase",
        "Webhooks",
        "Google Cloud Platform",
        "RBAC",
        "Blue-Green Migration",
        "ETL"
      ],
    },
    {
      company: "PT. Lajurkarsa Global Industri",
      role: "Full-Stack & Data Engineer",
      type: "Fixed Term",
      period: "May 2026 – Sep 2026",
      links: [
        { label: "PT. LGI Site", url: "https://pt-lgi-website.vercel.app/" },
        { label: "Thrill Bicycles", url: "https://thrillwheels.com/" },
      ],
      achievements: [
        "Architected daily/monthly Python ETL pipelines (Apache Airflow DAGs, GitHub Actions cron) extracting Accurate ERP data via HMAC-SHA256 auth, backoff retries, and ThreadPoolExecutor concurrency, saving ~2–3 hrs daily.",
        "Engineered pandas/openpyxl analytics for multi-currency (IDR/USD/CNY) AP/AR aging, GL cash, production delays, and 120-day FIFO slow-moving inventory via split 60-day ERP query windows, plus AI-assisted executive summaries.",
        "Built Google Drive/Sheets API v4 OAuth2 sync updating Looker Studio tabs in-place without breaking gid links, backed by a GitHub Actions CI/CD suite (26 unittest cases, Airflow DagBag checks, E2E artifact validation).",
        "Built and deployed the Thrill Bicycles web app and corporate web platform using React, Next.js, and TypeScript (product catalogs, authorized dealers, and company news)."
      ],
      technologies: [
        "Python",
        "Apache Airflow",
        "pandas",
        "openpyxl",
        "OAuth2",
        "HMAC-SHA256",
        "GitHub Actions",
        "Looker Studio",
        "React",
        "Next.js",
        "TypeScript",
        "REST APIs"
      ],
    },
    {
      company: "Apache Superset (Open Source)",
      role: "Software Developer",
      type: "Open Source",
      period: "Sep 2025 – Dec 2025",
      link: "https://github.com/apache/superset/pull/35920",
      achievements: [
        "Landed an upstream Marshmallow 4.x compatibility fix in Apache Superset (Python, Flask-AppBuilder), engineering an idempotent schema shim that pre-stubs undeclared FAB relationship fields before _init_fields while preserving real validation errors.",
        "Updated theme POST/PUT schemas to run payload sanitization in Marshmallow 4-compatible post_load hooks using contextvars so sanitized json_data persists safely; audited 50+ files across the codebase for migration regressions.",
        "Authored pytest unit tests covering schema initialization, patch idempotency, and unsafe theme-token sanitization, collaborating across maintainer PR reviews to ship a clean upstream merge."
      ],
      technologies: [
        "Python",
        "Flask-AppBuilder",
        "Marshmallow 4.x",
        "pytest",
        "contextvars",
        "TypeScript",
        "SQL",
        "GitHub"
      ],
    },
  ] as Experience[],

  projects: [
    {
      id: "digger-rick",
      index: "01",
      title: "Digger Rick — Serverless Web Game",
      subtitle: "Full-Stack & Cloud Engineer — 60 FPS Canvas Game on AWS Lambda & Terraform",
      category: "Serverless Cloud & Full-Stack",
      period: "2026",
      description:
        "Full-stack 60 FPS HTML5 Canvas excavation game backed by a Java 21 / Spring Boot 3.4 REST API on AWS Lambda (SnapStart), API Gateway HTTP API v2, single-table DynamoDB, and modular Terraform IaC with a $1 AWS Budgets guardrail.",
      impact: "70 automated CI tests (Vitest, JUnit 5/MockMvc concurrency suites) + Terraform IaC validation with signed wall-clock anti-cheat, concurrency locks & sub-budget serverless hosting",
      tags: [
        "Java 21",
        "Spring Boot 3.4",
        "AWS Lambda",
        "SnapStart",
        "API Gateway v2",
        "DynamoDB",
        "Terraform",
        "React",
        "TypeScript",
        "HTML5 Canvas",
        "Vitest",
        "JUnit 5"
      ],
      githubUrl: "https://github.com/MasahisaSekita/Digger-Rick",
      liveUrl: "https://digger-rick.vercel.app",
      highlights: [
        "Serverless Java API & Terraform IaC: Built a Java 21 / Spring Boot 3.4 REST API on AWS Lambda (SnapStart + EventBridge keep-warm) and API Gateway HTTP API v2 (edge throttling), backed by single-table DynamoDB (PK/SK + GSI1) and modular Terraform with a $1 AWS Budgets guardrail.",
        "Auth, Anti-Cheat & Social Systems: Implemented salted PBKDF2-HMAC-SHA256 auth, HS256 JWTs, signed /runs/start wall-clock anti-cheat with stat bounds, rate limiting, and concurrency locks, Global/Daily/Friends leaderboards, and idempotent guest progression.",
        "Frontend Engine & CI/CD: Built a 60 FPS HTML5 Canvas + React + TypeScript game with Web Audio controls, double-submit guards, and mobile touch UI on Vercel, verified by GitHub Actions CI running 70 automated tests (Vitest, JUnit 5/MockMvc concurrency suites) and Terraform validation."
      ],
    },
    {
      id: "course-matrix",
      index: "02",
      title: "AI Academic Planner (Course Matrix)",
      subtitle: "Full-Stack & DevOps Engineer — Autonomous RAG Timetable Synthesis Agent",
      category: "AI, Full-Stack & DevOps",
      period: "2025",
      description:
        "Customer-facing AI scheduling agent utilizing Retrieval-Augmented Generation (RAG), LangChain, and a Pinecone vector database to semantically query course prerequisites and generate conflict-free, personalized timetables.",
      impact: "Sub-second API responsiveness (~250ms–900ms avg under 100+ concurrent users) with zero-intervention CI/CD deployment",
      tags: ["RAG", "LangChain", "Pinecone", "TypeScript", "React", "Node.js", "Express.js", "PostgreSQL (Supabase)", "Docker", "GitHub Actions", "Google Cloud VM", "Jest", "JMeter"],
      githubUrl: "https://github.com/kevin-lann/course-matrix",
      highlights: [
        "AI & RAG Architecture: Co-developed a customer-facing AI scheduling agent using RAG, LangChain, and Pinecone vector search to semantically query course prerequisites and generate conflict-free timetables.",
        "CI/CD & Cloud Infrastructure: Automated GitHub Actions + Docker CI/CD to run test suites, push commit-SHA container images, and deploy zero-intervention updates via SSH to a GCP e2-medium VM.",
        "Testing & Performance Engineering: Directed Jest and Apache JMeter unit, integration, and load tests validating sub-second API latency (~250ms–900ms avg) under 100+ concurrent users.",
        "Full-Stack & Agile Delivery: Built in a 5-person Agile/Scrum team (TypeScript, React, Express, Supabase PostgreSQL) with enforced GitHub PR reviews and branch protection."
      ],
    },
    {
      id: "apache-superset-migration",
      index: "03",
      title: "Apache Superset Dependency Modernization",
      subtitle: "Upstream Marshmallow 4.x Compatibility & Schema Sanitization",
      category: "Open Source / Core Engineering",
      period: "2025",
      description:
        "Landed an upstream Marshmallow 4.x compatibility fix in Apache Superset (Python, Flask-AppBuilder), engineering an idempotent schema shim and contextvars post_load sanitization across 50+ audited files.",
      impact: "50+ codebase files audited for regressions, pytest suites authored, merged upstream in apache/superset",
      tags: ["Python", "Flask-AppBuilder", "Marshmallow 4.x", "pytest", "contextvars", "Open Source", "PR #35920"],
      githubUrl: "https://github.com/apache/superset/pull/35920",
      highlights: [
        "Engineered an idempotent schema shim pre-stubbing undeclared FAB relationship fields before _init_fields while preserving real validation errors.",
        "Updated theme POST/PUT schemas to run payload sanitization in Marshmallow 4-compatible post_load hooks using contextvars so sanitized json_data persists safely.",
        "Authored pytest unit tests covering schema initialization, patch idempotency, and unsafe theme-token sanitization across maintainer PR reviews."
      ],
    },
    {
      id: "fraud-video-intelligence",
      index: "04",
      title: "Automated Fraud Detection & Video QA Engine",
      subtitle: "Operational Telemetry & Multimodal LLM Intelligence",
      category: "AI Automation & Security",
      period: "2026",
      description:
        "Dual telemetry pipeline at YOBOLabs: pairs BigQuery transaction auditing with Claude API anomaly classification to expose partner-outlet loyalty fraud, alongside a multimodal Gemini + TypeSafe AI Jev pre-launch creative QA engine.",
      impact: "Flagged 4 phone numbers tied to ~100 abused loyalty transactions in 2 weeks across 3 partner outlets; halted program abuse & automated pre-launch creative QA",
      tags: ["BigQuery", "Claude API", "Gemini API", "Apify", "TypeSafe AI (Jev)", "RBAC", "TypeScript"],
      highlights: [
        "Flagged 4 phone numbers tied to ~100 loyalty-discount transactions in 2 weeks across 3 partner outlets, exposing staff program abuse and halting ongoing financial loss.",
        "Automated pre-launch creative QA using Apify brand asset scraping, Gemini API multimodal checks, and TypeSafe AI’s Jev model to score logo fidelity, AI artifacts, and Meta policy compliance.",
        "Audited AR/AP financial workflows and remediated privilege escalation and auth bypass vectors with strict RBAC, route protection, and rate limiting."
      ],
    },
    {
      id: "thrill-bicycles-platform",
      index: "05",
      title: "PT. Lajurkarsa Global Industri & Thrill Bicycles Platforms",
      subtitle: "Full-Stack Web Apps & Airflow ERP Data Pipelines",
      category: "Full-Stack Web & Data Engineering",
      period: "2026",
      description:
        "Production React/Next.js/TypeScript web applications for PT. Lajurkarsa Global Industri and Thrill Bicycles, paired with automated Python/Airflow ETL pipelines and Google Sheets API v4 OAuth2 reporting sync.",
      impact: "Saved ~2–3 hrs daily via automated HMAC-SHA256 ERP pipelines & 26-test CI/CD suite while launching dual production web platforms",
      tags: ["Next.js", "React", "TypeScript", "Python", "Apache Airflow", "pandas", "OAuth2", "HMAC-SHA256"],
      links: [
        { label: "PT. LGI Site", url: "https://pt-lgi-website.vercel.app/" },
        { label: "Thrill Bicycles", url: "https://thrillwheels.com/" },
      ],
      highlights: [
        "Built and deployed the Thrill Bicycles web app and PT. Lajurkarsa Global Industri corporate portal using React, Next.js, and TypeScript (catalogs, dealers, news).",
        "Architected daily/monthly Python ETL pipelines (Airflow DAGs, GitHub Actions cron) extracting Accurate ERP data via HMAC-SHA256 auth, backoff retries, and ThreadPoolExecutor concurrency.",
        "Built multi-currency (IDR/USD/CNY) pandas/openpyxl analytics and Google Sheets API v4 OAuth2 Looker Studio sync backed by 26 unittest cases, Airflow DagBag checks, and E2E artifact validation."
      ],
    },
  ] as Project[],

  education: {
    institution: "University of Toronto",
    degree: "Honors Bachelor of Science in Computer Science",
    period: "September 2021 – April 2026",
  },

  skills: [
    {
      category: "Languages",
      skills: [
        "JavaScript",
        "TypeScript",
        "Python",
        "Java",
        "C",
        "C++",
        "C#",
        "Assembly"
      ],
    },
    {
      category: "Frameworks & Testing",
      skills: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "Spring Boot",
        "Vite",
        "Tailwind CSS",
        "Vitest",
        "Jest",
        "JUnit",
        "JMeter"
      ],
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "AWS (Lambda, API GW, DynamoDB, EventBridge, S3, CloudFront)",
        "GCP",
        "Terraform",
        "Docker",
        "GitHub Actions",
        "Git",
        "Linux"
      ],
    },
    {
      category: "Databases & Security",
      skills: [
        "SQL",
        "NoSQL",
        "DynamoDB",
        "BigQuery",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
        "PBKDF2/JWT",
        "OAuth2",
        "HMAC",
        "RBAC"
      ],
    },
    {
      category: "AI & Data",
      skills: [
        "RAG",
        "Vector DBs",
        "ETL/ELT",
        "pandas",
        "Apache Airflow",
        "REST APIs",
        "Agile SDLC"
      ],
    },
  ] as SkillGroup[],
};
