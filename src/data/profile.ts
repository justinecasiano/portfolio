export interface ProfileData {
  name: string;
  location: string;
  timezone: string;
  roles: string[];
  headline: string;
  subline: string;
  aboutShort: string;
  email: string | null;
  resumeUrl: string;
  socials: {
    id: 'github' | 'linkedin' | 'x';
    label: string;
    href: string;
    handle: string;
  }[];
}

export const PROFILE: ProfileData = {
  name: 'Justine Casiano',
  location: 'Manila, PH',
  timezone: 'Asia/Manila',
  roles: [
    'Full-Stack Software Developer',
    'AI Engineer',
    'AI Automation Specialist',
    'Web Developer',
  ],
  headline: 'Full-stack web software and AI automation.',
  subline:
    'Computer science student in Manila building full-stack interfaces, LLM retrieval tools, and event-driven automation workflows.',
  aboutShort:
    'Studying computer science while building full-stack web apps, mobile projects, and AI automation pipelines for freelance clients, student teams, and my undergraduate thesis.',
  email: null,
  resumeUrl: '#contact',
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/justinecasiano', handle: '@justinecasiano' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/justinecasiano', handle: '/in/justinecasiano' },
    { id: 'x', label: 'X', href: 'https://x.com/justinecasiano', handle: '@justinecasiano' },
  ],
};
