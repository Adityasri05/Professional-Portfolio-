export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyFull?: string;
  location: string;
  type: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  verifiedHighlights: string[];
  skillsApplied: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "srdt",
    role: "Software Development Intern",
    company: "SRDT Pvt. Ltd.",
    companyFull: "SRDT Private Limited",
    location: "India",
    type: "Internship",
    period: "Internship Exposure",
    isCurrent: false,
    summary:
      "Gained hands-on professional software engineering exposure contributing to core feature implementations, system debugging, and enterprise software development life cycle (SDLC) workflows.",
    verifiedHighlights: [
      "Software Development: Built and maintained modular software components aligned with project specifications.",
      "Feature Implementation: Translated engineering requirements into functional, tested code modules.",
      "System Debugging: Diagnosed and resolved technical issues across application layers to improve reliability.",
      "Code Reviews: Participated in peer code reviews, adhering to team architectural conventions and coding standards.",
      "Collaborative SDLC Workflows: Worked within structured agile sprints, version control protocols, and continuous integration environments."
    ],
    skillsApplied: ["Software Development", "Debugging", "Code Reviews", "SDLC", "Git & GitHub", "Agile Collaboration"]
  },
  {
    id: "gdg-srmcem",
    role: "Organizer / Lead Contributor",
    company: "GDG on Campus — SRMCEM",
    companyFull: "Google Developer Groups on Campus — Shri Ramswaroop Memorial College of Engineering and Management",
    location: "Lucknow, India",
    type: "Community Leadership",
    period: "Active Leadership",
    isCurrent: true,
    summary:
      "Direct technical workshops, collaborative hackathons, and developer-community initiatives to bridge academia with practical software engineering practices.",
    verifiedHighlights: [
      "Technical Workshops: Organized and led sessions on web development, modern AI tools, and algorithmic problem solving.",
      "Hackathon Execution: Coordinated campus hackathons and sprint challenges encouraging hands-on product creation.",
      "Developer Outreach: Guided 100+ engineering students on foundational CS pathways, open-source tools, and developer resources.",
      "Community Building: Cultivated an active, collaborative developer ecosystem within SRMCEM."
    ],
    skillsApplied: ["Technical Leadership", "Event Architecture", "Public Speaking", "Developer Mentorship", "Community Building"]
  }
];

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  institutionShort: string;
  location: string;
  timeline: string;
  status: string;
  coreSubjects: string[];
}

export const education: EducationItem = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science & Engineering",
  institution: "Shri Ramswaroop Memorial College of Engineering and Management",
  institutionShort: "SRMCEM",
  location: "Lucknow, Uttar Pradesh, India",
  timeline: "Undergraduate",
  status: "In Progress",
  coreSubjects: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (Java)",
    "Operating Systems & Process Concurrency",
    "Database Management Systems & SQL",
    "Computer Networks & Protocols",
    "Design & Analysis of Algorithms"
  ]
};
