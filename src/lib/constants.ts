import type {
  Achievement,
  ExperienceEntry,
  PersonalInfo,
  Project,
  SkillCategory,
} from "@/types";

export const siteUrl = "https://portfolio.dipanshuchoudhary109.workers.dev";
const contactEmail = "dipanshuchoudhary109@gmail.com";

export const personalInfo: PersonalInfo = {
  name: "Dipanshu Choudhary",
  title: "Software Engineer",
  subtitle: "Full-Stack, Backend & Applied AI",
  bio: "I build software products across full-stack development, backend systems, applied AI, and workflow automation. My work also draws on business research and product analysis to turn practical requirements into useful technical solutions.",
  email: contactEmail,
  location: "Delhi, India",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/dipanshuchoudhary-data",
      icon: "github",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/dippuch7011",
      icon: "linkedin",
    },
    {
      name: "Email",
      url: `mailto:${contactEmail}`,
      icon: "mail",
    },
  ],
  stats: [
    { label: "Projects Built", value: "15+" },
    { label: "Highlighted Systems", value: "5" },
    { label: "Internships", value: "2" },
    { label: "Awards", value: "2" },
  ],
};

export const projects: Project[] = [
  {
    id: "quizzer",
    title: "Quizzer",
    description:
      "A secure, AI-powered assessment platform with separate creator authentication and exam runtimes.",
    highlights: [
      {
        label: "API architecture",
        detail:
          "Designed approximately 200 REST APIs across 31 routers, 2 WebSockets, and 35 data models. Creator authentication uses cookie-based JWTs, separate from exam attempt tokens.",
      },
      {
        label: "Content ingestion",
        detail:
          "Built asynchronous processing for PDFs, documents, presentations, images with Tesseract OCR, text, URLs, YouTube captions, and Google Drive files.",
      },
      {
        label: "Model routing",
        detail:
          "Implemented an AI Gateway routing 12 models across 3 plan tiers, with Redis-backed multi-key failover.",
      },
      {
        label: "Exam security and QUE",
        detail:
          "Secured exams with server-authoritative Redis timers, single-session locks, autosave controls, browser guards, WebSocket integrity events, and violation detection. QUE combines 20 tools, 10 zero-LLM workflows, hybrid Chroma/BM25 retrieval, and role-based permissions; its evaluation suite covers 170+ offline cases.",
      },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Celery",
      "LangGraph",
      "LangSmith",
      "DeepEval",
      "Docker",
    ],
    image: "/images/quizzer.png",
    imageAlt: "Quizzer assessment platform interface",
    demoUrl: "https://quizzer-two-sandy.vercel.app/",
    featured: true,
  },
  {
    id: "liferoute",
    title: "LifeRoute AI",
    description:
      "An emergency coordination platform connecting patients, ambulances, hospitals, and clinicians in real time.",
    highlights: [
      {
        label: "API and domain model",
        detail:
          "Designed 20+ REST and WebSocket APIs and 15+ domain models for patient records, emergency events, ambulance telemetry, hospital capacity, care paths, referrals, and transfers.",
      },
      {
        label: "AI-assisted care",
        detail:
          "Developed triage and care orchestration with LangGraph, combining deterministic safety rules with selective LLM reasoning over patient and location context.",
      },
      {
        label: "Live coordination",
        detail:
          "Designed real-time telemetry, hospital matching, emergency notifications, geospatial routing, and auditable event processing workflows.",
      },
    ],
    technologies: [
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis Streams",
      "WebSockets",
      "LangGraph",
      "Docker",
      "Event-Driven Architecture",
    ],
    image: "/images/liferoute.png",
    imageAlt: "LifeRoute emergency coordination platform",
    githubUrl: "https://github.com/dipanshuchoudhary-data/LifeRouteAI",
    featured: true,
  },
  {
    id: "fromnear",
    title: "FromNear AI Employee",
    description:
      "A multi-agent system for vendor research, lead qualification, sales outreach, and marketing content.",
    highlights: [
      {
        label: "Specialized agents",
        detail:
          "Built 4 agents for vendor research, lead qualification, personalized sales outreach, and marketing content generation.",
      },
      {
        label: "Agent workflow",
        detail:
          "Connected Research, Sales, Marketing, and Validation agents with LangGraph to automate vendor analysis and outreach generation.",
      },
      {
        label: "Memory and validation",
        detail:
          "Implemented output validation, retries, vendor-specific ChromaDB memory, and persistent interaction history with SQLite.",
      },
    ],
    technologies: ["Python", "FastAPI", "LangGraph", "ChromaDB", "SQLite", "React", "TypeScript"],
    githubUrl: "https://github.com/dipanshuchoudhary-data/FromNear-AI-Employee",
  },
  {
    id: "gharpayy",
    title: "GharPayy",
    description:
      "A property CRM for managing leads from capture and assignment through sales progression.",
    highlights: [
      {
        label: "Sales pipeline",
        detail:
          "Developed a 7-stage pipeline for lead capture, assignment, tracking, and progression.",
      },
      {
        label: "Lead management",
        detail:
          "Implemented manual and round-robin assignment, lead scoring, and visit scheduling with conflict detection.",
      },
      {
        label: "Sales analytics",
        detail:
          "Built dashboard analytics for sales funnel performance, lead sources, and agent activity.",
      },
    ],
    technologies: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Supabase", "Tailwind CSS"],
    githubUrl: "https://github.com/dipanshuchoudhary-data/GharPayy",
  },
  {
    id: "memograph",
    title: "MemoGraph",
    description:
      "A LangGraph-based multi-agent system for building and maintaining a linked Markdown knowledge base.",
    technologies: ["Python", "LangGraph", "FastAPI", "React"],
    image: "/images/memograph.png",
    imageAlt: "MemoGraph knowledge base project",
    githubUrl: "https://github.com/dipanshuchoudhary-data/MemoGraph",
    featured: true,
  },
];

