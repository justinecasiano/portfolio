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
    id: 'github' | 'linkedin';
    label: string;
    href: string;
    handle: string;
  }[];
}

export const PROFILE: ProfileData = {
  name: 'Justine Casiano',
  location: 'Taguig, PH',
  timezone: 'Asia/Manila',
  roles: [
    'AI Automation Engineer',
    'Full-Stack Software Engineer',
    'Mobile App Developer',
    'Cloud & Backend Developer',
  ],
  headline: 'AI automation and full-stack software.',
  subline:
    'CS student at University of Makati building n8n AI workflows, web and mobile apps, and cloud backends.',
  aboutShort:
    'BSCS student and consistent Dean\'s Lister at University of Makati, combining freelance full-stack projects, competitive programming, and AI workflow automation.',
  email: 'justinecasiano30@gmail.com',
  resumeUrl: '/Justine_Casiano_CV.pdf',
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/justine-casiano/',
      handle: '/in/justine-casiano',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/justinecasiano',
      handle: '@justinecasiano',
    },
  ],
};
