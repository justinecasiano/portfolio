import type { TechIconId } from '@/components/icons/TechIcon';

export type StackCategory = 'all' | 'fullstack' | 'ai' | 'automation' | 'infra';

export interface StackItem {
  id: string;
  icon: TechIconId;
  name: string;
  category: Exclude<StackCategory, 'all'>;
  note: string;
  row: 1 | 2;
}

export const STACK_FILTERS: { id: StackCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'ai', label: 'AI & LLMs' },
  { id: 'automation', label: 'Automation' },
  { id: 'infra', label: 'Data & Infra' },
];

export const STACK_ITEMS: StackItem[] = [
  // Row 1
  { id: 'ts', icon: 'ts', name: 'TypeScript', category: 'fullstack', note: 'End-to-end strict types', row: 1 },
  { id: 'react', icon: 'react', name: 'React', category: 'fullstack', note: 'Interactive UI architecture', row: 1 },
  { id: 'nextjs', icon: 'nextjs', name: 'Next.js', category: 'fullstack', note: 'SSR, App Router & API routes', row: 1 },
  { id: 'n8n', icon: 'n8n', name: 'n8n', category: 'automation', note: 'Self-hosted workflow orchestration', row: 1 },
  { id: 'python', icon: 'python', name: 'Python', category: 'ai', note: 'AI agents, ETL & backend APIs', row: 1 },
  { id: 'langgraph', icon: 'langgraph', name: 'LangGraph', category: 'ai', note: 'Stateful multi-agent graphs', row: 1 },
  { id: 'tailwind', icon: 'tailwind', name: 'Tailwind CSS', category: 'fullstack', note: 'Design tokens & fluid layouts', row: 1 },
  { id: 'gemini', icon: 'gemini', name: 'Gemini API', category: 'ai', note: 'Structured JSON & multimodal reasoning', row: 1 },
  { id: 'openai', icon: 'openai', name: 'OpenAI API', category: 'ai', note: 'Tool calling & agentic workflows', row: 1 },
  { id: 'three', icon: 'three', name: 'Three.js / R3F', category: 'fullstack', note: 'Interactive 3D web graphics', row: 1 },

  // Row 2
  { id: 'nodejs', icon: 'nodejs', name: 'Node.js', category: 'fullstack', note: 'Async workers & microservices', row: 2 },
  { id: 'fastapi', icon: 'fastapi', name: 'FastAPI', category: 'ai', note: 'High-speed AI inference services', row: 2 },
  { id: 'make', icon: 'make', name: 'Make', category: 'automation', note: 'Visual SaaS & CRM automation', row: 2 },
  { id: 'postgres', icon: 'postgres', name: 'PostgreSQL', category: 'infra', note: 'Relational + pgvector embeddings', row: 2 },
  { id: 'supabase', icon: 'supabase', name: 'Supabase', category: 'infra', note: 'Auth, Realtime & edge functions', row: 2 },
  { id: 'playwright', icon: 'playwright', name: 'Playwright', category: 'automation', note: 'Browser automation & E2E testing', row: 2 },
  { id: 'redis', icon: 'redis', name: 'Redis', category: 'infra', note: 'Queues, locks & rate limiting', row: 2 },
  { id: 'webhooks', icon: 'webhooks', name: 'Webhooks', category: 'automation', note: 'Event-driven API choreography', row: 2 },
  { id: 'docker', icon: 'docker', name: 'Docker', category: 'infra', note: 'Reproducible service containers', row: 2 },
  { id: 'zapier', icon: 'zapier', name: 'Zapier', category: 'automation', note: 'Rapid business app triggers', row: 2 },
  { id: 'slack', icon: 'slack', name: 'Slack API', category: 'automation', note: 'Human-in-the-loop approval flows', row: 2 },
  { id: 'notion', icon: 'notion', name: 'Notion API', category: 'automation', note: 'Automated ops & knowledge sync', row: 2 },
];
