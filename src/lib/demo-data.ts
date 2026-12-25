export interface DemoJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  salaryLpa: number;
  type: string;
  postedDaysAgo: number;
  deadline: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  benefits: string[];
  isRemote: boolean;
  experience: string;
  experienceYears: number;
  source: "sample" | "company";
}

export interface DemoApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  resumeName: string;
  matchScore: number;
  status: "Submitted" | "Screening";
  submittedAt: string;
}

export interface DemoResume {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
}

export interface PracticeResult {
  id: string;
  interviewType: string;
  jobRole: string;
  score: number;
  completedAt: string;
}

export const sampleJobs: DemoJob[] = [
  {
    id: "frontend-intern-nimbus",
    title: "Frontend Developer Intern",
    company: "Nimbus Labs",
    location: "Remote (India)",
    salary: "₹25,000–₹35,000/month",
    salaryLpa: 4.2,
    type: "Internship",
    postedDaysAgo: 1,
    deadline: "Apply within 14 days",
    description:
      "Build accessible React interfaces for a hiring analytics product, working with designers and backend engineers on dashboards used by recruiting teams.",
    responsibilities: [
      "Ship responsive React and TypeScript components",
      "Connect dashboard screens to REST APIs",
      "Write component tests and fix accessibility issues",
    ],
    requirements: [
      "Projects using React and TypeScript",
      "Comfort with Tailwind CSS or a similar styling system",
      "Ability to explain component and state-management choices",
    ],
    skills: ["React", "TypeScript", "Tailwind CSS", "REST APIs", "Git"],
    benefits: ["Remote-first team", "Mentorship", "Certificate and PPO consideration"],
    isRemote: true,
    experience: "0–1 years",
    experienceYears: 0,
    source: "sample",
  },
  {
    id: "uiux-intern-pixelmint",
    title: "UI/UX Design Intern",
    company: "PixelMint Studio",
    location: "Bengaluru (Hybrid)",
    salary: "₹20,000–₹30,000/month",
    salaryLpa: 3.6,
    type: "Internship",
    postedDaysAgo: 2,
    deadline: "Apply within 10 days",
    description:
      "Design job-seeker and employer flows, from research and wireframes to interactive Figma prototypes and developer handoff.",
    responsibilities: [
      "Map user journeys and edge cases",
      "Create wireframes and high-fidelity prototypes in Figma",
      "Run lightweight usability checks and iterate",
    ],
    requirements: [
      "A portfolio showing product-design thinking",
      "Figma components and auto-layout",
      "Clear written design rationale",
    ],
    skills: ["Figma", "UI Design", "User Research", "Prototyping", "Design Systems"],
    benefits: ["Hybrid work", "Design mentorship", "Portfolio reviews"],
    isRemote: false,
    experience: "0–1 years",
    experienceYears: 0,
    source: "sample",
  },
  {
    id: "fullstack-engineer-orchard",
    title: "Full-Stack Engineer",
    company: "Orchard Systems",
    location: "Remote (India)",
    salary: "₹10–₹14 LPA",
    salaryLpa: 14,
    type: "Full-time",
    postedDaysAgo: 3,
    deadline: "Apply within 21 days",
    description:
      "Own features across a React frontend, API layer and PostgreSQL database for a workflow platform serving small operations teams.",
    responsibilities: [
      "Design APIs and database schemas",
      "Build and test end-to-end product features",
      "Review code and improve observability",
    ],
    requirements: [
      "Production experience with React and TypeScript",
      "SQL and API design fundamentals",
      "Experience debugging across frontend and backend",
    ],
    skills: ["React", "TypeScript", "PostgreSQL", "REST APIs", "System Design"],
    benefits: ["Remote-first", "Health cover", "Learning budget"],
    isRemote: true,
    experience: "2–4 years",
    experienceYears: 2,
    source: "sample",
  },
  {
    id: "data-analyst-intern-ledgerly",
    title: "Data Analyst Intern",
    company: "Ledgerly",
    location: "Pune (Hybrid)",
    salary: "₹18,000–₹25,000/month",
    salaryLpa: 3,
    type: "Internship",
    postedDaysAgo: 4,
    deadline: "Apply within 12 days",
    description:
      "Turn product and hiring-funnel data into dashboards and concise recommendations for product and operations teams.",
    responsibilities: [
      "Write SQL queries and validate data quality",
      "Build dashboards for funnel and retention metrics",
      "Present findings with clear caveats",
    ],
    requirements: [
      "SQL and spreadsheet fundamentals",
      "Python or a BI tool is a plus",
      "Attention to definitions and data quality",
    ],
    skills: ["SQL", "Excel", "Python", "Data Visualisation", "Statistics"],
    benefits: ["Hybrid work", "Mentorship", "Real product datasets"],
    isRemote: false,
    experience: "0–1 years",
    experienceYears: 0,
    source: "sample",
  },
  {
    id: "backend-engineer-harbour",
    title: "Backend Engineer",
    company: "Harbour Cloud",
    location: "Remote (India)",
    salary: "₹12–₹18 LPA",
    salaryLpa: 18,
    type: "Full-time",
    postedDaysAgo: 5,
    deadline: "Apply within 18 days",
    description:
      "Build reliable APIs and background jobs for document processing, with a focus on validation, idempotency and observability.",
    responsibilities: [
      "Design versioned APIs and data models",
      "Build queues and retry-safe background jobs",
      "Add metrics, logs and integration tests",
    ],
    requirements: [
      "Strong API and database fundamentals",
      "Experience with queues or asynchronous processing",
      "Careful handling of auth and input validation",
    ],
    skills: ["Python", "FastAPI", "PostgreSQL", "Queues", "System Design"],
    benefits: ["Remote-first", "Health cover", "On-call allowance"],
    isRemote: true,
    experience: "3–5 years",
    experienceYears: 3,
    source: "sample",
  },
  {
    id: "product-designer-meadow",
    title: "Product Designer",
    company: "Meadow Health",
    location: "Hyderabad (Hybrid)",
    salary: "₹8–₹12 LPA",
    salaryLpa: 12,
    type: "Full-time",
    postedDaysAgo: 6,
    deadline: "Apply within 16 days",
    description:
      "Lead discovery and interface design for patient and clinician workflows, balancing usability, accessibility and regulatory constraints.",
    responsibilities: [
      "Run discovery with users and stakeholders",
      "Maintain design-system patterns",
      "Measure task success and iterate",
    ],
    requirements: [
      "End-to-end product design portfolio",
      "Accessibility knowledge",
      "Experience partnering with engineers",
    ],
    skills: ["Figma", "UX Research", "Accessibility", "Design Systems", "Prototyping"],
    benefits: ["Hybrid work", "Health cover", "Research budget"],
    isRemote: false,
    experience: "2–5 years",
    experienceYears: 2,
    source: "sample",
  },
];

