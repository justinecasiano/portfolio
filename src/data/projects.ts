import type { TechIconId } from '@/components/icons/TechIcon';

export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'automation';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  year: string;
  metric: string;
  stack: { name: string; icon: TechIconId }[];
  accent: 'sky' | 'aqua' | 'lime';
  problem: string;
  architecture: string;
  outcome: string;
  liveUrl: string;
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
    index: '01',
    title: 'FlowPulse',
    tagline: 'Real-time webhook observability, dead-letter replay, and latency tracing for multi-step AI pipelines.',
    categories: ['fullstack', 'automation'],
    year: '2026',
    metric: '99.4% retry recovery',
    stack: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Redis', icon: 'redis' },
      { name: 'PostgreSQL', icon: 'postgres' },
    ],
    accent: 'sky',
    problem:
      'Teams chaining n8n and custom LLM webhooks had zero visibility when third-party APIs rate-limited silently mid-run.',
    architecture:
      'Event proxy on FastAPI + Redis Streams feeding a Next.js live diff inspector with idempotent 1-click replay and Slack alerts.',
    outcome:
      'Cut broken-pipeline debugging from 45 minutes to under 2 minutes and auto-recovered 99.4% of transient failures.',
    liveUrl: 'https://example.com/flowpulse',
    repoUrl: 'https://github.com/justinecasiano/flowpulse',
    previewNodes: ['Webhook Proxy', 'Redis Queue', 'Diff View', '1-Click Replay'],
  },
  {
    id: 'aerodocs-ai',
    index: '02',
    title: 'AeroDocs AI',
    tagline: 'Citation-grounded RAG knowledge assistant with chunk confidence and hallucination guardrails.',
    categories: ['ai', 'fullstack'],
    year: '2026',
    metric: '1.3s median answer',
    stack: [
      { name: 'React', icon: 'react' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Gemini API', icon: 'gemini' },
    ],
    accent: 'aqua',
    problem:
      'Internal engineering wikis were scattered across PDFs and Markdown repos, slowing down onboarding with repeat questions.',
    architecture:
      'Hybrid BM25 + pgvector semantic retrieval wrapped in a LangGraph citation verifier, streamed cleanly to a React frontend.',
    outcome:
      'Returned verifiable inline citations in 1.3s median latency and cut repeat onboarding support pings by 61%.',
    liveUrl: 'https://example.com/aerodocs',
    repoUrl: 'https://github.com/justinecasiano/aerodocs-ai',
    previewNodes: ['Doc Ingest', 'pgvector', 'Guardrail', 'Cited Stream'],
  },
  {
    id: 'opspilot',
    index: '03',
    title: 'OpsPilot Agent',
    tagline: 'Autonomous invoice extraction, PO validation, and Slack human-in-the-loop approval bot.',
    categories: ['automation', 'ai'],
    year: '2025',
    metric: '−80% manual entry',
    stack: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'OpenAI API', icon: 'openai' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Slack API', icon: 'slack' },
      { name: 'Webhooks', icon: 'webhooks' },
    ],
    accent: 'lime',
    problem:
      'Operations staff manually transcribed dozens of vendor PDF invoices into tracking sheets every single week.',
    architecture:
      'Inbox trigger → structured vision extraction → PO tolerance validator → interactive Slack Approve/Reject actions.',
    outcome:
      'Eliminated 80% of manual ledger entry and dropped monthly reconciliation discrepancies to near zero.',
    liveUrl: 'https://example.com/opspilot',
    repoUrl: 'https://github.com/justinecasiano/opspilot-agent',
    previewNodes: ['Inbox Hook', 'Vision Parse', 'PO Check', 'Slack Action'],
  },
  {
    id: 'syncdesk',
    index: '04',
    title: 'SyncDesk Portal',
    tagline: 'Minimalist student & client project workspace with realtime milestones and automated digests.',
    categories: ['fullstack'],
    year: '2025',
    metric: '320+ active users',
    stack: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Webhooks', icon: 'webhooks' },
    ],
    accent: 'sky',
    problem:
      'Freelance collaborators and student teams juggled messy chat threads and stale docs just to track weekly milestones.',
    architecture:
      'Role-scoped Supabase Realtime workspace with optimistic UI updates, row-level security, and automated status webhooks.',
    outcome:
      'Used by 320+ campus developers and client collaborators with 99.9% uptime and sub-100ms route transitions.',
    liveUrl: 'https://example.com/syncdesk',
    repoUrl: 'https://github.com/justinecasiano/syncdesk',
    previewNodes: ['Realtime DB', 'RLS Auth', 'Webhooks', 'Weekly Digest'],
  },
];
