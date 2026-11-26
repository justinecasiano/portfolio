export interface ProfileData {
  name: string;
  location: string;
  timezone: string;
  roles: string[];
  headline: string;
  subline: string;
  aboutShort: string;
  email: string;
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
  headline: 'I build web software and AI systems that run on their own.',
  subline:
    'College developer shipping clean full-stack interfaces, applied LLM tools, and resilient automation pipelines.',
  aboutShort:
    'Currently studying CS/IT while shipping real full-stack applications and AI automation workflows. I care about interfaces that feel crisp and effortless—backed by event-driven systems that eliminate repetitive work.',
  email: 'justine.casiano@example.com',
  resumeUrl: '#contact',
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/justinecasiano', handle: '@justinecasiano' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/justinecasiano', handle: '/in/justinecasiano' },
    { id: 'x', label: 'X', href: 'https://x.com/justinecasiano', handle: '@justinecasiano' },
  ],
};
