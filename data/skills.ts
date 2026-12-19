export interface SkillCategory {
  id: string;
  category: string;
  subtitle: string;
  description: string;
  featured?: boolean;
  skills: Array<{
    name: string;
    level?: string;
    context: string;
    tools?: string[];
  }>;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    category: "LANGUAGES",
    subtitle: "Core syntax & programmatic problem solving",
    description: "Strong object-oriented fundamentals, script automation, and typed systems.",
    skills: [
      {
        name: "Java",
        level: "Primary DSA",
        context: "Data structures, OOP, competitive problem solving (60+ LeetCode problems)",
        tools: ["Java 17+", "Collections", "OOP", "Algorithm Optimization"]
      },
      {
        name: "Python",
        level: "Core AI & Backend",
        context: "FastAPI services, asynchronous event loops, Google GenAI SDK orchestration, data transformations",
        tools: ["Python 3.11+", "AsyncIO", "Google GenAI SDK", "Pydantic"]
      },
      {
        name: "TypeScript",
        level: "Full-Stack",
        context: "End-to-end type safety, Next.js application logic, React component state contracts",
        tools: ["TypeScript 5", "Strict Mode", "Generics", "Type Inference"]
      },
      {
        name: "JavaScript",
        level: "Web Standard",
        context: "Modern ES6+, DOM manipulation, asynchronous promises, browser APIs"
      },
      {
        name: "C/C++",
        level: "Foundational",
        context: "Computer science memory concepts, algorithms, academic foundations"
      }
    ]
  },
  {
    id: "frontend",
    category: "FRONTEND",
    subtitle: "Modern, responsive, and accessible interfaces",
    description: "Building fast, high-conversion, and editorial user interfaces.",
    skills: [
      {
        name: "Next.js",
        level: "Production 16",
        context: "App Router, Server Components, API routes, SEO & edge optimization",
        tools: ["Next.js 16", "App Router", "Server Actions", "Edge Runtime"]
      },
      {
        name: "React",
        level: "Production",
        context: "Component lifecycle, custom hooks, virtual DOM performance, client state",
        tools: ["React 19", "Custom Hooks", "Context", "Suspense"]
      },
      {
        name: "Tailwind CSS",
        level: "Styling System",
        context: "Utility-first CSS, custom design tokens, responsive breakpoints, zero-slop UI",
        tools: ["Tailwind v4", "Fluid Typography", "Responsive Breakpoints"]
      },
      {
        name: "TypeScript",
        level: "Strict UI",
        context: "Interfaces, generics, type-safe API responses and UI component contracts"
      }
    ]
  },
  {
    id: "backend",
    category: "BACKEND",
    subtitle: "Resilient server architecture & distributed APIs",
    description: "Engineering asynchronous micro-services, RESTful endpoints, and business logic.",
    skills: [
      {
        name: "FastAPI",
        level: "Asynchronous & ML",
        context: "Pydantic validation, AsyncIO event loops, streaming AI endpoints, high-performance Python services",
        tools: ["FastAPI", "AsyncIO", "Pydantic v2", "Uvicorn"]
      },
      {
        name: "Node.js",
        level: "Runtime",
        context: "Serverless functions, API handlers, event-driven backends, Next.js routes"
      },
      {
        name: "REST APIs",
        level: "Design Protocol",
        context: "Resource-oriented routing, HTTP status codes, structured JSON error payloads"
      }
    ]
  },
  {
    id: "ai-ml",
    category: "AI / ML & INTELLIGENT SYSTEMS",
    subtitle: "GenAI, RAG, LangGraph, VectorDB & Autonomous Pipelines",
    description: "Production implementation of generative models, RAG retrieval pipelines, LangGraph state machines, and VectorDB indexing.",
    featured: true,
    skills: [
      {
        name: "GenAI (Generative AI)",
        level: "Gemini 2.5 & Google GenAI SDK",
        context: "Production GenAI integration using official @google/genai TypeScript & Python SDKs, Gemini 2.5 Flash Lite, multi-turn dialogue, streaming tokens, and Pydantic structured output validation.",
        tools: ["GenAI", "Gemini 2.5 Flash Lite", "@google/genai SDK", "Structured JSON Schemas", "Streaming Completions"]
      },
      {
        name: "RAG (Retrieval-Augmented Generation)",
        level: "Hybrid Search & Context Grounding",
        context: "Architecting end-to-end RAG pipelines with semantic document chunking, dense embedding generation, vector similarity reranking, and dynamic prompt context injection to eliminate hallucinations.",
        tools: ["RAG Architecture", "Semantic Chunking", "Context Injection", "Hybrid Retrieval", "Embedding Models"]
      },
      {
        name: "LangGraph",
        level: "Multi-Agent Graph Orchestration",
        context: "Stateful multi-agent workflows using LangGraph StateGraph, conditional cycle routing between evaluator personas (Tech Lead, EM, Recruiter, VP), memory checkpoints, and human-in-the-loop validation.",
        tools: ["LangGraph", "StateGraph Workflows", "Multi-Agent Routing", "State Persistence", "Conditional Edges"]
      },
      {
        name: "VectorDB (Vector Databases)",
        level: "ChromaDB, Pinecone & FAISS",
        context: "High-dimensional vector storage, dense embedding indexing, cosine similarity ranking, metadata filtering, and semantic candidate-to-job matching pipelines.",
        tools: ["VectorDB", "ChromaDB", "Pinecone", "FAISS", "Cosine Similarity", "Dense Indexing"]
      },
      {
        name: "Prompt Engineering",
        level: "System & Few-Shot Design",
        context: "Role-conditioned system instructions, dynamic evaluation rubrics, chain-of-thought probe formatting, and anti-hallucination constraint boundaries.",
        tools: ["Role-Conditioned Prompts", "Few-Shot Rubrics", "Chain-of-Thought", "Grounding Guardrails"]
      },
      {
        name: "Adaptive Interview Logic",
        level: "Dynamic State Machine",
        context: "Algorithmic difficulty scaling engine adjusting question complexity in real-time based on candidate performance, response depth, and automated early-cutoff criteria.",
        tools: ["Dynamic Complexity Scaling", "State Machine Transitions", "Early Cutoff Heuristics", "Depth Scoring"]
      }
    ]
  },
  {
    id: "database",
    category: "DATABASE",
    subtitle: "Persistent storage, schemas & data integrity",
    description: "Relational data modeling, query optimization, and async ORMs.",
    skills: [
      {
        name: "SQL",
        level: "Relational Queries",
        context: "Joins, aggregations, indexing, schema design, transactional integrity",
        tools: ["PostgreSQL", "Relational Schemas", "Indexing", "ACID"]
      },
      {
        name: "SQLAlchemy",
        level: "Async 2.0 ORM",
        context: "Type-annotated models, async sessions, declarative mapping, migrations",
        tools: ["SQLAlchemy 2.0", "Async Sessions", "Alembic Migrations"]
      },
      {
        name: "SQLite",
        level: "Embedded Engine",
        context: "Local prototyping, low-overhead persistence, file-based ACID storage"
      }
    ]
  },
  {
    id: "engineering",
    category: "ENGINEERING",
    subtitle: "SDLC hygiene, security & architecture",
    description: "Professional practices that ensure software stability and team scalability.",
    skills: [
      {
        name: "System Design",
        level: "Architecture",
        context: "Separation of concerns, state machines, decoupled service communication",
        tools: ["State Machines", "Decoupled Services", "API Contracts"]
      },
      {
        name: "Authentication",
        level: "Security",
        context: "JWT tokens, Bcrypt password hashing, session guards, protected endpoints",
        tools: ["JWT", "Bcrypt", "Auth Middleware"]
      },
      {
        name: "Git & GitHub",
        level: "Version Control",
        context: "Branch management, pull requests, semantic commits, code reviews",
        tools: ["Git", "GitHub Actions", "Pull Requests"]
      },
      {
        name: "SDLC & Debugging",
        level: "Industry Practice",
        context: "Systematic root-cause analysis, unit validation, peer review workflows"
      }
    ]
  }
];
