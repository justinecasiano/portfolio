import type { TechIconId } from '@/components/icons/TechIcon';

export type StackCategory = 'all' | 'languages' | 'frameworks' | 'automation' | 'cloud';

export interface StackItem {
  id: string;
  icon: TechIconId;
  name: string;
  category: Exclude<StackCategory, 'all'>;
  note: string;
  row: 1 | 2 | 3;
}

export const STACK_FILTERS: { id: StackCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'automation', label: 'AI & Automation' },
  { id: 'cloud', label: 'Cloud & Tools' },
];

export const STACK_ITEMS: StackItem[] = [
  // Row 1: Core Web Languages & Frameworks (15 items)
  { id: 'ts', icon: 'ts', name: 'TypeScript', category: 'languages', note: 'End-to-end strict typing across web apps', row: 1 },
  { id: 'js', icon: 'js', name: 'JavaScript', category: 'languages', note: 'Web clients, Express APIs & Apps Script', row: 1 },
  { id: 'python', icon: 'python', name: 'Python', category: 'languages', note: 'AWS Lambda backends, Flask & pytest suites', row: 1 },
  { id: 'html5', icon: 'html5', name: 'HTML5', category: 'languages', note: 'Semantic accessible web markup', row: 1 },
  { id: 'css3', icon: 'css3', name: 'CSS3', category: 'languages', note: 'Responsive layouts, theming & animations', row: 1 },
  { id: 'react', icon: 'react', name: 'React 19', category: 'frameworks', note: 'Component-driven web interfaces & React-Luau', row: 1 },
  { id: 'nextjs', icon: 'nextjs', name: 'Next.js 15', category: 'frameworks', note: 'App Router, SSR guards & static sites', row: 1 },
  { id: 'vue', icon: 'vue', name: 'Vue 3', category: 'frameworks', note: 'S3-hosted cloud customer portals', row: 1 },
  { id: 'tailwind', icon: 'tailwind', name: 'Tailwind CSS', category: 'frameworks', note: 'Design systems & responsive UI styling', row: 1 },
  { id: 'shadcn', icon: 'shadcn', name: 'shadcn/ui', category: 'frameworks', note: 'Accessible Radix UI component primitives', row: 1 },
  { id: 'gsap', icon: 'gsap', name: 'GSAP', category: 'frameworks', note: 'ScrollTrigger & GPU-composited motion', row: 1 },
  { id: 'nodejs', icon: 'nodejs', name: 'Node.js', category: 'frameworks', note: 'REST APIs, PDF pipelines & SSE streams', row: 1 },
  { id: 'express', icon: 'express', name: 'Express.js', category: 'frameworks', note: 'Rate-limited backend API endpoints', row: 1 },
  { id: 'flask', icon: 'flask', name: 'Flask', category: 'frameworks', note: 'EC2 rider & owner ops dashboards', row: 1 },
  { id: 'vite', icon: 'vite', name: 'Vite', category: 'cloud', note: 'Fast frontend builds & dev bundling', row: 1 },

  // Row 2: AI Automation, Workspace APIs & Mobile/Game Languages (17 items)
  { id: 'n8n', icon: 'n8n', name: 'n8n', category: 'automation', note: 'Self-hosted AI workflow orchestration', row: 2 },
  { id: 'gemini', icon: 'gemini', name: 'Gemini API', category: 'automation', note: 'Audio transcription & structured JSON parsing', row: 2 },
  { id: 'claude', icon: 'claude', name: 'Claude', category: 'automation', note: 'AI engineering & workflow prompt design', row: 2 },
  { id: 'telegram', icon: 'telegram', name: 'Telegram API', category: 'automation', note: 'Voice & chat triggers with instant replies', row: 2 },
  { id: 'gmail', icon: 'gmail', name: 'Gmail API', category: 'automation', note: 'Automated draft-only email workflows', row: 2 },
  { id: 'googlesheets', icon: 'googlesheets', name: 'Google Sheets API', category: 'automation', note: 'Automated logging & contact lookup tables', row: 2 },
  { id: 'googledrive', icon: 'googledrive', name: 'Google Drive API', category: 'automation', note: 'Automated folder provisioning & PDF storage', row: 2 },
  { id: 'googleappsscript', icon: 'googleappsscript', name: 'Apps Script', category: 'automation', note: 'Serverless Google Workspace sync endpoints', row: 2 },
  { id: 'notion', icon: 'notion', name: 'Notion API', category: 'automation', note: 'Automated task & workspace syncing', row: 2 },
  { id: 'webhooks', icon: 'webhooks', name: 'REST & Webhooks', category: 'automation', note: 'Event-driven integrations & SSE streams', row: 2 },
  { id: 'kotlin', icon: 'kotlin', name: 'Kotlin', category: 'languages', note: 'Native Android apps with MVI & Coroutines', row: 2 },
  { id: 'jetpackcompose', icon: 'jetpackcompose', name: 'Jetpack Compose', category: 'frameworks', note: 'Declarative Material 3 Android UI', row: 2 },
  { id: 'flutter', icon: 'flutter', name: 'Flutter', category: 'frameworks', note: 'Cross-platform LMS with BLoC / Cubit', row: 2 },
  { id: 'dart', icon: 'dart', name: 'Dart', category: 'languages', note: 'Offline-first Flutter mobile apps', row: 2 },
  { id: 'java', icon: 'java', name: 'Java', category: 'languages', note: 'Infotechnolympics Champion algorithmic coding', row: 2 },
  { id: 'csharp', icon: 'csharp', name: 'C#', category: 'languages', note: 'Competitive programming & Unity scripting', row: 2 },
  { id: 'lua', icon: 'lua', name: 'Luau', category: 'languages', note: 'Strictly typed Roblox Studio game systems', row: 2 },

  // Row 3: Cloud, Databases, DevOps & Game Engines (16 items)
  { id: 'aws', icon: 'aws', name: 'AWS', category: 'cloud', note: '3-tier serverless & EC2 cloud deployments', row: 3 },
  { id: 'awslambda', icon: 'awslambda', name: 'AWS Lambda', category: 'cloud', note: 'Python serverless APIs & least-privilege IAM', row: 3 },
  { id: 'awsdynamodb', icon: 'awsdynamodb', name: 'DynamoDB', category: 'cloud', note: 'Single-table atomic TransactWriteItems', row: 3 },
  { id: 'awss3', icon: 'awss3', name: 'Amazon S3', category: 'cloud', note: 'Static portal hosting & bucket policies', row: 3 },
  { id: 'awsec2', icon: 'awsec2', name: 'Amazon EC2', category: 'cloud', note: 'Gunicorn + Nginx Linux server deployments', row: 3 },
  { id: 'googlecloud', icon: 'googlecloud', name: 'Google Cloud', category: 'cloud', note: 'OAuth 2.0 & Workspace API integrations', row: 3 },
  { id: 'supabase', icon: 'supabase', name: 'Supabase', category: 'cloud', note: 'Auth, PostgreSQL, Storage, Realtime & Edge', row: 3 },
  { id: 'postgres', icon: 'postgres', name: 'PostgreSQL', category: 'cloud', note: 'Relational schemas, RLS policies & RPCs', row: 3 },
  { id: 'docker', icon: 'docker', name: 'Docker', category: 'cloud', note: 'Self-hosted n8n containers & env isolation', row: 3 },
  { id: 'vercel', icon: 'vercel', name: 'Vercel', category: 'cloud', note: 'Next.js & Vite production deployments', row: 3 },
  { id: 'git', icon: 'git', name: 'Git', category: 'cloud', note: 'Version control across code & workflow JSON', row: 3 },
  { id: 'githubactions', icon: 'githubactions', name: 'GitHub Actions', category: 'cloud', note: 'CI checks, linting & automated APK releases', row: 3 },
  { id: 'playwright', icon: 'playwright', name: 'Playwright', category: 'cloud', note: 'End-to-end browser verification tests', row: 3 },
  { id: 'roblox', icon: 'roblox', name: 'Roblox Studio', category: 'cloud', note: '3D multiplayer systems with Rojo & Wally', row: 3 },
  { id: 'unity', icon: 'unity', name: 'Unity', category: 'cloud', note: 'C# interactive 3D game development', row: 3 },
];
