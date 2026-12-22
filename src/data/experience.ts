import type { TechIconId } from '@/components/icons/TechIcon';

export interface ExperienceTechItem {
  id: TechIconId;
  name: string;
}

export interface ExperienceEntry {
  id: string;
  shortName: string;
  period: string;
  role: string;
  org: string;
  type: string;
  summary: string;
  highlights: string[];
  tech: ExperienceTechItem[];
}

export interface EducationEntry {
  id: string;
  school: string;
  program: string;
  location: string;
  period: string;
  honor: string;
  primary?: boolean;
  detail: string;
}

export interface AwardEntry {
  id: string;
  event: string;
  rank: string;
  category: string;
  period: string;
  summary: string;
  tier: 'champion' | 'podium';
  techIcon?: TechIconId;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'exp-hope-hub',
    shortName: 'HOPE Hub',
    period: 'Mar 2025 - Aug 2025',
    role: 'Full-Stack Contributor (HOPE Hub)',
    org: 'Freelance Client Project',
    type: 'Freelance',
    summary:
      'Built an interactive PE quiz module with timed assessments, resumable progress, leaderboards, and teacher grade exports backed by Supabase.',
    highlights: [
      'Timed & resumable quiz flow',
      'Supabase Auth & PostgreSQL',
      'Automated E2E tests',
    ],
    tech: [
      { id: 'react', name: 'React' },
      { id: 'vite', name: 'Vite' },
      { id: 'ts', name: 'TypeScript' },
      { id: 'tailwind', name: 'Tailwind CSS' },
      { id: 'shadcn', name: 'shadcn/ui' },
      { id: 'supabase', name: 'Supabase' },
      { id: 'postgres', name: 'PostgreSQL' },
      { id: 'playwright', name: 'Playwright' },
    ],
  },
  {
    id: 'exp-kiola',
    shortName: 'KIOLA',
    period: 'Aug 2024 - Oct 2024',
    role: 'Sole Full-Stack Developer (KIOLA Mobile LMS)',
    org: "Freelance · Higher School ng UMak Master's Thesis",
    type: 'Freelance',
    summary:
      'Built an offline-first Flutter Android learning app with 7 multimedia dance lessons, timed quizzes, badges, and background Google Sheets sync.',
    highlights: [
      'Offline-first Flutter Android app',
      'PDF, slide & video viewers',
      'Apps Script cloud sync',
    ],
    tech: [
      { id: 'flutter', name: 'Flutter' },
      { id: 'dart', name: 'Dart' },
      { id: 'googleappsscript', name: 'Apps Script' },
      { id: 'googlesheets', name: 'Google Sheets' },
    ],
  },
  {
    id: 'exp-thesis',
    shortName: 'Zero Trust Triage',
    period: 'Aug 2026 - May 2027',
    role: 'Lead Game Developer (Zero Trust Triage)',
    org: 'Undergraduate Thesis · University of Makati',
    type: 'Thesis',
    summary:
      'Leading a 3-player cooperative cybersecurity game in Roblox Studio with real-time AI difficulty adjustment and role-based coaching.',
    highlights: [
      '3-role cooperative gameplay',
      'Real-time adaptive AI difficulty',
    ],
    tech: [
      { id: 'roblox', name: 'Roblox Studio' },
      { id: 'lua', name: 'Luau' },
      { id: 'react', name: 'React-Luau' },
    ],
  },
];

export const ALL_EXPERIENCE_TECH: ExperienceTechItem[] = Array.from(
  new Map(
    EXPERIENCE.flatMap((entry) => entry.tech).map((item) => [item.id, item])
  ).values()
);

export const EDUCATION: EducationEntry[] = [
  {
    id: 'edu-umak',
    school: 'University of Makati',
    program: 'BS Computer Science, Major in Application Development',
    location: 'Makati, Philippines',
    period: '2023 - 2027 (Expected)',
    honor: "Consistent Dean's Lister",
    primary: true,
    detail:
      "Consistent Dean's Lister building full-stack web and mobile systems, cloud backends, and AI workflow automations.",
  },
  {
    id: 'edu-hsu',
    school: 'Higher School ng UMak',
    program: 'Computer Programming Track',
    location: 'Makati, Philippines',
    period: '2021 - 2023',
    honor: 'Graduated with High Honors',
    detail:
      'Completed Senior High specialization in Computer Programming with High Honors.',
  },
];

export const AWARDS: AwardEntry[] = [
  {
    id: 'award-java-2024',
    event: 'UMak Infotechnolympics',
    rank: '1st Place · Champion',
    category: 'Java Programming Category',
    period: 'Oct - Nov 2024',
    summary:
      'Won 1st Place in a timed pair-programming competition solving algorithmic and logic challenges in Java.',
    tier: 'champion',
    techIcon: 'java',
  },
  {
    id: 'award-csharp-2025',
    event: 'UMak Infotechnolympics',
    rank: '2nd Runner-Up',
    category: 'C# Programming Category',
    period: 'Oct 2025',
    summary:
      'Placed 2nd Runner-Up in a timed pair-programming competition solving algorithmic and logic challenges in C#.',
    tier: 'podium',
    techIcon: 'csharp',
  },
];
