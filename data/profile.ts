export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  primaryTitle: string;
  tagline: string;
  positioning: string;
  secondaryPositioning: string;
  bioHeading: string;
  bioSummary: string;
  education: {
    degree: string;
    field: string;
    institution: string;
    institutionShort: string;
    location: string;
    currentFocus: string[];
  };
  social: {
    github: string;
    linkedin: string;
    leetcode: string;
    email: string;
  };
  leetcode: {
    username: string;
    solved: number;
    primaryLanguage: string;
    topics: string[];
    profileUrl: string;
  };
  status: {
    availableFor: string;
    text: string;
    openToWork: boolean;
  };
  capabilities: Array<{
    number: string;
    title: string;
    tag: string;
    description: string;
    featured?: boolean;
    tooling?: string[];
    details: string[];
  }>;
  gdg: {
    title: string;
    role: string;
    organization: string;
    campus: string;
    description: string;
    studentImpact: string;
    initiatives: string[];
  };
}

export const profile: ProfileData = {
  name: "Aditya Srivastav",
  firstName: "ADITYA",
  lastName: "SRIVASTAV",
  role: "Software Engineer",
  primaryTitle: "Software Engineer • AI/ML • Full-Stack Development",
  tagline: "I build intelligent software and practical systems that turn complex problems into useful experiences.",
  positioning: "Computer Science student building intelligent software, full-stack applications and practical technology solutions.",
  secondaryPositioning: "AI/ML × Full-Stack × Problem Solving",
  bioHeading: "I DON'T JUST WRITE CODE. I BUILD THINGS THAT SOLVE PROBLEMS.",
  bioSummary:
    "Aditya Srivastav is a Computer Science & Engineering student at Shri Ramswaroop Memorial College of Engineering and Management (SRMCEM). With a focus on full-stack web engineering, artificial intelligence systems, and algorithmic problem solving, he bridges theoretical fundamentals with production architectures. From building multi-agent AI hiring platforms to optimizing transaction safeguards, he prioritizes software clarity, reliable system design, and tangible user value.",
  education: {
    degree: "B.Tech",
    field: "Computer Science & Engineering",
    institution: "Shri Ramswaroop Memorial College of Engineering and Management",
    institutionShort: "SRMCEM",
    location: "Lucknow, India",
    currentFocus: [
      "GenAI & RAG Pipeline Engineering",
      "LangGraph Multi-Agent Workflows",
      "VectorDB & Semantic Search (Chroma/Pinecone)",
      "Full-Stack Web Development (Next.js & FastAPI)",
      "Data Structures & Algorithms (Java, 60+ LeetCode)"
    ]
  },
  social: {
    github: "https://github.com/Adityasri05",
    linkedin: "https://www.linkedin.com/in/aditya-srivastav-85776a306",
    leetcode: "https://leetcode.com/u/championonfire_240705",
    email: "adityakrsrivastav2005@gmail.com"
  },
  leetcode: {
    username: "championonfire_240705",
    solved: 60,
    primaryLanguage: "Java",
    topics: ["Arrays", "Hash Tables", "Binary Search", "Two Pointers", "Strings", "Dynamic Programming"],
    profileUrl: "https://leetcode.com/u/championonfire_240705"
  },
  status: {
    availableFor: "OPEN TO SOFTWARE ENGINEERING • AI/ML • INTERNSHIP OPPORTUNITIES",
    text: "Open to Engineering & Internship Roles",
    openToWork: true
  },
  capabilities: [
    {
      number: "01",
      title: "AI / ML SYSTEMS",
      tag: "GenAI · RAG · LangGraph · VectorDB",
      featured: true,
      description:
        "Architecting production-grade intelligent systems using GenAI (Gemini SDKs), RAG context retrieval pipelines, LangGraph multi-agent workflows, and VectorDB semantic search.",
      tooling: [
        "GenAI (Gemini 2.5 SDK)",
        "RAG Retrieval Pipelines",
        "LangGraph StateGraph",
        "VectorDB (Chroma/Pinecone)",
        "Prompt Engineering & Few-Shot",
        "Adaptive State Machine Logic"
      ],
      details: [
        "GenAI & Google SDK: Gemini 2.5 Flash Lite implementation with streaming, system instructions, and Pydantic structured output validation",
        "RAG Retrieval Pipelines: Context grounding with semantic chunking, dense embedding generation, and dynamic rubric synthesis",
        "LangGraph Multi-Agent Workflows: Stateful multi-agent graphs coordinating autonomous evaluator personas (Tech Lead, EM, Recruiter, VP) with cycle routing",
        "VectorDB Semantic Storage: ChromaDB & Pinecone integration for vector indexing, cosine similarity ranking, and resume-to-job matching",
        "Prompt Engineering & Guardrails: Role-conditioned system instructions, few-shot evaluations, and strict anti-hallucination guardrails",
        "Adaptive Interview Model Logic: State machine dynamically scaling probe complexity based on candidate response depth and early cutoff heuristics"
      ]
    },
    {
      number: "02",
      title: "FULL-STACK",
      tag: "Product Engineering",
      description: "Building complete products across responsive frontend interfaces, backend APIs, databases and deployment.",
      tooling: ["Next.js 16", "FastAPI", "React", "TypeScript", "SQLAlchemy", "Tailwind CSS"],
      details: [
        "Next.js & React App Architecture: High-conversion editorial interfaces with Server Components & state isolation",
        "FastAPI Asynchronous Backends: AsyncIO endpoints, dependency injection, and Pydantic request validation",
        "SQLAlchemy & Relational Schemas: Declarative models, async sessions, transactional integrity & migrations",
        "State Management & Responsive UX: Fluid motion animations, optimistic UI updates, and mobile-first design"
      ]
    },
    {
      number: "03",
      title: "PROBLEM SOLVING",
      tag: "Algorithmic Rigor",
      description: "Strengthening algorithmic thinking through DSA, Java and practical engineering.",
      tooling: ["Java", "LeetCode (60+ Solved)", "Dynamic Programming", "Time/Space Complexity", "OOP Patterns"],
      details: [
        "60+ LeetCode DSA Solutions: Practiced algorithms in Java across arrays, two pointers, binary search & graphs",
        "Time & Space Complexity Optimization: Eliminating quadratic bottlenecks in data parsing and state traversal",
        "Dynamic Programming & Binary Search: Methodical boundary condition handling and state memoization",
        "Clean Object-Oriented Patterns: Modular domain encapsulation, maintainability, and clean code hygiene"
      ]
    },
    {
      number: "04",
      title: "COMMUNITY",
      tag: "Technical Leadership",
      description: "Organizing technical events, workshops, hackathons and developer-community initiatives through GDG on Campus.",
      tooling: ["GDG on Campus", "Hackathons", "Tech Workshops", "Developer Mentorship"],
      details: [
        "100+ Students Impacted: Leading campus-wide technical workshops on modern web and AI technologies",
        "Hackathons & Coding Sprints: Organizing collaborative build sessions and hackathon team mentoring",
        "Hands-on Tech Workshops: Practical walkthroughs of developer tooling, Git workflows, and API architectures",
        "Developer Mentorship & Outreach: Guiding junior undergrads in data structures, algorithms, and project planning"
      ]
    }
  ],
  gdg: {
    title: "BUILDING MORE THAN SOFTWARE.",
    role: "Organizer / Lead Contributor",
    organization: "GDG on Campus",
    campus: "SRMCEM",
    description:
      "Leading technical initiatives, collaborative build sessions, and developer workshops at Shri Ramswaroop Memorial College of Engineering and Management. Championing real-world coding practice, hackathon team formations, and engineering knowledge sharing.",
    studentImpact: "100+ Students Reached",
    initiatives: [
      "Technical Workshops on Web & AI Technologies",
      "Hands-on Hackathons & Collaborative Sprint Sessions",
      "Developer Community Engagement & Tech Outreach",
      "DSA & Engineering Roadmaps for Undergrads"
    ]
  }
};
