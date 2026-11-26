export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  org: string;
  type: string;
  summary: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'exp-1',
    period: '2026 — Present',
    role: 'AI Automation & Full-Stack Developer',
    org: 'Independent / Freelance Clients',
    type: 'Contract',
    summary: 'Designing production n8n/Make workflows, FastAPI webhook backends, and React dashboards for small SaaS & agency teams.',
    highlights: ['Built 12+ automated lead & ops pipelines', 'Reduced manual reporting by 10+ hrs/week'],
  },
  {
    id: 'exp-2',
    period: '2025 — 2026',
    role: 'Software Engineering Intern (Placeholder)',
    org: 'CloudScale Digital Studio',
    type: 'Internship',
    summary: 'Shipped TypeScript frontend modules, integrated LLM-powered document search, and automated QA smoke tests.',
    highlights: ['Cut page LCP by 38% via code splitting', 'Deployed Playwright + CI regression suite'],
  },
  {
    id: 'exp-3',
    period: '2024 — Present',
    role: 'Technical Lead — Web & AI Systems',
    org: 'University Developer Society',
    type: 'Leadership',
    summary: 'Leading campus hackathons, mentoring junior developers on full-stack React/Node patterns, and shipping student portals.',
    highlights: ['Led 14-student dev team across 3 launches', 'Hosted workshops on AI workflows & APIs'],
  },
  {
    id: 'exp-4',
    period: '2023 — 2027 (Expected)',
    role: 'BS Computer Science / Information Technology',
    org: 'University (Placeholder)',
    type: 'Education',
    summary: 'Focusing on software architecture, distributed web systems, machine learning foundations, and applied automation.',
    highlights: ['Dean’s Lister · Applied AI Capstone Track'],
  },
];