export interface JobFilters {
  searchTerm?: string;
  workplace?: "all" | "remote" | "onsite";
  selectedSkills?: string[];
  experience?: "any" | "entry" | "mid" | "senior";
  maxSalaryLpa?: number;
  sortBy?: "newest" | "company" | "salary";
}

export function filterJobs(jobs: DemoJob[], filters: JobFilters): DemoJob[] {
  const search = (filters.searchTerm ?? "").trim().toLowerCase();
  const selected = filters.selectedSkills ?? [];

  const filtered = jobs.filter((job) => {
    const searchMatch =
      !search ||
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.location.toLowerCase().includes(search) ||
      job.skills.some((skill) => skill.toLowerCase().includes(search));

    if (!searchMatch) return false;
    if (filters.workplace === "remote" && !job.isRemote) return false;
    if (filters.workplace === "onsite" && job.isRemote) return false;
    if (selected.length > 0 && !selected.some((skill) => job.skills.includes(skill))) return false;
    if (filters.maxSalaryLpa !== undefined && job.salaryLpa > filters.maxSalaryLpa) return false;

    if (filters.experience === "entry" && job.experienceYears > 1) return false;
    if (filters.experience === "mid" && (job.experienceYears < 2 || job.experienceYears > 4)) return false;
    if (filters.experience === "senior" && job.experienceYears < 5) return false;

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === "company") return a.company.localeCompare(b.company);
    if (filters.sortBy === "salary") return b.salaryLpa - a.salaryLpa;
    return a.postedDaysAgo - b.postedDaysAgo;
  });
}

