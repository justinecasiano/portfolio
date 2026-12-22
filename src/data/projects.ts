import type { TechIconId } from '@/components/icons/TechIcon';

export type ProjectCategory = 'all' | 'automation' | 'fullstack' | 'mobile' | 'systems';

export interface ProjectItem {
  id: string;
  title: string;
  kind: string;
  tagline: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  year: string;
  focusLabel: string;
  stack: { name: string; icon: TechIconId }[];
  accent: 'sky' | 'aqua' | 'lime';
  problem: string;
  architecture: string;
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
  relatedRepos?: { label: string; url: string }[];
  workflowAnchor?: string;
  demoMedia?: {
    src: string;
    alt: string;
    badge: string;
  };
  previewNodes?: { label: string; icon: TechIconId; detail: string }[];
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'automation', label: 'AI & Automation' },
  { id: 'fullstack', label: 'Full-Stack Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'systems', label: 'Systems & Cloud' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'voiceops',
    title: 'VoiceOps',
    kind: 'AI Automation',
    tagline:
      'Self-hosted n8n executive assistant that converts one Telegram voice note into Notion tasks, content ideas, and draft-only Gmail replies.',
    categories: ['automation'],
    year: '2026',
    focusLabel: '27-Node n8n Flow',
    stack: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Gemini API', icon: 'gemini' },
      { name: 'Telegram', icon: 'telegram' },
      { name: 'Notion', icon: 'notion' },
      { name: 'Gmail', icon: 'gmail' },
      { name: 'Google Sheets', icon: 'googlesheets' },
    ],
    accent: 'aqua',
    problem:
      'Busy founders and agency owners capture tasks, content ideas, and client follow-ups on the move, then lose half of them because typing across multiple apps on a phone is slow.',
    architecture:
      '27-node self-hosted n8n pipeline in Docker with user ID allowlisting, a 15 MB audio check, Gemini transcription, strict JSON multi-intent splitting, Google Sheets contact lookup, safe Gmail Draft creation, and a linked global Error Trigger workflow.',
    outcome:
      'Turns one 20-second voice note into completed workspace updates and ready-to-review Gmail drafts in seconds while keeping humans in full control of external replies.',
    repoUrl: 'https://github.com/justinecasiano/n8n-voiceops',
    workflowAnchor: '#workflows',
    previewNodes: [
      { label: 'Receive Voice Note', icon: 'telegram', detail: 'Approved sender + 15 MB guard' },
      { label: 'Transcribe & Split', icon: 'gemini', detail: 'Speech to tasks, ideas & emails' },
      { label: 'Notion & Sheets', icon: 'googlesheets', detail: 'Tasks + Content Bank rows' },
      { label: 'Draft Email & Reply', icon: 'gmail', detail: 'Contact lookup + Telegram recap' },
    ],
  },
  {
    id: 'gathr-web',
    title: 'Gathr Web',
    kind: 'Full-Stack Portal',
    tagline:
      'Organizer and Moderator management, analytics, and custom feedback portal for a cross-platform event ticketing system.',
    categories: ['fullstack'],
    year: '2026',
    focusLabel: 'Next.js + Supabase',
    stack: [
      { name: 'Next.js 15', icon: 'nextjs' },
      { name: 'React 19', icon: 'react' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'shadcn/ui', icon: 'shadcn' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Vercel', icon: 'vercel' },
    ],
    accent: 'sky',
    problem:
      'Event organizers and campus moderators needed live attendance visibility, customizable post-event feedback forms, and printable reports synced directly with mobile check-ins.',
    architecture:
      'Next.js App Router with @supabase/ssr role guards routing Organizers and Moderators to dedicated portals backed by shared Supabase PostgreSQL and Storage, TanStack Query, Zod forms, and Recharts analytics.',
    outcome:
      'Deployed live on Vercel, giving organizers interactive KPI breakdowns, custom Radio/Slider feedback builders, and print-ready attendance reports synced in real time with Android.',
    liveUrl: 'https://gathr-web.vercel.app',
    repoUrl: 'https://github.com/justinecasiano/gathr-web',
    demoMedia: {
      src: '/demos/gathr-web-demo.gif',
      alt: 'Gathr Web Organizer and Moderator portal walkthrough',
      badge: 'Live Web Walkthrough',
    },
  },
  {
    id: 'gathr-mobile',
    title: 'Gathr Mobile',
    kind: 'Native Android App',
    tagline:
      'Kotlin and Jetpack Compose event ticketing app with ML Kit face-liveness onboarding, HMAC-SHA256 QR passes, and offline caching.',
    categories: ['mobile', 'fullstack'],
    year: '2026',
    focusLabel: 'Kotlin + ML Kit',
    stack: [
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'Jetpack Compose', icon: 'jetpackcompose' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'GitHub Actions', icon: 'githubactions' },
    ],
    accent: 'aqua',
    problem:
      'Campus event check-ins suffered from fake accounts, forged QR screenshots, and spotty venue Wi-Fi during peak attendee entry.',
    architecture:
      'MVI Android app with Koin DI, CameraX and Google ML Kit face-liveness checks, ZXing + ML Kit HMAC-SHA256 signed QR verification, Supabase Realtime sync, Jetpack DataStore offline cache, and GitHub Actions CI/CD.',
    outcome:
      'Delivers tamper-resistant QR ticketing and resilient offline attendance tracking across Participant, Organizer, and Moderator flows with automated APK releases.',
    repoUrl: 'https://github.com/justinecasiano/gathr-mobile',
    demoMedia: {
      src: '/demos/gathr-mobile-demo.gif',
      alt: 'Gathr Mobile native Android interactive walkthrough',
      badge: 'Android Demo',
    },
  },
  {
    id: 'hope-hub',
    title: 'HOPE Hub',
    kind: 'Freelance Web App',
    tagline:
      'Multi-role Physical Education web platform featuring a timed, resumable quiz state machine, leaderboards, and fitness tracking.',
    categories: ['fullstack'],
    year: '2025',
    focusLabel: 'Quiz State Flow',
    stack: [
      { name: 'React', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Playwright', icon: 'playwright' },
    ],
    accent: 'lime',
    problem:
      'PE instructors and students needed one structured platform for lectures, timed quizzes, fitness assessments, and class progress tracking without losing quiz progress mid-attempt.',
    architecture:
      'React + Vite client with shadcn/ui and a state-driven quiz engine (shuffling, timers, resumable progress, scoring, leaderboards) backed by Supabase Auth, PostgreSQL, Storage, RPC, Edge Functions, and Playwright E2E tests.',
    outcome:
      'Shipped as a freelance full-stack build supporting student self-tracking, health calculators, and teacher class analytics with Excel export.',
    liveUrl: 'https://hope-hub-weld.vercel.app',
    repoUrl: 'https://github.com/CharlesTogle/Hope-Hub',
    demoMedia: {
      src: '/demos/hope-hub-flow.gif',
      alt: 'HOPE Hub quiz state machine and progression flow',
      badge: 'State Machine Flow',
    },
  },
  {
    id: 'kiola',
    title: 'KIOLA',
    kind: 'Freelance Mobile LMS',
    tagline:
      'Offline-first Flutter and Dart mobile LMS built for a master\'s thesis with 7 multimedia dance modules, quizzes, and Apps Script cloud sync.',
    categories: ['mobile', 'automation'],
    year: '2024',
    focusLabel: 'Offline-First LMS',
    stack: [
      { name: 'Flutter', icon: 'flutter' },
      { name: 'Dart', icon: 'dart' },
      { name: 'Apps Script', icon: 'googleappsscript' },
      { name: 'Google Sheets', icon: 'googlesheets' },
    ],
    accent: 'sky',
    problem:
      'High school PE students lacked reliable classroom internet, making web LMS platforms unusable for viewing lessons and taking quizzes.',
    architecture:
      'Offline-first Flutter and Dart mobile app with built-in PDF, slide, and video viewers, timed quizzes, local on-device progress saving, and automatic background syncing to Google Sheets via Google Apps Script once reconnected.',
    outcome:
      'Delivered as Sole Full-Stack Developer for a Higher School ng UMak instructor\'s master\'s thesis, enabling offline study with reliable instructor tracking.',
    repoUrl: 'https://github.com/justinecasiano/kiola',
    demoMedia: {
      src: '/demos/kiola-demo.gif',
      alt: 'KIOLA Flutter offline mobile LMS walkthrough',
      badge: 'Android Offline Demo',
    },
  },
  {
    id: 'icertify',
    title: 'iCertify',
    kind: 'Web, API & Apps Script',
    tagline:
      'Bulk e-certificate studio, Node.js/Express SSE pipeline, and serverless Google Apps Script Drive/Sheets automation unified into one platform.',
    categories: ['fullstack', 'automation'],
    year: '2026',
    focusLabel: 'Bulk PDF & SSE',
    stack: [
      { name: 'Next.js 15', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'Apps Script', icon: 'googleappsscript' },
      { name: 'Google Drive', icon: 'googledrive' },
      { name: 'Google Sheets', icon: 'googlesheets' },
    ],
    accent: 'aqua',
    problem:
      'Student organizations spent hours manually editing, exporting, uploading, and verifying hundreds of event certificates one name at a time.',
    architecture:
      'Modernized Next.js 15 studio with dynamic client-side pdf-lib previews posting batches (up to 50) to an Express.js REST API (auto-scaling PDFs, Base64 QR verification codes, SSE live logs, rate limiting) paired with Google Apps Script Drive folder provisioning and Sheets audit trails.',
    outcome:
      'Automates entire certificate batches in minutes with live per-file progress streaming, shared Drive folders, audit logs, and backward-compatible QR verification.',
    liveUrl: 'https://icertify.vercel.app',
    repoUrl: 'https://github.com/Haraya-Automata/icertify-site',
    relatedRepos: [
      { label: 'API Repo', url: 'https://github.com/Haraya-Automata/icertify-api' },
      { label: 'Apps Script', url: 'https://github.com/Haraya-Automata/icertify-apps-script' },
    ],
    demoMedia: {
      src: '/demos/icertify-demo.gif',
      alt: 'iCertify interactive certificate studio and QR verification walkthrough',
      badge: 'Site + API Demo',
    },
  },
  {
    id: 'has-precast',
    title: "H&As' Precast",
    kind: 'Company Website',
    tagline:
      '6-page concrete manufacturer website with cost comparisons, a live block quote calculator, and an interactive install guide.',
    categories: ['fullstack'],
    year: '2026',
    focusLabel: 'Next.js + GSAP',
    stack: [
      { name: 'Next.js 15', icon: 'nextjs' },
      { name: 'React 19', icon: 'react' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'shadcn/ui', icon: 'shadcn' },
      { name: 'GSAP', icon: 'gsap' },
      { name: 'Vercel', icon: 'vercel' },
    ],
    accent: 'lime',
    problem:
      'A Central Luzon concrete manufacturer needed a fast website helping buyers and contractors compare costs against hollow blocks, estimate quantities, and browse completed builds.',
    architecture:
      'Redesigned in Next.js, React, TypeScript, and Tailwind CSS with optimized images (~90% smaller file sizes), smooth scroll animations, interactive calculators, a filterable project gallery, and Light/Dark mode deployed on Vercel.',
    outcome:
      'Gives contractors instant block estimates, clear install steps, and fast browsing across mobile and desktop.',
    liveUrl: 'https://has-precast.vercel.app',
    repoUrl: 'https://github.com/justinecasiano/has-precast-sample',
    demoMedia: {
      src: '/demos/has-precast-demo.gif',
      alt: "H&As' Precast 6-page interactive website walkthrough",
      badge: '6-Page Walkthrough',
    },
  },
  {
    id: 'zero-trust-triage',
    title: 'Zero Trust Triage',
    kind: 'Undergraduate Thesis',
    tagline:
      '3-player cooperative 3D cybersecurity game in Roblox Studio pairing Adaptive Random Forest drift detection with Hierarchical Q-Learning.',
    categories: ['systems'],
    year: '2026',
    focusLabel: 'Adaptive ML Loop',
    stack: [
      { name: 'Roblox Studio', icon: 'roblox' },
      { name: 'Luau', icon: 'lua' },
      { name: 'React-Luau', icon: 'react' },
    ],
    accent: 'sky',
    problem:
      'Students learning TCP/IP network security often memorize concepts passively without practicing collaborative real-time threat inspection under pressure.',
    architecture:
      'Strictly typed modular Luau client/server architecture (Rojo, Wally, Rokit, Selene) with React-Luau analyst workstations (Router, Gatekeeper, Inspector), a 6-feature ARF + ADWIN concept drift classifier, and Hierarchical Q-Learning DDA verified with Lune unit tests.',
    outcome:
      'Adapts wave timers, role quests, and coaching dynamically to team cognitive states (Flow, Balanced, Struggling, Fatigued) across cooperative triage waves.',
    repoUrl: 'https://github.com/justinecasiano/zero-trust-triage',
    demoMedia: {
      src: '/demos/zero-trust-triage-flow.gif',
      alt: 'Zero Trust Triage packet wave, ARF drift, and Q-Learning adaptive state loop',
      badge: 'Adaptive State Machine',
    },
  },
  {
    id: 'aquadash',
    title: 'AquaDash',
    kind: 'AWS Cloud Architecture',
    tagline:
      '3-tier serverless and EC2 water refilling station order system enforcing atomic DynamoDB slot caps, least-privilege IAM, and PII-safe logs.',
    categories: ['systems', 'fullstack'],
    year: '2026',
    focusLabel: 'AWS 3-Tier Cloud',
    stack: [
      { name: 'AWS Lambda', icon: 'awslambda' },
      { name: 'DynamoDB', icon: 'awsdynamodb' },
      { name: 'Amazon S3', icon: 'awss3' },
      { name: 'Amazon EC2', icon: 'awsec2' },
      { name: 'Python', icon: 'python' },
      { name: 'Flask', icon: 'flask' },
      { name: 'Vue 3', icon: 'vue' },
    ],
    accent: 'aqua',
    problem:
      'Subdivision water refilling stations needed concurrent order booking capped strictly at 15 deliveries per time slot while keeping household addresses private from public endpoints.',
    architecture:
      'Python 3.12 AWS Lambda backed by DynamoDB single-table TransactWriteItems with idempotent request keys, a Vue 3 + Tailwind portal hosted on Amazon S3, and an EC2 t3.micro Flask/Gunicorn/Nginx Rider & Owner dashboard gated by session auth and API keys.',
    outcome:
      'Demonstrates production AWS patterns including atomic concurrency control, least-privilege IAM, PII-stripped Lambda logs, and local Moto + pytest automated verification.',
    repoUrl: 'https://github.com/justinecasiano/AquaDash',
    demoMedia: {
      src: '/demos/aquadash-flow.gif',
      alt: 'AquaDash 3-tier AWS Lambda, DynamoDB, S3, and EC2 architecture flow',
      badge: 'AWS Architecture Flow',
    },
  },
];