export const additionalProjects = [
  {
    id: "que-agent",
    title: "QUE Agent",
    description:
      "A RAG-powered assistant that gives step-by-step guidance for using the Quizzer platform.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/QUE-Agent",
  },
  {
    id: "buy-or-wait",
    title: "Buy or Wait",
    description:
      "A financial decision agent that checks cash position and forecasts the next 90 days.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/Buy_or_Wait",
  },
  {
    id: "maantra",
    title: "Maantra 2.0",
    description:
      "A multi-channel assistant with memory, retrieval, MCP tools, and flexible model controls.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/Maantra-2.0",
  },
  {
    id: "essay-mentor",
    title: "AI Essay Mentor",
    description:
      "Evaluates UPSC essays, scores them, and generates an improved draft with feedback.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/AI-EssayMentor",
  },
  {
    id: "verocite",
    title: "Verocite",
    description:
      "A PDF assistant that answers questions using text, voice, or image input and audio responses.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/Verocite",
  },
  {
    id: "university-attendance",
    title: "University Attendance System",
    description:
      "Marks attendance after verifying a student's continuous presence on a live camera feed.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/University_attendance_system",
  },
  {
    id: "smart-attendance",
    title: "Smart Attendance System",
    description:
      "A face-recognition attendance app with camera registration, SQLite records, and Streamlit.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/Smart_Attendance_system",
  },
  {
    id: "emotion-detection",
    title: "Facial Emotion Detection",
    description:
      "Classifies webcam faces into seven emotion categories using a trained CNN.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/Emotion-detection",
  },
  {
    id: "youtube-chatbot",
    title: "YouTube Chatbot",
    description:
      "Answers questions about a video using its transcript and natural-language prompts.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/You_tube_chatbot",
  },
  {
    id: "expenses-mcp",
    title: "Expenses Tracker MCP Server",
    description:
      "An MCP server for adding, listing, filtering, and analyzing expenses.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/Expenses-Tracker-MCP-Server",
  },
  {
    id: "dog-vs-cat",
    title: "Cat vs Dog Classifier",
    description:
      "A TensorFlow and Keras CNN that classifies images of cats and dogs.",
    githubUrl: "https://github.com/dipanshuchoudhary-data/DogVsCat-Classifier",
  },
];

