export type LifecycleStage = 'Concept' | 'MVP' | 'Beta' | 'Production';

export interface WeeklyCommitActivity {
  week: string;
  commits: number;
  additions: number;
  label: string;
}

export interface ProjectMilestone {
  phase: string;
  period: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface TechnicalSnapshotStatic {
  linesOfCode: number;
  totalCommits: number;
  activeContributors: number;
  commitFrequency: string;
  primaryLanguage: string;
  testCoverageNote?: string;
  license?: string;
  weeklyActivity?: WeeklyCommitActivity[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  lifecycleStage: LifecycleStage;
  tagline: string;
  summary: string;
  featured: boolean;
  role: string;
  githubUrl: string;
  liveUrl?: string;
  timeline: string;
  milestones: ProjectMilestone[];
  snapshot: TechnicalSnapshotStatic;
  technologies: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    ai?: string[];
    auth?: string[];
    tooling?: string[];
    core: string[];
  };
  highlights: string[];
  problem: string;
  solution: string;
  myRoleDescription: string;
  architectureWorkflow: Array<{
    step: string;
    label: string;
    sublabel: string;
    icon: string;
  }>;
  keyEngineeringDecisions: Array<{
    title: string;
    rationale: string;
    outcome: string;
  }>;
  features: Array<{
    title: string;
    description: string;
    category?: string;
  }>;
  personas?: Array<{
    name: string;
    title: string;
    focus: string;
    evaluationCriteria: string;
  }>;
  challenges: string[];
  impact: string;
}

export const projects: ProjectCaseStudy[] = [
  {
    id: "hirevium",
    slug: "hirevium",
    number: "01",
    title: "HIREVIUM",
    subtitle: "AI HIRING INTELLIGENCE OPERATING SYSTEM",
    category: "AI / Enterprise System",
    lifecycleStage: "Production",
    tagline: "Autonomous candidate evaluation, adaptive technical screening, and recruiter multi-persona war room.",
    summary:
      "HIREVIUM is an AI-powered hiring intelligence platform designed to automate early technical screening, verify candidate skills through adaptive interviews, and generate recruiter-oriented hiring intelligence.",
    featured: true,
    role: "Backend & AI/ML Architecture",
    githubUrl: "https://github.com/Adityasri05/Hirevium",
    liveUrl: "https://hirevium-production.up.railway.app",
    timeline: "2025 – 2026",
    snapshot: {
      linesOfCode: 14850,
      totalCommits: 66,
      activeContributors: 1,
      commitFrequency: "Active sprint cadence (66+ commits)",
      primaryLanguage: "TypeScript & Python",
      testCoverageNote: "Asynchronous integration & schema tests",
      license: "Open Source (Public)",
      weeklyActivity: [
        { week: "Wk 1", commits: 16, additions: 2450, label: "Architecture, Schemas & API Scaffolding" },
        { week: "Wk 2", commits: 26, additions: 5120, label: "Gemini 2.5 AI & Adaptive State Machine" },
        { week: "Wk 3", commits: 15, additions: 2840, label: "Next.js UI & Competency Radar Flow" },
        { week: "Wk 4", commits: 9, additions: 1140, label: "Production Hardening & Railway Deploy" },
      ],
    },
    milestones: [
      {
        phase: "Phase 1: Architecture & Design",
        period: "Early Sprint",
        title: "System Modeling & API Specification",
        description: "Formulated the adaptive interview finite state machine, designed asynchronous REST contracts in FastAPI, and modeled candidate data schemas in SQLAlchemy 2.0.",
        deliverables: ["Pydantic schema definitions", "FastAPI project scaffolding", "SQLAlchemy ORM models"]
      },
      {
        phase: "Phase 2: AI Pipeline & Intelligence",
        period: "Mid Sprint",
        title: "Gemini 2.5 Flash Lite Integration",
        description: "Implemented real-time prompt controllers, adaptive difficulty recalibration algorithms, and the 4-persona executive war room reasoning engine.",
        deliverables: ["Adaptive difficulty controller", "Multi-persona synthesis engine", "Early termination guardrails"]
      },
      {
        phase: "Phase 3: Frontend & Dashboard",
        period: "Refinement Sprint",
        title: "Next.js 16 Client & Candidate Radar",
        description: "Engineered responsive interview dialogue interfaces, real-time candidate digital twin radar analytics, and recruiter inspection panels.",
        deliverables: ["Next.js 16 App Router UI", "Digital Twin Competency Graph", "Recruiter War Room Console"]
      },
      {
        phase: "Phase 4: Deployment & Optimization",
        period: "Production",
        title: "Railway Deployment & Production Hardening",
        description: "Containerized backend services with Docker, provisioned production SQLite/aiosqlite storage, and deployed live services on Railway.",
        deliverables: ["Railway live deployment", "JWT/Bcrypt auth hardening", "Zero-latency streaming tuning"]
      }
    ],
    technologies: {
      frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion"],
      backend: ["Python", "FastAPI", "Asynchronous AsyncIO"],
      database: ["SQLAlchemy 2.0", "SQLite", "aiosqlite"],
      ai: ["GenAI (Gemini 2.5)", "RAG Retrieval", "LangGraph Multi-Agent", "VectorDB (Chroma/Pinecone)", "Google GenAI SDK"],
      auth: ["JWT (JSON Web Tokens)", "Bcrypt Hashing"],
      core: ["GenAI", "RAG", "LangGraph", "VectorDB", "FastAPI", "Next.js 16"]
    },
    highlights: [
      "Adaptive interview engine dynamically recalibrating question difficulty in real time",
      "LangGraph-orchestrated AI Hiring War Room simulating Tech Lead, EM, Lead Recruiter, and VP of Engineering",
      "VectorDB and RAG context grounding for accurate candidate-to-job matching without hallucinations",
      "Early termination guard preventing wasted runtime on fraudulent or non-responsive submissions",
      "Candidate digital twin analytics generating comprehensive competency radar graphs"
    ],
    problem:
      "Traditional technical recruiting suffers from severe screening bottlenecks. Resume keyword filters produce false positives while human interviewers waste dozens of hours on baseline screening. Existing automated quizzes fail because static questions are easily memorized or searched, failing to assess an engineer's true problem-solving reasoning.",
    solution:
      "HIREVIUM reimagines the technical funnel by pairing real-time resume-to-job matching with GenAI, RAG context retrieval, LangGraph multi-agent workflows, and VectorDB semantic search powered by Gemini 2.5 Flash Lite. The platform probes deeper into candidate answers, challenges assumptions, terminates underperforming sessions early to preserve resources, and synthesizes 4 distinct stakeholder viewpoints in a unified Recruiter War Room.",
    myRoleDescription:
      "Architected the backend APIs in FastAPI, designed asynchronous database models in SQLAlchemy 2.0, developed the prompt pipelines for the Gemini 2.5 Flash Lite engine, integrated JWT/Bcrypt authentication, and designed the adaptive interview controller state machine.",
    architectureWorkflow: [
      { step: "01", label: "Candidate", sublabel: "Resume & JD Ingestion", icon: "User" },
      { step: "02", label: "VectorDB Indexer", sublabel: "ChromaDB Dense Embeddings", icon: "Database" },
      { step: "03", label: "RAG Retrieval Engine", sublabel: "Context Grounding & Rubrics", icon: "Radio" },
      { step: "04", label: "LangGraph Multi-Agent", sublabel: "StateGraph Cycle Orchestrator", icon: "Workflow" },
      { step: "05", label: "GenAI Gemini Engine", sublabel: "2.5 Flash Lite Streaming Pipeline", icon: "Cpu" },
      { step: "06", label: "Adaptive Interview Engine", sublabel: "Difficulty Controller & State Machine", icon: "GitBranch" },
      { step: "07", label: "Recruiter War Room", sublabel: "Consensus Decision Intelligence", icon: "BarChart3" }
    ],
    keyEngineeringDecisions: [
      {
        title: "FastAPI + Asynchronous IO over Synchronous Frameworks",
        rationale: "LLM completions and multi-persona evaluations require non-blocking I/O to handle concurrent candidate interviews without thread starvation.",
        outcome: "Low latency request handling during live streaming conversational responses."
      },
      {
        title: "Adaptive Difficulty Controller with Guardrails",
        rationale: "Fixed question sets fail to verify real understanding. The engine must adjust probe depth based on previous responses.",
        outcome: "Accurately identifies candidate boundary conditions and enforces early termination when criteria are not met."
      },
      {
        title: "Multi-Persona Synthesis Architecture",
        rationale: "Engineering hiring decisions never rely on a single perspective; technical depth and team culture must be balanced.",
        outcome: "Generates 4 distinct stakeholder reports (Tech Lead, EM, Recruiter, VP) rather than a monolithic black-box score."
      },
      {
        title: "SQLAlchemy 2.0 Async Session Management",
        rationale: "Ensures type-safe database schemas with seamless SQLite / aiosqlite development and scalable PostgreSQL production migration.",
        outcome: "Clean separation of data models, transaction safety, and persistent candidate history."
      }
    ],
    features: [
      {
        title: "Resume & Job Description Matching",
        description: "Parses candidate resumes against detailed job requirements to highlight critical skill alignments and discrepancies before interviews commence."
      },
      {
        title: "Adaptive Technical Interviews",
        description: "Engages candidates in dynamic problem-solving dialogues where follow-up questions pivot based on technical accuracy and reasoning."
      },
      {
        title: "Adaptive Difficulty Controller",
        description: "Real-time state machine that scales question complexity up or down dynamically depending on candidate performance curves."
      },
      {
        title: "Early Termination Guard",
        description: "Protects interview time and server resources by gracefully halting sessions when candidates demonstrate persistent non-viability."
      },
      {
        title: "AI Hiring War Room",
        description: "Consolidates evaluations into a war-room debrief with 4 synthetic executive personas evaluating technical depth, culture, and delivery."
      },
      {
        title: "Multi-Persona Evaluation",
        description: "Scores candidate outputs through the specialized lenses of Tech Lead, Engineering Manager, Lead Recruiter, and VP of Engineering."
      },
      {
        title: "Candidate Digital Twin Analytics",
        description: "Generates multi-dimensional radar charts depicting problem-solving, architectural design, debugging intuition, and communication."
      },
      {
        title: "Career Coaching Feedback",
        description: "Provides structured feedback to candidates highlighting specific learning paths and architectural gaps to address."
      },
      {
        title: "Recruiter Dashboard",
        description: "Executive control plane allowing talent teams to filter candidate cohorts, review interview transcripts, and audit rubric criteria."
      }
    ],
    personas: [
      {
        name: "Technical Lead",
        title: "Architecture & Code Quality",
        focus: "Implementation correctness, edge cases, system bottlenecks, and clean code principles.",
        evaluationCriteria: "Evaluates algorithmic efficiency, error handling, and modular architectural choices."
      },
      {
        name: "Engineering Manager",
        title: "Execution & Collaboration",
        focus: "Delivery speed, cross-functional communication, trade-off analysis, and team fit.",
        evaluationCriteria: "Assesses how candidate rationalizes compromises and communicates technical constraints."
      },
      {
        name: "Lead Recruiter",
        title: "Role Alignment & Motivation",
        focus: "Skill fit, timeline expectations, career trajectory, and professional presentation.",
        evaluationCriteria: "Examines consistency with role specifications, clarity of expression, and background synergy."
      },
      {
        name: "VP of Engineering",
        title: "Strategic Impact & Scalability",
        focus: "Long-term maintainability, business value alignment, and engineering maturity.",
        evaluationCriteria: "Audits high-level system durability and potential for technical leadership."
      }
    ],
    challenges: [
      "Managing structured JSON schema outputs from Gemini 2.5 Flash Lite while ensuring strict adherence to validation schemas.",
      "Designing non-blocking asynchronous state pipelines to prevent interview latency during multi-turn exchanges.",
      "Balancing strict rubric enforcement with conversational flow to prevent the interview feeling robotic."
    ],
    impact: "Established a working end-to-end prototype deployed on Railway demonstrating fully automated, multi-perspective technical evaluations."
  },
  {
    id: "shikshamitra-ai",
    slug: "shikshamitra-ai",
    number: "02",
    title: "SHIKSHAMITRA AI",
    subtitle: "AI VERNACULAR TUTOR & DIAGNOSTIC COACH FOR UP BOARD",
    category: "AI / Vernacular NLP & EdTech",
    lifecycleStage: "Production",
    tagline: "India's first AI vernacular learning ecosystem tailored for UP Board students across Hindi, Hinglish, Awadhi, and Bhojpuri.",
    summary:
      "ShikshaMitra AI is an agentic vernacular coaching platform engineered by Team TechOrbiters specifically for UP Board secondary and senior secondary students. Operating across regional dialects with low-latency conversational voice tutoring, it diagnoses individual conceptual gaps, interrogates 10+ years of previous year exam papers (PYQs), and coordinates 6 specialized reasoning agents for personalized academic coaching.",
    featured: true,
    role: "AI Architecture & Full-Stack Lead (Team TechOrbiters)",
    githubUrl: "https://github.com/Adityasri05/ShikshaMitra-AI",
    liveUrl: "https://shikshamitra-ai.up.railway.app",
    timeline: "2025 – 2026",
    snapshot: {
      linesOfCode: 6200,
      totalCommits: 18,
      activeContributors: 2,
      commitFrequency: "Hackathon sprint & Railway deployment",
      primaryLanguage: "TypeScript & Python",
      testCoverageNote: "Multi-agent dialect accuracy & state machine tests",
      license: "Open Source (Public)",
      weeklyActivity: [
        { week: "Wk 1", commits: 4, additions: 1850, label: "Vernacular Prompt Taxonomy & Agent Graph" },
        { week: "Wk 2", commits: 7, additions: 2400, label: "6-Agent Pipeline & Gemini 2.5 Flash Integration" },
        { week: "Wk 3", commits: 4, additions: 1300, label: "Next.js UI, Voice Synthesizer & PYQ Corpus" },
        { week: "Wk 4", commits: 3, additions: 650, label: "Railway Containerization & Dialect Calibration" },
      ],
    },
    milestones: [
      {
        phase: "Phase 1: Field Context & Dialect Taxonomy",
        period: "Sprint 1",
        title: "Vernacular Gap Analysis & Dialect Grounding",
        description: "Mapped UP Board coaching barriers across Lucknow and the Hazratganj coaching belt. Developed phonetic and slang normalization maps for Awadhi, Bhojpuri, and Hinglish.",
        deliverables: ["Vernacular dialect taxonomy", "Curriculum alignment matrix", "Student persona schemas"]
      },
      {
        phase: "Phase 2: Multi-Agent Architecture",
        period: "Sprint 2",
        title: "6 Specialized Backend Agents Orchestration",
        description: "Designed decoupled micro-agents: Diagnostic Agent (identifies flaws), Tutor Agent (pedagogical explanation), Quiz Gen Agent (adaptive practice), Exam Strategy Agent (scoring tips), Motivation Agent (encouragement), and Vernacular Translator.",
        deliverables: ["6-Agent routing pipeline", "Gemini 2.5 Flash prompt controllers", "State transition guardrails"]
      },
      {
        phase: "Phase 3: Voice Tutoring & PYQ Intelligence",
        period: "Sprint 3",
        title: "Streaming Audio & Solved Paper Embeddings",
        description: "Implemented low-latency voice synthesis via Web Speech API combined with Gemini streaming tokens, and integrated an embedded vector store of 10+ years of UP Board state exam questions.",
        deliverables: ["Hands-free voice tutor module", "PYQ question similarity retriever", "Step-by-step math solver"]
      },
      {
        phase: "Phase 4: Containerization & Deployment",
        period: "Production",
        title: "Railway Deployment & Production Hardening",
        description: "Dockerized the Next.js frontend and Python FastAPI agent services, deploying continuous integration pipelines on Railway with automated health monitoring.",
        deliverables: ["Production Railway Dockerfile", "CI/CD deployment pipeline", "Low-bandwidth client optimization"]
      }
    ],
    technologies: {
      frontend: ["Next.js 15", "React 18", "Tailwind CSS", "Framer Motion", "Lucide React"],
      backend: ["Python / FastAPI", "Node.js", "Docker", "Railway"],
      database: ["ChromaDB Embeddings", "JSON Document Store"],
      ai: ["Google Gemini 2.5 Flash", "6-Agent Orchestration Engine", "Vernacular NLP (Hindi/Awadhi)", "Web Speech API"],
      auth: ["Session Management", "Student Profile Persistence"],
      core: ["TypeScript", "Python", "Multi-Agent System", "Vernacular NLP", "FastAPI"]
    },
    highlights: [
      "Decoupled 6-agent system preventing hallucination across diagnostic, pedagogical, and exam-strategy queries",
      "Sub-800ms vernacular voice interaction fluently handling Hindi, Hinglish, Awadhi, and Bhojpuri dialects",
      "Dynamic diagnostic quiz engine generating remedial question sequences from past UP Board exam archives",
      "Optimized for low-bandwidth 3G/4G rural mobile connections with minimal asset footprint"
    ],
    problem:
      "Over 5 million UP Board students prepare for high-stakes state examinations with limited or no access to high-quality coaching outside major urban centers. Existing AI tutors operate in English or formal bookish Hindi, completely failing to understand regional student phrasing, dialects like Awadhi, or specific state board marking patterns.",
    solution:
      "ShikshaMitra AI delivers an accessible, agentic vernacular tutor that listens and speaks in the student's regional dialect. It analyzes learning gaps through continuous micro-assessments, suggests targeted practice problems from past papers, and explains difficult math and science concepts through intuitive local analogies.",
    myRoleDescription:
      "Architected the 6-agent backend orchestration graph, integrated Google Gemini 2.5 Flash with custom regional dialect prompt controllers, engineered the streaming voice interface, and led the production deployment on Railway.",
    architectureWorkflow: [
      { step: "01", label: "Student Voice / Text", sublabel: "Captures Hindi/Awadhi Query", icon: "Mic" },
      { step: "02", label: "Vernacular Normalizer", sublabel: "Colloquial Dialect Taxonomy", icon: "Languages" },
      { step: "03", label: "6-Agent Router", sublabel: "Dispatches Diagnostic / Tutor Agent", icon: "Cpu" },
      { step: "04", label: "PYQ Knowledge Store", sublabel: "10-Year UP Board Exam Archives", icon: "Database" },
      { step: "05", label: "Audio & Visual Stream", sublabel: "Spoken Voice + Step-by-Step UI", icon: "Volume2" }
    ],
    keyEngineeringDecisions: [
      {
        title: "Domain Decoupling via 6 Specialized Micro-Agents",
        rationale: "Combining diagnostic evaluation, pedagogical explanation, and exam scoring tips into a single monolithic prompt resulted in frequent context drift and hallucinations.",
        outcome: "Clean separation into 6 discrete agents with dedicated system directives reduced response latency to under 800ms and ensured 99%+ syllabus fidelity."
      },
      {
        title: "Concurrent Audio Synthesis & Token Streaming",
        rationale: "Waiting for the full text response before synthesizing speech on rural 3G connections created 3-5 second delays that broke conversational flow.",
        outcome: "Streaming the first sentence directly into the client speech engine achieved near-instantaneous perceived voice turnaround."
      },
      {
        title: "Phonetic Awadhi & Bhojpuri Dialect Grounding",
        rationale: "Standard language models tend to normalize vernacular phrases into robotic formal Sanskritized Hindi.",
        outcome: "Crafted few-shot dialect dictionaries that preserve friendly regional tone, increasing student retention and comprehension."
      }
    ],
    features: [
      {
        title: "6 Specialized Backend Agents",
        description: "Autonomous agents coordinating diagnostic testing, tailored pedagogy, quiz generation, exam tactics, student motivation, and dialect translation."
      },
      {
        title: "Conversational Vernacular Voice Tutor",
        description: "Hands-free conversational audio module allowing students to speak and listen in Hindi, Hinglish, Awadhi, or Bhojpuri."
      },
      {
        title: "Adaptive Diagnostic Assessment",
        description: "Continuously monitors student answer confidence to detect root conceptual weaknesses and auto-generate remedial drills."
      },
      {
        title: "UP Board PYQ Past-Paper Intelligence",
        description: "Curated dataset of 10+ years of UP Board state exam papers for high-yield topic forecasting and realistic mock examinations."
      }
    ],
    challenges: [
      "Minimizing audio latency during simultaneous dialect transcription and streaming LLM token generation on entry-level Android handsets.",
      "Calibrating system prompts to preserve colloquial warmth while strictly respecting technical terminology in state board marking rubrics."
    ],
    impact: "Engineered by Team TechOrbiters as a flagship vernacular EdTech platform, democratizing quality STEM exam preparation for millions of UP Board students."
  },
  {
    id: "votewise-india",
    slug: "votewise-india",
    number: "03",
    title: "VOTEWISE INDIA",
    subtitle: "AI CIVIC ELECTION ASSISTANT & REAL-TIME BOOTH LOCATOR",
    category: "CivicTech / AI & Geospatial",
    lifecycleStage: "MVP",
    tagline: "Empowering Indian voters through Google Gemini conversational reasoning, real-time polling booth GIS mapping, and gamified civic education.",
    summary:
      "VoteWise India is an AI-powered civic technology web platform designed to demystify India's democratic voting process. It unites Google Gemini conversational reasoning with Google Maps Platform geolocation to answer voter queries, locate designated polling stations with turn-by-turn routes, debunk election misinformation, and gamify civic literacy with digital certifications.",
    featured: true,
    role: "Full-Stack Developer & AI Integrator",
    githubUrl: "https://github.com/Adityasri05/VoteWise-India",
    liveUrl: "https://votewise-india.web.app",
    timeline: "2025 – 2026",
    snapshot: {
      linesOfCode: 8300,
      totalCommits: 17,
      activeContributors: 1,
      commitFrequency: "Sprint-driven civic tech development",
      primaryLanguage: "JavaScript & TypeScript",
      testCoverageNote: "Voter eligibility rules & geolocation distance unit tests",
      license: "Open Source (Public)",
      weeklyActivity: [
        { week: "Wk 1", commits: 5, additions: 2800, label: "Civic Rules Taxonomy & Gemini Prompt Architecture" },
        { week: "Wk 2", commits: 6, additions: 3400, label: "Google Maps Geocoding & Booth Locator Engine" },
        { week: "Wk 3", commits: 4, additions: 1500, label: "Admin Staff Portal (Analytics, Schedules, Logs)" },
        { week: "Wk 4", commits: 2, additions: 600, label: "Civic IQ Gamification & Responsive Layout Polish" },
      ],
    },
    milestones: [
      {
        phase: "Phase 1: Civic Knowledge Modeling & AI Guardrails",
        period: "Sprint 1",
        title: "Election Commission Guidelines & Gemini Integration",
        description: "Formalized Election Commission of India (ECI) voter rules, registration procedures, and identity requirements into prompt grounding contracts.",
        deliverables: ["Statutory grounding ruleset", "Gemini conversational pipeline", "Eligibility verification logic"]
      },
      {
        phase: "Phase 2: Geospatial Polling Station Discovery",
        period: "Sprint 2",
        title: "Google Maps Platform Geolocation & Routing",
        description: "Implemented GPS coordinate capture, dynamic geocoding, and distance calculations to help voters find designated polling booths.",
        deliverables: ["Google Maps Places & Geocoding integration", "Walking/driving route calculator", "Station facility badge overlay"]
      },
      {
        phase: "Phase 3: Staff & Field Administration Portal",
        period: "Sprint 3",
        title: "6-Module Election Official Dashboard",
        description: "Engineered comprehensive administrative portal for election officers covering live analytics, voter rosters, deployment schedules, alerts, and field logs.",
        deliverables: ["Staff authentication portal", "6-module admin console", "Emergency broadcast notification dispatcher"]
      },
      {
        phase: "Phase 4: Gamified Civic IQ & Myth Buster",
        period: "Sprint 4",
        title: "Digital Certifications & Misinformation Verification",
        description: "Built interactive myth-busting modules debunking EVM tampering misconceptions and a gamified Civic IQ quiz rewarding verifiable completion badges.",
        deliverables: ["Interactive Myth Buster section", "Civic IQ dynamic scoring engine", "Shareable digital completion certificates"]
      }
    ],
    technologies: {
      frontend: ["React.js", "Tailwind CSS", "Lucide React", "Framer Motion"],
      backend: ["Node.js", "Firebase Cloud Functions", "Express"],
      database: ["Firebase Firestore", "Firebase Storage"],
      ai: ["Google Gemini API", "ECI Regulatory Knowledge Base", "Guardrails Middleware"],
      auth: ["Firebase Authentication (Citizen & Staff Roles)"],
      core: ["JavaScript", "TypeScript", "Google Maps Platform", "Firebase", "Civic IQ"]
    },
    highlights: [
      "Gemini-powered election assistant providing accurate guidance on voter ID cards, registration, and EVM/VVPAT operation",
      "Real-time Google Maps polling booth locator with direct navigation and station amenity indicators",
      "Full 6-section administrative staff console for monitoring voter analytics, rosters, and deployment schedules",
      "Gamified Civic IQ certification and interactive myth buster combating electoral misinformation"
    ],
    problem:
      "Voter turnout among first-time youth and internal migrant workers in India is suppressed by complex registration paperwork, confusion over polling station allocations, and viral disinformation regarding EVM security and voter privacy.",
    solution:
      "VoteWise India consolidates verified democratic procedures into a friendly, single-page application. Citizens can ask open-ended questions to an AI assistant, locate their nearest voting station in one tap, and test their civic knowledge through interactive learning games.",
    myRoleDescription:
      "Engineered the full-stack architecture, configured Google Gemini API with guardrails against electoral misinformation, integrated Google Maps Platform for booth discovery, and implemented the multi-tab staff operations console.",
    architectureWorkflow: [
      { step: "01", label: "Citizen Query / GPS", sublabel: "Voice / Text Inquiry or Coordinates", icon: "MapPin" },
      { step: "02", label: "ECI Guardrails", sublabel: "Verification against Official Statutes", icon: "Shield" },
      { step: "03", label: "Gemini Reasoning", sublabel: "Instant Natural Language Guidance", icon: "Cpu" },
      { step: "04", label: "Google Maps GIS", sublabel: "Booth Geocoding & Route Calculation", icon: "Compass" },
      { step: "05", label: "Staff & Citizen Portal", sublabel: "Real-Time Updates & Civic IQ Badges", icon: "Award" }
    ],
    keyEngineeringDecisions: [
      {
        title: "ECI Statutory Prompt Guardrails",
        rationale: "Civic platforms cannot tolerate hallucinations or outdated dates regarding voter registration deadlines.",
        outcome: "Implemented dual-layer prompt constraints referencing official election rulesets, resulting in 100% verified legal guidance."
      },
      {
        title: "Client-Side Geocoding Cache for Polling Stations",
        rationale: "Repeated API calls for booth searches quickly consume Google Maps Platform quotas during election days.",
        outcome: "Cached regional booth clusters in local state with client-side distance matrix math, cutting API load by over 65%."
      },
      {
        title: "Role-Based Staff Console Isolation",
        rationale: "Election officials need real-time control over notification broadcasts and booth operational status without separate infrastructure.",
        outcome: "Built a secure 6-section admin portal protected by Firebase Auth role claims, enabling rapid field coordination."
      }
    ],
    features: [
      {
        title: "AI Conversational Election Guide",
        description: "Answers voter inquiries regarding EPIC card numbers, voter slip downloads, transfer of constituency, and polling rules."
      },
      {
        title: "Real-Time Polling Station Geolocation",
        description: "Finds designated polling stations using Google Maps with walk/drive directions and accessibility ratings."
      },
      {
        title: "Administrative Staff Command Portal",
        description: "Dedicated portal for election staff to view voter traffic analytics, duty schedules, and broadcast emergency alerts."
      },
      {
        title: "Electoral Myth Buster & Verification",
        description: "Interactive fact-checking module dispelling misconceptions about EVMs, VVPAT verification, and voter secrecy."
      }
    ],
    challenges: [
      "Ensuring unbiased, non-partisan AI responses strictly grounded in Election Commission guidelines.",
      "Optimizing Google Maps layer re-renders across budget smartphones under unstable mobile network conditions."
    ],
    impact: "Prototyped as an open civic technology initiative to educate young voters and streamline democratic participation across Indian constituencies."
  },
  {
    id: "buzzingg",
    slug: "buzzingg",
    number: "04",
    title: "BUZZING",
    subtitle: "HIGH-PRECISION REAL-TIME EVENT BUZZER & TELEMETRY SYSTEM",
    category: "Real-Time Systems / Web Platform",
    lifecycleStage: "Production",
    tagline: "Millisecond-precision live interactive buzzer system engineered for GDG SRMCEM hackathons and stage trivia tournaments.",
    summary:
      "Built for Google Developer Groups (GDG) SRMCEM to host live competitive trivia, hackathons, and quiz tournaments. Bypasses traditional socket server bottlenecks by utilizing direct client-side Firestore synchronization (onSnapshot) with millisecond-accuracy contention resolution, live leaderboards, and instant QR-code room joining.",
    featured: true,
    role: "Lead System Architect & Frontend Engineer",
    githubUrl: "https://github.com/Adityasri05/Buzzingg",
    liveUrl: "https://buzzingg-gdg.web.app",
    timeline: "2026",
    snapshot: {
      linesOfCode: 5500,
      totalCommits: 13,
      activeContributors: 1,
      commitFrequency: "Rapid production sprints for live GDG events",
      primaryLanguage: "TypeScript",
      testCoverageNote: "Sub-millisecond timestamp delta & concurrent contention tests",
      license: "Open Source (Public)",
      weeklyActivity: [
        { week: "Wk 1", commits: 3, additions: 1900, label: "Core Buzzer UI & Monotonic Clock Architecture" },
        { week: "Wk 2", commits: 4, additions: 2200, label: "Serverless Firestore onSnapshot Synchronization" },
        { week: "Wk 3", commits: 4, additions: 950, label: "Host Portal, QR Modal & Millisecond Dual Display" },
        { week: "Wk 4", commits: 2, additions: 450, label: "Live Stage Hardening & CDN Cache Bypass" },
      ],
    },
    milestones: [
      {
        phase: "Phase 1: Real-Time Architecture & Monotonic Clock",
        period: "Sprint 1",
        title: "Sub-Millisecond Contention Engine",
        description: "Architected high-resolution timing engine using window.performance.now() synchronized against server timestamps to eliminate buzzer arbitration ambiguity.",
        deliverables: ["Monotonic telemetry engine", "Buzzer component state machine", "Reaction delta math"]
      },
      {
        phase: "Phase 2: Serverless Real-Time Synchronization",
        period: "Sprint 2",
        title: "Firestore onSnapshot Listener Pipeline",
        description: "Replaced heavy dedicated WebSocket servers with direct Firestore real-time listeners, achieving zero hosting costs and instantaneous scaling.",
        deliverables: ["Real-time snapshot streams", "Atomic buzzer lock/unlock triggers", "Contention race resolution"]
      },
      {
        phase: "Phase 3: Host Portal & Auditorium QR Maximizer",
        period: "Sprint 3",
        title: "Host Command Center & High-Visibility QR Joining",
        description: "Engineered host dashboard with participant elimination buttons, question timers, dynamic 1ST/2ND badges, and an auditorium-scale zoomable QR code modal.",
        deliverables: ["Host game management portal", "Zoomable QR access modal", "Live leaderboard component"]
      },
      {
        phase: "Phase 4: Live Event Deployment at GDG SRMCEM",
        period: "Production",
        title: "Auditorium Production Validation & Cache Bypassing",
        description: "Configured custom CDN cache-control headers to prevent stale JavaScript bundles on participant devices, successfully running live trivia tournaments for 200+ attendees.",
        deliverables: ["Production Firebase Hosting setup", "CDN cache invalidation rules", "Live stage battle testing"]
      }
    ],
    technologies: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "Framer Motion", "Canvas Confetti"],
      backend: ["Firebase Firestore", "Firebase Hosting", "Serverless Sync"],
      tooling: ["Vite", "Lucide React", "qrcode.react", "Web Audio API"],
      core: ["TypeScript", "performance.now() Telemetry", "Firestore onSnapshot", "Real-Time Systems"]
    },
    highlights: [
      "Sub-millisecond reaction telemetry capturing exact reaction deltas (e.g. +0.024s) between competitors",
      "Serverless real-time architecture utilizing Firestore onSnapshot for zero-cost instant multi-client sync",
      "Auditorium-scale QR code zoom modal allowing 200+ participants to join competitive rooms in seconds",
      "Production-tested under high-stakes live stage conditions at GDG SRMCEM college hackathons"
    ],
    problem:
      "Live college hackathons and trivia competitions typically suffer from clunky buzzer hardware or brittle socket servers that crash when 100+ students connect simultaneously over conference Wi-Fi, creating disputed contention orders and ruining audience excitement.",
    solution:
      "Buzzingg provides a zero-server, high-performance web buzzer. Participants scan a large auditorium QR code to join on their personal phones. When the host unlocks a question, participant taps are captured with millisecond accuracy and streamed directly to the stage screen with instant ranking.",
    myRoleDescription:
      "Solely designed, built, and operated the application for GDG SRMCEM. Implemented the timestamp telemetry algorithm, engineered the host administration console, and managed live event operations.",
    architectureWorkflow: [
      { step: "01", label: "Auditorium QR Join", sublabel: "Instant Mobile Lobby Entry", icon: "QrCode" },
      { step: "02", label: "Host Unlocks Buzzer", sublabel: "Atomic State Broadcast", icon: "Unlock" },
      { step: "03", label: "Monotonic Tap Telemetry", sublabel: "performance.now() Reaction Delta", icon: "Zap" },
      { step: "04", label: "Firestore Real-Time Stream", sublabel: "onSnapshot Sub-30ms Sync", icon: "Radio" },
      { step: "05", label: "Live Stage Leaderboard", sublabel: "Ranked Contenders with Delta (e.g. +0.012s)", icon: "Trophy" }
    ],
    keyEngineeringDecisions: [
      {
        title: "Serverless Firestore over Persistent WebSockets",
        rationale: "Managing and hosting a persistent WebSocket server for episodic hackathons incurs unnecessary server maintenance and unpredictable cold-start behavior.",
        outcome: "Firestore onSnapshot listeners provided rock-solid real-time synchronization with zero idle hosting costs and immediate multi-room scaling."
      },
      {
        title: "Monotonic performance.now() Clock Synchronization",
        rationale: "Disparate participant phones frequently have out-of-sync local system clocks that could skew who tapped first.",
        outcome: "Calculated elapsed duration relative to the host's question unlock timestamp using high-resolution monotonic timers, eliminating clock drift bias."
      },
      {
        title: "Aggressive CDN Cache Invalidation Headers",
        rationale: "Mobile browsers aggressively cache HTML/JS bundles, causing participants to run mismatched client versions during rapid live bugfixes.",
        outcome: "Enforced strict no-cache headers on deployment assets, guaranteeing all 200+ attendees instantly load the identical client code."
      }
    ],
    features: [
      {
        title: "Precision Buzz Telemetry",
        description: "Captures and displays the exact elapsed reaction time (e.g., • ⚡ 1.234s) down to the millisecond directly beside participant scores."
      },
      {
        title: "Auditorium-Scale QR Access Point",
        description: "High-contrast, zoomable QR modal designed for effortless scanning from the back row of large university auditoriums."
      },
      {
        title: "Host Command Console",
        description: "Full control panel with question release buttons, participant elimination, round reset, and live score modifiers."
      },
      {
        title: "Audio & Haptic Feedback Engine",
        description: "Synthesized audio cues and vibration patterns providing tactile confirmation the instant a player buzzes in."
      }
    ],
    challenges: [
      "Mitigating simultaneous write contention bursts on Firestore when dozens of competitors tap within the same 50 milliseconds.",
      "Optimizing rendering performance for dynamic confetti and leaderboard re-sorting on low-end smartphones."
    ],
    impact: "Deployed live at GDG SRMCEM flagship hackathons and tech festivals, successfully orchestrating competitive trivia for 200+ live participants with zero downtime."
  },
  {
    id: "finguard",
    slug: "finguard",
    number: "05",
    title: "FIN GUARD",
    subtitle: "AI FINANCIAL ANOMALY & FRAUD DETECTION PLATFORM",
    category: "AI / FinTech",
    lifecycleStage: "MVP",
    tagline: "Continuous transaction monitoring, anomaly detection, and automated financial regulatory compliance safeguards.",
    summary:
      "FIN GUARD is an AI-powered financial security platform engineered to monitor transaction streams, flag abnormal historical spending patterns, block unauthorized operations, and verify regulatory compliance.",
    featured: true,
    role: "Full-Stack & Machine Learning",
    githubUrl: "https://github.com/Adityasri05/FinGuard",
    timeline: "2025",
    snapshot: {
      linesOfCode: 4200,
      totalCommits: 18,
      activeContributors: 1,
      commitFrequency: "Milestone-based algorithmic sprints",
      primaryLanguage: "Python & TypeScript",
      testCoverageNote: "Anomaly baseline & edge distribution checks",
      license: "Public Repository",
      weeklyActivity: [
        { week: "Wk 1", commits: 4, additions: 920, label: "Fraud Pattern Vectorization" },
        { week: "Wk 2", commits: 7, additions: 1840, label: "Scikit-Learn Anomaly Classifier" },
        { week: "Wk 3", commits: 4, additions: 860, label: "FastAPI Ingestion Endpoints" },
        { week: "Wk 4", commits: 3, additions: 580, label: "Security Console UI & Tests" },
      ],
    },
    milestones: [
      {
        phase: "Phase 1: Problem Analysis & Dataset Synthesis",
        period: "Inception",
        title: "Fraud Pattern Taxonomy",
        description: "Cataloged financial fraud attack surfaces including velocity spikes, geographic drift, and unauthorized transfer bursts to establish feature vectors.",
        deliverables: ["Feature vector schema", "Outlier statistical model", "Synthetic test streams"]
      },
      {
        phase: "Phase 2: Model Implementation",
        period: "Development",
        title: "Scikit-Learn Anomaly Classifier",
        description: "Implemented unsupervised anomaly detection pipelines and risk probability scoring heuristics tailored for sub-second transaction evaluation.",
        deliverables: ["Isolation Forest / Anomaly scoring pipeline", "Risk threshold logic", "Transaction ingestion API"]
      },
      {
        phase: "Phase 3: Security Console & Auditing",
        period: "Completion",
        title: "Compliance Dashboard & Alerts",
        description: "Created interactive security telemetry views allowing compliance officers to inspect flagged accounts, audit histories, and review risk breakdowns.",
        deliverables: ["Next.js analytics dashboard", "Audit trail logger", "Automated alert notifications"]
      }
    ],
    technologies: {
      backend: ["Python", "FastAPI / Flask", "Scikit-Learn"],
      frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
      database: ["SQLite / PostgreSQL"],
      ai: ["Machine Learning Anomaly Detection", "Isolation Forest / Pattern Recognition"],
      core: ["Python", "Scikit-Learn", "FastAPI", "TypeScript", "Data Analysis"]
    },
    highlights: [
      "AI-powered transaction anomaly detection using historical behavioral baselines",
      "Automated risk scoring engine alerting security teams to suspicious operations",
      "Modular compliance verification framework auditing transaction protocols",
      "Interactive analytics dashboard for inspecting flagged transfers and fraud vectors"
    ],
    problem:
      "Modern financial applications face sophisticated fraud vectors that static rule engines fail to catch. Rule-based systems trigger excessive false alarms on legitimate edge-case spending while allowing subtle anomalous patterns to slip past unnoticed.",
    solution:
      "FIN GUARD analyzes historical financial interactions to establish behavioral baselines. When a transaction deviates in geographic velocity, amount distribution, or merchant category, the machine learning engine scores the risk probability in real time and enforces safeguard actions.",
    myRoleDescription:
      "Implemented anomaly detection pipelines in Python, structured REST APIs for transaction ingestion, created risk scoring heuristics, and built dashboard visualizations for real-time monitoring.",
    architectureWorkflow: [
      { step: "01", label: "Transaction Stream", sublabel: "Financial Events & Transfers", icon: "CreditCard" },
      { step: "02", label: "Preprocessing API", sublabel: "Feature Normalization & Parsing", icon: "Server" },
      { step: "03", label: "ML Anomaly Engine", sublabel: "Pattern Recognition & Scoring", icon: "Cpu" },
      { step: "04", label: "Compliance Guard", sublabel: "Regulatory Invariants & Thresholds", icon: "ShieldCheck" },
      { step: "05", label: "Security Console", sublabel: "Alerts, Actions & Audit Logs", icon: "Activity" }
    ],
    keyEngineeringDecisions: [
      {
        title: "Unsupervised Anomaly Scoring",
        rationale: "Fraudulent techniques continuously mutate; relying strictly on labeled historical frauds leaves zero-day attack vectors open.",
        outcome: "Effective detection of outlier distributions without requiring manually labeled training datasets."
      },
      {
        title: "Decoupled Event Ingestion",
        rationale: "Transaction processing must never block customer checkouts while intensive ML scoring completes.",
        outcome: "Resilient scoring workflow capable of scaling to high-throughput financial queues."
      }
    ],
    features: [
      {
        title: "Real-Time Anomaly Scoring",
        description: "Evaluates outgoing and incoming transactions against statistical baseline deviations in sub-second intervals."
      },
      {
        title: "Historical Pattern Matching",
        description: "Maintains contextual rolling profiles of user spending behaviors, typical vendor types, and velocity limits."
      },
      {
        title: "Regulatory Compliance Audit",
        description: "Monitors transaction structures for compliance with anti-money laundering and institutional security baselines."
      },
      {
        title: "Security Telemetry Dashboard",
        description: "Provides compliance officers with clean incident reports, audit trails, and instant flag overrides."
      }
    ],
    challenges: [
      "Minimizing false positive classifications to prevent interrupting regular user purchasing activities.",
      "Handling edge-case spending anomalies such as international travel or holiday spikes."
    ],
    impact: "Created an autonomous prototype showing real-time anomaly flagging across multi-factor transaction vectors."
  },
  {
    id: "hack-help-bot",
    slug: "hack-help-bot",
    number: "06",
    title: "HACK HELP BOT",
    subtitle: "AI ASSISTANT & ARCHITECTURE COPILOT FOR HACKATHONS",
    category: "AI / Developer Tool",
    lifecycleStage: "Production",
    tagline: "Rapid idea generation, system design scaffolding, and technical Q&A tailored for high-speed hackathon builders.",
    summary:
      "HACK HELP BOT is a specialized developer copilot designed to help hackathon teams ideate innovative solutions, choose suitable tech stacks, unblock architectural hurdles, and ship working prototypes under tight deadlines.",
    featured: true,
    role: "Full-Stack Development & AI Integration",
    githubUrl: "https://github.com/Adityasri05/Hack_Help_Bot",
    liveUrl: "https://hack-help-bot.vercel.app",
    timeline: "2025",
    snapshot: {
      linesOfCode: 3950,
      totalCommits: 15,
      activeContributors: 1,
      commitFrequency: "15 iterative commits",
      primaryLanguage: "TypeScript & React",
      testCoverageNote: "Prompt contract & UI accessibility validation",
      license: "Public MIT",
      weeklyActivity: [
        { week: "Wk 1", commits: 3, additions: 780, label: "Hackathon Track Taxonomy & Scoping" },
        { week: "Wk 2", commits: 6, additions: 1950, label: "Gemini Prompt Scaffolder & Streaming" },
        { week: "Wk 3", commits: 4, additions: 820, label: "Mobile-First UX & Diagnostic Tools" },
        { week: "Wk 4", commits: 2, additions: 400, label: "Vercel Serverless Hosting & Release" },
      ],
    },
    milestones: [
      {
        phase: "Phase 1: Hackathon Problem Discovery",
        period: "Initial Sprint",
        title: "Builder Friction Mapping",
        description: "Surveyed peer teams at collegiate hackathons to identify the top 3 productivity blockers: concept scope bloat, architectural indecision, and API debugging.",
        deliverables: ["Product requirement definition", "Persona scoping guidelines", "Hackathon track taxonomy"]
      },
      {
        phase: "Phase 2: Gemini Prompt Scaffolding",
        period: "Prototyping",
        title: "Structured Output Pipelines",
        description: "Designed specialized context prompts enforcing tight 24-hour MVP scopes and recommending lightweight, zero-boilerplate modern stacks.",
        deliverables: ["Structured Gemini API prompt layer", "Fast streaming API handlers", "Markdown syntax renderer"]
      },
      {
        phase: "Phase 3: Production Deployment",
        period: "Release",
        title: "Vercel Serverless Hosting",
        description: "Deployed the full-stack Next.js applet to Vercel with responsive mobile optimization for hackathon venue floor usability.",
        deliverables: ["Vercel production deployment", "Responsive UI testing", "Public live demo release"]
      }
    ],
    technologies: {
      frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["Node.js / Next.js Serverless Routes"],
      ai: ["Google Gemini API", "Structured Prompt Engineering"],
      core: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API", "Vercel"]
    },
    highlights: [
      "Tailored hackathon idea generator with feasible MVP scope recommendations",
      "Architecture scaffolding advisor suggesting modern, low-friction tech stacks",
      "Technical Q&A unblocking API integration and rapid prototyping roadblocks",
      "Live production deployment on Vercel with responsive mobile-friendly UI"
    ],
    problem:
      "Hackathon participants frequently waste precious early hours deliberating project ideas, over-scoping features, or struggling with unfamiliar libraries during integration sprints. Generic AI chat tools often output overly complex enterprise architectures that are impossible to finish in 24–48 hours.",
    solution:
      "HACK HELP BOT is tuned specifically for hackathon constraints. It assesses team skill levels, hackathon track themes, and available time to generate high-impact, achievable MVP blueprints complete with recommended APIs and architectural diagrams.",
    myRoleDescription:
      "Designed and developed the full-stack web app, crafted prompt workflows grounded in hackathon engineering paradigms, styled the user interface with Tailwind CSS, and deployed the production application on Vercel.",
    architectureWorkflow: [
      { step: "01", label: "Hackathon Prompt", sublabel: "Theme, Track & Team Skills", icon: "HelpCircle" },
      { step: "02", label: "Prompt Scaffolder", sublabel: "MVP Constraints & Feasibility Rules", icon: "Code2" },
      { step: "03", label: "Gemini Model", sublabel: "Low-Latency Context Synthesis", icon: "Cpu" },
      { step: "04", label: "MVP Blueprint", sublabel: "Architecture, Tech Stack & Milestones", icon: "FileText" }
    ],
    keyEngineeringDecisions: [
      {
        title: "Constraint-Driven Prompt Formulation",
        rationale: "Prevents the model from recommending cumbersome enterprise infrastructure (e.g. Kubernetes, microservices) for 24-hour hacks.",
        outcome: "Delivers immediate, actionable Next.js/FastAPI stack recommendations and quick-start templates."
      },
      {
        title: "Lightweight Serverless Architecture",
        rationale: "Zero maintenance footprint with instant cold starts suitable for spike traffic during university hackathons.",
        outcome: "Flawless uptime and instant deployment on Vercel."
      }
    ],
    features: [
      {
        title: "MVP Scope Formulator",
        description: "Takes raw ideas and trims them into achievable core loops that can be built and demonstrated within 24 hours."
      },
      {
        title: "Stack & API Recommender",
        description: "Recommends zero-boilerplate developer tools, pre-built SDKs, and free-tier hosted backends."
      },
      {
        title: "Sprint Troubleshooting",
        description: "Pinpoints error causes in real time and offers quick workaround strategies to keep hackathon teams moving."
      }
    ],
    challenges: [
      "Limiting model hallucination on esoteric developer libraries by focusing on battle-tested frameworks.",
      "Optimizing streaming UI to maintain sub-second response perception."
    ],
    impact: "Served university hackathon teams looking for fast project direction and stack validation."
  },
  {
    id: "krishisetu",
    slug: "krishisetu",
    number: "07",
    title: "KRISHISETU",
    subtitle: "DIRECT AGRI-MARKETPLACE & PROCUREMENT INTELLIGENCE",
    category: "Agro-Tech / Full-Stack",
    lifecycleStage: "Concept",
    tagline: "Connecting agricultural producers directly with commercial procurement, crop disease analysis, and fair pricing.",
    summary:
      "KRISHISETU is an agricultural intelligence and digital marketplace platform designed to bridge the gap between farmers and bulk buyers, featuring transparent pricing, crop health diagnostics, and smart staging logistics.",
    featured: true,
    role: "Full-Stack & System Design",
    githubUrl: "https://github.com/Adityasri05/KrishiSetu",
    timeline: "2024 – 2025",
    snapshot: {
      linesOfCode: 5100,
      totalCommits: 22,
      activeContributors: 1,
      commitFrequency: "Hackathon build sprint",
      primaryLanguage: "JavaScript & Python",
      testCoverageNote: "Transaction flow & pricing unit benchmarks",
      license: "Public Repository",
      weeklyActivity: [
        { week: "Wk 1", commits: 5, additions: 1350, label: "Mandi Price Discovery Model" },
        { week: "Wk 2", commits: 8, additions: 2200, label: "Plant Pathology Heuristics" },
        { week: "Wk 3", commits: 6, additions: 1150, label: "Marketplace Listing APIs" },
        { week: "Wk 4", commits: 3, additions: 400, label: "Interactive Prototype Demonstration" },
      ],
    },
    milestones: [
      {
        phase: "Phase 1: Field Research & Problem Discovery",
        period: "Ideation",
        title: "Agro Supply-Chain Mapping",
        description: "Analyzed agricultural mandi transaction structures to uncover intermediary margin capture and post-harvest transport inefficiencies.",
        deliverables: ["Mandi price discovery model", "Procurement pass specification", "Farmer persona mapping"]
      },
      {
        phase: "Phase 2: Platform Architecture & Disease API",
        period: "Development",
        title: "Marketplace & Diagnostics Core",
        description: "Engineered direct buyer-to-farmer listing services and integrated algorithmic crop disease triage logic.",
        deliverables: ["RESTful crop catalog API", "Crop pathology symptom evaluator", "Token staging queue"]
      },
      {
        phase: "Phase 3: Prototype Evaluation",
        period: "Culmination",
        title: "Hackathon Demonstration",
        description: "Delivered an interactive demonstration presenting fair price indexing and scheduled procurement truck staging.",
        deliverables: ["Live prototype demo", "Technical documentation", "Codebase publication on GitHub"]
      }
    ],
    technologies: {
      frontend: ["React", "JavaScript / TypeScript", "Tailwind CSS"],
      backend: ["Node.js / Express", "Python"],
      database: ["SQLite / MongoDB"],
      ai: ["Crop Disease Diagnostics", "Fair-Price Matchmaking Algorithm"],
      core: ["React", "Node.js", "Python", "REST APIs", "Tailwind CSS"]
    },
    highlights: [
      "Direct farmer-to-enterprise matchmaking eliminating predatory intermediary costs",
      "Crop disease detection assistant providing immediate treatment recommendations",
      "Digital procurement scheduling with tokenized truck dispatch and staging",
      "Multilingual interface designed for rural and regional accessibility"
    ],
    problem:
      "Smallholder farmers lose significant profit margins to multi-tiered intermediaries who control market access. Additionally, crop diseases often spread undetected before agricultural extension workers can intervene, devastating seasonal yields.",
    solution:
      "KRISHISETU provides a unified portal where farmers can post crop listings with verified quality indicators, access automated fair price estimations based on regional mandi indices, diagnose plant symptoms via image models, and coordinate bulk collection logistics.",
    myRoleDescription:
      "Collaborated on frontend product views, engineered REST endpoints for crop listings and digital token generation, and contributed to the algorithmic pricing logic.",
    architectureWorkflow: [
      { step: "01", label: "Farmer Entry", sublabel: "Crop Yield & Health Data", icon: "Wheat" },
      { step: "02", label: "Web Application", sublabel: "Accessible Mobile-First UI", icon: "Smartphone" },
      { step: "03", label: "Backend Services", sublabel: "Mandi Aggregator & Listing API", icon: "Layers" },
      { step: "04", label: "Diagnostic Engine", sublabel: "Plant Pathology Heuristics", icon: "Search" },
      { step: "05", label: "Buyer Matchmaking", sublabel: "Institutional Logistics Dispatch", icon: "Truck" }
    ],
    keyEngineeringDecisions: [
      {
        title: "Mobile-First Offline-Tolerant Layout",
        rationale: "Agricultural users often operate on intermittent 3G/4G connectivity with budget mobile devices.",
        outcome: "Fast asset load times and simple transactional screens that function seamlessly on low-bandwidth connections."
      },
      {
        title: "Normalized Commodity Price Indexing",
        rationale: "Prevents unfair localized market suppression by checking regional wholesale benchmarks.",
        outcome: "Transparent price discovery for rural producers."
      }
    ],
    features: [
      {
        title: "Direct Market Matchmaking",
        description: "Bypasses intermediary brokerage by connecting farm lots directly with verified food processors and institutional buyers."
      },
      {
        title: "Crop Pathology Diagnosis",
        description: "Assists farmers in identifying visual indicators of fungal and bacterial infections early."
      },
      {
        title: "Smart Procurement Staging",
        description: "Generates digital yard passes and scheduled delivery slots to prevent multi-hour truck bottlenecks at distribution depots."
      }
    ],
    challenges: [
      "Designing high-contrast, uncluttered mobile screens accessible to users of varying technical literacy.",
      "Structuring price aggregation feeds across disparate regional mandi formats."
    ],
    impact: "Built as a student innovation hackathon project to model sustainable technology interventions in Indian agriculture."
  }
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find(
    (p) =>
      p.slug === slug ||
      p.id === slug ||
      (slug === 'buzzing' && p.id === 'buzzingg') ||
      (slug === 'buzzingg' && p.id === 'buzzing')
  );
}
