import type { TechIconId } from '@/components/icons/TechIcon';

export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'automation';

export interface ProjectItem {
  id: string;
  title: string;
  kind: 'Case Study' | 'Architecture Sample';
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
  repoUrl: string;
  previewNodes: string[];
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'ai', label: 'AI' },
  { id: 'automation', label: 'Automation' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'flowpulse',
    title: 'FlowPulse',
    kind: 'Architecture Sample',
    tagline: 'Webhook observability, dead-letter replay, and latency tracing for multi-step AI pipelines.',
    categories: ['fullstack', 'automation'],
    year: '2026',
    focusLabel: 'Webhook Replay',
    stack: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Redis', icon: 'redis' },
      { name: 'PostgreSQL', icon: 'postgres' },
    ],
    accent: 'sky',
    problem:
      'Teams chaining n8n and custom LLM webhooks had little visibility when upstream APIs rate-limited silently mid-run.',
    architecture:
      'FastAPI event proxy backed by Redis Streams feeding a Next.js payload diff inspector with idempotent replay and Slack alerts.',
    outcome:
      'Isolates failed webhook runs in one queue view so operators can inspect payloads and replay events safely without duplicating writes.',
    repoUrl: 'https://github.com/justinecasiano/flowpulse',
    previewNodes: ['Webhook Proxy', 'Redis Queue', 'Diff View', 'Replay'],
  },
  {
    id: 'aerodocs-ai',
    title: 'AeroDocs AI',
    kind: 'Architecture Sample',
    tagline: 'Citation-grounded RAG knowledge assistant with chunk confidence and source verification.',
    categories: ['ai', 'fullstack'],
    year: '2026',
    focusLabel: 'Grounded RAG',
    stack: [
      { name: 'React', icon: 'react' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Gemini API', icon: 'gemini' },
    ],
    accent: 'aqua',
    problem:
      'Engineering docs scattered across PDFs and Markdown repositories made onboarding slow and led to repeated support questions.',
    architecture:
      'Hybrid BM25 and pgvector semantic retrieval wrapped in a LangGraph citation verifier, streamed cleanly to a React reader.',
    outcome:
      'Pairs every generated answer with verifiable source chunks and confidence indicators before displaying the reply.',
    repoUrl: 'https://github.com/justinecasiano/aerodocs-ai',
    previewNodes: ['Doc Ingest', 'pgvector', 'Guardrail', 'Cited Stream'],
  },
  {
    id: 'opspilot',
    title: 'OpsPilot Agent',
    kind: 'Architecture Sample',
    tagline: 'Invoice extraction, purchase-order validation, and Slack human-in-the-loop approvals.',
    categories: ['automation', 'ai'],
    year: '2025',
    focusLabel: 'Ops Approval Bot',
    stack: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'OpenAI API', icon: 'openai' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Slack API', icon: 'slack' },
      { name: 'Webhooks', icon: 'webhooks' },
    ],
    accent: 'lime',
    problem:
      'Operations teams manually transcribed vendor PDF invoices into tracking sheets each week, inviting entry mismatches.',
    architecture:
      'Inbox webhook trigger feeds structured document extraction, purchase-order tolerance checks, and interactive Slack approval cards.',
    outcome:
      'Keeps a human reviewer in control of edge cases while turning routine invoice verification into a single-click Slack decision.',
    repoUrl: 'https://github.com/justinecasiano/opspilot-agent',
    previewNodes: ['Inbox Hook', 'Vision Parse', 'PO Check', 'Slack Action'],
  },
  {
    id: 'syncdesk',
    title: 'SyncDesk Portal',
    kind: 'Architecture Sample',
    tagline: 'Student and client project workspace with realtime milestones and scheduled digests.',
    categories: ['fullstack'],
    year: '2025',
    focusLabel: 'Realtime Workspace',
    stack: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Webhooks', icon: 'webhooks' },
    ],
    accent: 'sky',
    problem:
      'Freelance collaborators and student project groups juggled scattered chat threads and outdated docs to track milestones.',
    architecture:
      'Role-scoped Supabase Realtime workspace with optimistic UI state, row-level security policies, and automated status digests.',
    outcome:
      'Gives small teams one shared board for deliverables, status updates, and client handoffs without extra project-management overhead.',
    repoUrl: 'https://github.com/justinecasiano/syncdesk',
    previewNodes: ['Realtime DB', 'RLS Auth', 'Webhooks', 'Weekly Digest'],
  },
];