export function calculateMatchScore(
  job: Pick<DemoJob, "skills">,
  profileText: string,
): { score: number; matchedSkills: string[]; missingSkills: string[] } {
  const text = profileText.toLowerCase();
  const matchedSkills = job.skills.filter((skill) => text.includes(skill.toLowerCase()));
  const missingSkills = job.skills.filter((skill) => !matchedSkills.includes(skill));
  const score = job.skills.length === 0 ? 0 : Math.round((matchedSkills.length / job.skills.length) * 100);
  return { score, matchedSkills, missingSkills };
}

export function scorePracticeAnswer(answer: string, keywords: string[]): {
  score: number;
  strengths: string[];
  improvements: string[];
} {
  const words = answer.trim().split(/\s+/).filter(Boolean);
  const lower = answer.toLowerCase();
  const keywordHits = keywords.filter((keyword) => lower.includes(keyword.toLowerCase()));
  const hasExample = /\b(example|when|project|built|led|improved|result|learned)\b/i.test(answer);
  const hasStructure = /\b(first|then|because|so|result|finally)\b/i.test(answer);

  let score = 0;
  if (words.length >= 40) score += 35;
  else if (words.length >= 20) score += 25;
  else if (words.length >= 10) score += 15;
  score += Math.min(35, keywordHits.length * 12);
  if (hasExample) score += 20;
  if (hasStructure) score += 10;
  score = Math.min(100, score);

  const strengths: string[] = [];
  const improvements: string[] = [];
  if (words.length >= 40) strengths.push("Gives enough detail to evaluate");
  else improvements.push("Add more detail: aim for 60–120 words");
  if (keywordHits.length > 0) strengths.push(`Mentions relevant points: ${keywordHits.join(", ")}`);
  else improvements.push(`Connect the answer to: ${keywords.join(", ")}`);
  if (hasExample) strengths.push("Uses a concrete example or outcome");
  else improvements.push("Add one concrete example and its result");
  if (!hasStructure) improvements.push("Structure it as situation → action → result");

  return { score, strengths, improvements };
}

const KEYS = {
  applications: "zordie_demo_applications",
  resumes: "zordie_demo_resumes",
  savedJobs: "zordie_demo_saved_jobs",
  companyJobs: "zordie_demo_company_jobs",
  practice: "zordie_demo_practice_results",
} as const;

function readArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeArray<T>(key: string, value: T[]): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export const demoStore = {
  getCompanyJobs: () => readArray<DemoJob>(KEYS.companyJobs),
  addCompanyJob(job: DemoJob): DemoJob[] {
    const jobs = [job, ...readArray<DemoJob>(KEYS.companyJobs).filter((item) => item.id !== job.id)];
    writeArray(KEYS.companyJobs, jobs);
    return jobs;
  },
  getAllJobs(): DemoJob[] {
    return [...demoStore.getCompanyJobs(), ...sampleJobs];
  },
  getJob(id: string | undefined): DemoJob | undefined {
    return demoStore.getAllJobs().find((job) => job.id === id);
  },
  getSavedJobIds: () => readArray<string>(KEYS.savedJobs),
  toggleSavedJob(id: string): string[] {
    const saved = readArray<string>(KEYS.savedJobs);
    const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
    writeArray(KEYS.savedJobs, next);
    return next;
  },
  getApplications: () => readArray<DemoApplication>(KEYS.applications),
  addApplication(application: DemoApplication): { applications: DemoApplication[]; duplicate: boolean } {
    const existing = readArray<DemoApplication>(KEYS.applications);
    if (existing.some((item) => item.jobId === application.jobId)) {
      return { applications: existing, duplicate: true };
    }
    const applications = [application, ...existing];
    writeArray(KEYS.applications, applications);
    return { applications, duplicate: false };
  },
  getResumes: () => readArray<DemoResume>(KEYS.resumes),
  addResume(resume: DemoResume): DemoResume[] {
    const resumes = [resume, ...readArray<DemoResume>(KEYS.resumes).filter((item) => item.name !== resume.name)];
    writeArray(KEYS.resumes, resumes);
    return resumes;
  },
  removeResume(id: string): DemoResume[] {
    const resumes = readArray<DemoResume>(KEYS.resumes).filter((item) => item.id !== id);
    writeArray(KEYS.resumes, resumes);
    return resumes;
  },
  getPracticeResults: () => readArray<PracticeResult>(KEYS.practice),
  addPracticeResult(result: PracticeResult): PracticeResult[] {
    const results = [result, ...readArray<PracticeResult>(KEYS.practice)];
    writeArray(KEYS.practice, results);
    return results;
  },
};
