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
    period: '2025 — Present',
    role: 'Freelance Full-Stack & AI Automation Developer',
    org: 'Independent Client Work',
    type: 'Freelance',
    summary:
      'Building custom web applications, mobile interfaces, FastAPI webhook backends, and n8n/Make automation workflows for small teams.',
    highlights: [
      'End-to-end websites, web apps, and mobile clients',
      'Event-driven AI triage and ops automation pipelines',
    ],
  },
  {
    id: 'exp-2',
    period: '2024 — Present',
    role: 'Undergraduate Thesis & Academic Systems',
    org: 'Computer Science / IT Program',
    type: 'Thesis & School',
    summary:
      'Developing an undergraduate capstone focused on applied AI systems alongside full-stack course projects and architecture labs.',
    highlights: [
      'Applied AI undergraduate thesis track',
      'Full-stack React, TypeScript, and Python systems',
    ],
  },
  {
    id: 'exp-3',
    period: '2024 — Present',
    role: 'Competition & Hackathon Builds',
    org: 'Student Tech Competitions',
    type: 'Recognition',
    summary:
      'Collaborating under tight competition timelines to design, pitch, and ship working software prototypes recognized by judges.',
    highlights: [
      'Award-winning student software competition entries',
      'Rapid prototyping across web, mobile, and AI tooling',
    ],
  },
];
