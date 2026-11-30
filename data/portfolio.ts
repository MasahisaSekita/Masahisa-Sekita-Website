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
    subtitle: "AI Automation, Data Pipelines & Internal Tooling",
    availability: "Available for international & remote opportunities",
    email: "masahisasekita@gmail.com",
    linkedin: "https://www.linkedin.com/in/masahisa-sekita",
    github: "https://github.com/MasahisaSekita",
    summary:
      "Computer Science graduate from the University of Toronto who builds AI-driven automation, high-availability growth systems, and secure full-stack applications for ecommerce and B2B platforms. Proven experience designing Python ETL pipelines, multimodal LLM analytics engines, and internal GTM platforms that convert raw operational data into automated business outcomes. Fluent in TypeScript, Python, Next.js, and SQL, with production expertise spanning BigQuery data architecture, Supabase API integrations, automated fraud detection, and secure systems design.",
    headline:
      "Full-Stack Developer specializing in AI-driven automation, high-availability growth systems, and resilient data pipelines.",
  },

  experience: [
    {
      company: "YOBOLabs.ai",
      role: "Product & Business Intelligence Engineer",
      type: "Full-Time",
      period: "May 2024 – Sep 2024 | Sep 2026 – Present",
      achievements: [
        "Engineered an automated fraud detection pipeline using BigQuery transaction telemetry and Claude API anomaly analysis, uncovering an active fraud scheme conducted by partner-firm personnel and halting ongoing financial and reputational exposure.",
        "Architected an end-to-end AI video intelligence pipeline using Apify and Gemini API with the Jev decision engine, automating pre-publishing QA to eliminate manual review bottlenecks and prevent Meta policy strikes and branding errors.",
        "Audited AR/AP financial workflows and remediated critical privilege escalation and authentication bypass vulnerabilities, enforcing RBAC, route protection, and rate limiting to secure sensitive financial records from unauthorized access.",
        "Built a high-availability social automation platform using TypeScript, Supabase, and Webhooks for Instagram and Threads, enabling automated keyword-triggered campaigns and saving the GTM team hours of manual daily outreach.",
        "Architected an event-driven serverless JavaScript automation pipeline on Google Cloud infrastructure to synchronize live operational data with real-time dashboards, automating lead scoring to eliminate 15+ hours of manual data triage weekly and accelerate partner handoffs to real time.",
        "Engineered an automated onboarding and lead-management pipeline for prospective partners, and executed a zero-downtime blue-green migration of over 18,000 business records into a secure BigQuery database."
      ],
      technologies: [
        "BigQuery",
        "Claude API",
        "Gemini API",
        "Apify",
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
      company: "PT. Lajurkasa Global Industri",
      role: "Full Stack Web Developer Intern",
      type: "Internship",
      period: "May 2026 – Sep 2026",
      links: [
        { label: "PT. LGI Site", url: "https://pt-lgi-website.vercel.app/" },
        { label: "Thrill Bicycles", url: "https://thrillwheels.com/" },
      ],
      achievements: [
        "Built AI-assisted business analytics that automatically summarized operational performance and generated executive insights from live company data.",
        "Architected Python ETL pipelines integrating ERP data through REST APIs and Apache Airflow to power executive dashboards, replacing manual collection of metrics from sales, production, inventory, and AR/AP and saving an estimated 2-3 hours per day of reporting effort.",
        "Developed and deployed production full-stack web applications for PT. Lajurkasa Global Industri's corporate portal and its Thrill Bicycles brand using React, Next.js, and TypeScript, delivering responsive customer-facing platforms for enterprise capabilities, product catalogs, dealer information, and company news.",
        "Integrated REST APIs across multiple business applications to consolidate fragmented systems into a single unified database, establishing a centralized source of truth for enterprise reporting."
      ],
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Python",
        "Apache Airflow",
        "REST APIs",
        "ERP Integration",
        "SQL"
      ],
    },
    {
      company: "Apache Superset (Open Source)",
      role: "Software Developer",
      type: "Open Source",
      period: "Sep 2025 – Dec 2025",
      link: "https://github.com/apache/superset/pull/35920",
      achievements: [
        "Co-developed a large-scale dependency migration by modernizing legacy Marshmallow implementations across 50+ files, leveraging framework documentation and extensive codebase analysis to ensure compatibility with newer versions.",
        "Navigated and modified Apache Superset's full-stack architecture (Python, Flask, TypeScript, SQL) to update production-critical functionality while maintaining system stability.",
        "Designed and implemented 50+ unit and integration tests using Jest and Python testing frameworks to validate migration correctness and prevent regressions.",
        "Collaborated within a large open-source development environment using GitHub, following code review, version control, and software engineering best practices to deliver non-breaking contributions."
      ],
      technologies: [
        "Python",
        "Flask",
        "TypeScript",
        "SQL",
        "Jest",
        "Marshmallow",
        "CI/CD",
        "GitHub"
      ],
    },
  ] as Experience[],

  projects: [
    {
      id: "course-matrix",
      index: "01",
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
        "AI & RAG Architecture: Spearheaded end-to-end development of a customer-facing AI scheduling agent using RAG, LangChain, and Pinecone vector embeddings to semantically query prerequisites and synthesize conflict-free timetables.",
        "CI/CD & Cloud Infrastructure: Architected an automated CI/CD pipeline with GitHub Actions and Docker to run test suites, build commit-SHA and master container images, and deploy zero-intervention updates via SSH to a Google Cloud VM (e2-medium).",
        "Testing & Performance Engineering: Directed unit, integration, and load testing protocols using Jest and Apache JMeter, validating sub-second API responsiveness (~250ms–900ms) under 100+ concurrent user loads.",
        "Full-Stack & Agile Delivery: Collaborated in a 5-person Agile/Scrum team using TypeScript, React, Node.js (Express.js), and PostgreSQL (Supabase), enforcing strict GitHub PR code reviews and branch protection across bi-weekly sprints."
      ],
    },
    {
      id: "apache-superset-migration",
      index: "02",
      title: "Apache Superset Dependency Modernization",
      subtitle: "Large-Scale Open-Source Architecture Refactor",
      category: "Open Source / Core Engineering",
      period: "2025",
      description:
        "Modernized legacy Marshmallow serialization logic across 50+ production files in Apache Superset, ensuring upstream security, version compatibility, and stability across the platform.",
      impact: "50+ core files refactored, 50+ unit/integration tests authored, merged upstream",
      tags: ["Python", "Flask", "TypeScript", "Jest", "SQL", "Open Source", "PR #35920"],
      githubUrl: "https://github.com/apache/superset/pull/35920",
      highlights: [
        "Analyzed complex schema inheritance patterns across Superset's enterprise data exploration codebase.",
        "Implemented comprehensive regression test suites in Jest and pytest.",
        "Navigated multi-stakeholder open-source review workflows to ensure zero breakage."
      ],
    },
    {
      id: "fraud-video-intelligence",
      index: "03",
      title: "Automated Fraud Detection & Video QA Engine",
      subtitle: "Operational Telemetry & Multimodal LLM Intelligence",
      category: "AI Automation & Security",
      period: "2026",
      description:
        "Dual telemetry pipeline at YOBOLabs: combines BigQuery transaction auditing with Claude API anomaly classification to catch fraudulent activities, alongside a Gemini-powered automated video QA engine.",
      impact: "Halted ongoing financial exposure; automated 100% of pre-publishing marketing review",
      tags: ["BigQuery", "Claude API", "Gemini API", "Apify", "Jev Engine", "RBAC", "TypeScript"],
      highlights: [
        "Uncovered fraudulent partner billing schemes in real-time by inspecting transaction anomalies with Claude API.",
        "Automated pre-publishing video validation against strict Meta compliance policies using multimodal Gemini APIs.",
        "Patched privilege escalation attack vectors across AR/AP financial routing."
      ],
    },
    {
      id: "thrill-bicycles-platform",
      index: "04",
      title: "PT. Lajurkasa Global Industri & Thrill Bicycles Platforms",
      subtitle: "High-Availability Full-Stack Corporate & Brand Web Applications",
      category: "Full-Stack Web",
      period: "2026",
      description:
        "Production customer-facing web applications built for PT. Lajurkasa Global Industri — spanning the corporate manufacturing portal and the Thrill Bicycles consumer platform delivering interactive product catalogs, authorized dealer locators, and real-time company announcements.",
      impact: "Launched dual production web platforms & consolidated fragmented multi-ERP databases into a single source of truth",
      tags: ["Next.js", "React", "TypeScript", "Python ETL", "Apache Airflow", "REST APIs"],
      links: [
        { label: "PT. LGI Site", url: "https://pt-lgi-website.vercel.app/" },
        { label: "Thrill Bicycles", url: "https://thrillwheels.com/" },
      ],
      highlights: [
        "Architected and deployed both the PT. Lajurkasa Global Industri corporate website and the Thrill Bicycles product & dealer platform.",
        "Designed Airflow ETL pipelines consolidating multi-department metrics (sales, inventory, AR/AP).",
        "Saved 2-3 hours daily of executive manual reporting overhead."
      ],
    },
    {
      id: "cloud-testing-infra",
      index: "05",
      title: "Cloud Infrastructure & Load Testing Suite",
      subtitle: "Distributed Systems & Automated Testing Protocol",
      category: "Cloud & DevOps",
      period: "2024",
      description:
        "Automated integration and load-testing infrastructure using JUnit and Apache JMeter, paired with continuous Docker deployments on Google Cloud VMs.",
      impact: "Zero-downtime blue-green migration & rigorous performance profiling under peak concurrency",
      tags: ["Google Cloud Platform", "Docker", "JUnit", "JMeter", "CI/CD", "Java", "Firebase"],
      highlights: [
        "Simulated heavy concurrent user load profiles to identify bottleneck API endpoints.",
        "Implemented containerized CD deployment pipeline for store owner interfaces.",
        "Ensured strict reliability thresholds across Firebase and Java backends."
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
      category: "AI & Automation",
      skills: [
        "Retrieval-Augmented Generation (RAG)",
        "Vector Databases",
        "ETL/ELT Pipelines",
        "Gemini API",
        "Claude API",
        "Apache Airflow"
      ],
    },
    {
      category: "Languages",
      skills: [
        "JavaScript",
        "TypeScript",
        "Python",
        "Java",
        "Kotlin",
        "C",
        "C++",
        "C#",
        "Assembly"
      ],
    },
    {
      category: "Frameworks & Tools",
      skills: [
        "React.js",
        "Node.js",
        "Express.js",
        "Next.js",
        "TanStack",
        "Flask",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Vite",
        "Jest",
        "JUnit",
        "JMeter"
      ],
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "Docker",
        "CI/CD",
        "GitHub Actions",
        "Google Cloud Platform",
        "Git",
        "Linux",
        "Bash"
      ],
    },
    {
      category: "Databases & Security",
      skills: [
        "SQL",
        "NoSQL",
        "PostgreSQL",
        "Redis",
        "MongoDB",
        "Supabase",
        "Data Warehousing",
        "API Security",
        "RBAC",
        "BigQuery"
      ],
    },
    {
      category: "Engineering Practices",
      skills: [
        "RESTful APIs",
        "GraphQL",
        "SOAP",
        "Object-Oriented Design",
        "SOLID Principles",
        "Agile SDLC"
      ],
    },
  ] as SkillGroup[],
};