export const experience: ExperienceEntry[] = [
  {
    period: "October 2026 - Present",
    role: "AI/ML Engineer Intern",
    org: "Safcurl Technologies Pvt. Ltd.",
    points: [
      "Translated safnow marketplace, customer and vendor chat, Super Admin, and operational requirements into React Native workflows, delivering 25 reusable components, 23 screens, and 8 feature modules.",
      "Integrated AI agents and developed safcurl-ai chatbot and RAG workflows. Expanded automated tests from 51 to 207 test functions, with 0.87 faithfulness, 0.89 answer relevancy, and 1.0 Recall@3.",
      "Coordinated Jira project tracking, Git-Jira integration, and workflow automation while contributing to product development and technical implementation.",
    ],
  },
  {
    period: "May 2026 - July 2026",
    role: "Junior Full Stack AI Engineer Intern",
    org: "Namekart",
    points: [
      "Collaborated with marketing teams to turn domain-evaluation criteria into LangGraph workflows, processing approximately 150,000 domains daily and shortlisting approximately 2,000-3,000 high-potential domains.",
      "Evaluated shortlisted domains against business-defined benchmarks, refining scoring methods, LLM prompts, and decision rules for more relevant and consistent selections.",
      "Automated Company-Based Funding Research, including L0/L1 domain classification, brand recommendations, and founder/CEO identification for Workstation review.",
    ],
  },
  {
    period: "March 2026 - April 2026",
    role: "Freelancer, AI Product Engineer",
    org: "TZURONI LTD.",
    place: "Remote",
    points: [
      "Built a market-intelligence platform drawing on SEC filings and social data.",
      "Implemented ingestion, preprocessing, semantic search, and vector retrieval.",
      "Added sentiment analysis and context-aware LLM insights.",
      "Built conversational analytics with orchestration, fallbacks, and RAG.",
    ],
  },
];

export const achievements: Achievement[] = [
  {
    title: "AI Innovation 2026",
    org: "Microsoft × Kyndryl",
    detail: "Winner",
  },
  {
    title: "Clean Coder 2026",
    org: "Google",
    detail: "Award",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming Languages",
    description: "Languages for product and backend development",
    skills: [
      { name: "Python" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Go" },
    ],
  },
  {
    name: "Full-Stack & System Design",
    description: "Product interfaces, architecture, and system structure",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "React Native" },
      { name: "Tailwind CSS" },
      { name: "System Design" },
      { name: "Microservices" },
      { name: "Event-Driven Architecture" },
      { name: "Asynchronous Processing" },
    ],
  },
  {
    name: "Backend, Data & Cloud",
    description: "APIs, data stores, and deployment tools",
    skills: [
      { name: "FastAPI" },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "MongoDB" },
      { name: "ChromaDB" },
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "AWS" },
      { name: "GCP" },
      { name: "CI/CD" },
    ],
  },
  {
    name: "AI & Generative AI",
    description: "Models, retrieval, and agent workflows",
    skills: [
      { name: "LLMs" },
      { name: "RAG" },
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "CrewAI" },
      { name: "Prompt Engineering" },
      { name: "AI Agents" },
      { name: "Guardrails" },
      { name: "NLP" },
      { name: "TensorFlow" },
    ],
  },
  {
    name: "Voice AI & Evaluation",
    description: "Voice platforms, memory, and quality evaluation",
    skills: [
      { name: "Pipecat" },
      { name: "LiveKit Agents" },
      { name: "Vapi" },
      { name: "Retell AI" },
      { name: "Mem0" },
      { name: "DeepEval" },
      { name: "LangSmith" },
      { name: "RAGAS" },
    ],
  },
  {
    name: "Business & Product",
    description: "Research, product planning, and team workflows",
    skills: [
      { name: "Business Development" },
      { name: "Market Research" },
      { name: "Business Analysis" },
      { name: "Competitor Analysis" },
      { name: "Product Architecture" },
      { name: "Requirements Gathering" },
      { name: "Jira" },
      { name: "Git/GitHub" },
      { name: "Workflow Automation" },
    ],
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const resumeHref =
  "https://drive.google.com/file/d/1YmGM488TDwGfhlz0BiCUYkzHEX9Zjf7o/view?usp=sharing";
