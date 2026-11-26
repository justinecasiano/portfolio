import type { TechIconId } from '@/components/icons/TechIcon';

export type WorkflowNodeKind = 'trigger' | 'transform' | 'ai' | 'router' | 'action';

export interface WorkflowNodeData {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  kind: WorkflowNodeKind;
  tool: string;
  icon: TechIconId;
  latencyMs: number;
  x: number;
  y: number;
  purpose: string;
  impact: string;
  samplePayload: Record<string, unknown>;
}

export interface WorkflowEdgeData {
  id: string;
  from: string;
  to: string;
  label?: string;
}

export interface WorkflowBlueprint {
  id: string;
  code: string;
  title: string;
  roleTag: string;
  summary: string;
  headlineMetric: string;
  tools: { name: string; icon: TechIconId }[];
  nodes: WorkflowNodeData[];
  edges: WorkflowEdgeData[];
}

export const WORKFLOWS: WorkflowBlueprint[] = [
  {
    id: 'lead-triage',
    code: '01',
    title: 'AI Lead Triage & CRM Sync',
    roleTag: 'AI Automation',
    summary: 'Validates inbound webhooks, enriches company context, scores intent via LLM, and routes replies automatically.',
    headlineMetric: '−82% manual triage time',
    tools: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'Gemini', icon: 'gemini' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'HubSpot', icon: 'hubspot' },
      { name: 'Slack', icon: 'slack' },
    ],
    nodes: [
      {
        id: 'lt-1',
        step: '01',
        title: 'Inbound Webhook',
        subtitle: 'Signed JSON intake',
        kind: 'trigger',
        tool: 'n8n Webhook',
        icon: 'n8n',
        latencyMs: 38,
        x: 11,
        y: 50,
        purpose: 'Captures signed form submissions in real time with HMAC verification and payload deduplication.',
        impact: '0 missed inquiries across 24/7 intake',
        samplePayload: {
          event: 'lead.submitted',
          company: 'Northstar Labs',
          email: 'ops@northstar.io',
          budgetTier: 'growth',
        },
      },
      {
        id: 'lt-2',
        step: '02',
        title: 'Domain Enrichment',
        subtitle: 'Company & stack lookup',
        kind: 'transform',
        tool: 'FastAPI Worker',
        icon: 'fastapi',
        latencyMs: 210,
        x: 33,
        y: 50,
        purpose: 'Fetches company size, live web stack, and domain signals concurrently before handing off to the model.',
        impact: '3.4× richer CRM records automatically',
        samplePayload: {
          domain: 'northstar.io',
          employees: 42,
          stack: ['Next.js', 'HubSpot', 'Slack'],
        },
      },
      {
        id: 'lt-3',
        step: '03',
        title: 'LLM Intent Scorer',
        subtitle: 'Strict JSON schema',
        kind: 'ai',
        tool: 'Gemini API',
        icon: 'gemini',
        latencyMs: 540,
        x: 56,
        y: 50,
        purpose: 'Evaluates lead fit against the ICP rubric using structured outputs and drafts a tailored first response.',
        impact: '94% routing precision vs. manual review',
        samplePayload: {
          score: 0.91,
          tier: 'hot',
          suggestedOwner: 'sales-apac',
          draftReady: true,
        },
      },
      {
        id: 'lt-4',
        step: '04A',
        title: 'CRM + Auto-Draft',
        subtitle: 'Score ≥ 0.80 branch',
        kind: 'action',
        tool: 'HubSpot + Gmail',
        icon: 'hubspot',
        latencyMs: 165,
        x: 84,
        y: 26,
        purpose: 'Upserts deal record with scored tags and stages a personalized Gmail draft ready for one-click send.',
        impact: '< 90s response SLA for qualified leads',
        samplePayload: {
          crmDealId: 'DL-4092',
          draftCreated: true,
          slaTimerSec: 84,
        },
      },
      {
        id: 'lt-5',
        step: '04B',
        title: 'Slack Approval Card',
        subtitle: 'Human-in-the-loop',
        kind: 'router',
        tool: 'Slack API',
        icon: 'slack',
        latencyMs: 95,
        x: 84,
        y: 74,
        purpose: 'Posts an interactive Slack Block Kit card for edge-case inquiries with Approve, Reassign, or Archive actions.',
        impact: 'Zero spam alerts reaching sales reps',
        samplePayload: {
          channel: '#inbound-triage',
          buttons: ['Approve Draft', 'Reassign', 'Archive'],
          status: 'delivered',
        },
      },
    ],
    edges: [
      { id: 'e-lt-1', from: 'lt-1', to: 'lt-2' },
      { id: 'e-lt-2', from: 'lt-2', to: 'lt-3' },
      { id: 'e-lt-3', from: 'lt-3', to: 'lt-4', label: '≥ 0.80' },
      { id: 'e-lt-4', from: 'lt-3', to: 'lt-5', label: 'Review' },
    ],
  },
  {
    id: 'rag-support',
    code: '02',
    title: 'Autonomous RAG Support Agent',
    roleTag: 'AI Engineer',
    summary: 'Retrieves grounded docs from pgvector, checks faithfulness guardrails, and either resolves or escalates tickets.',
    headlineMetric: '68% tier-1 auto-resolved',
    tools: [
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Zendesk', icon: 'zendesk' },
      { name: 'Linear', icon: 'linear' },
    ],
    nodes: [
      {
        id: 'rg-1',
        step: '01',
        title: 'Ticket Ingest',
        subtitle: 'PII redaction hook',
        kind: 'trigger',
        tool: 'FastAPI',
        icon: 'fastapi',
        latencyMs: 42,
        x: 11,
        y: 50,
        purpose: 'Normalizes customer message, strips sensitive PII tokens, and pulls workspace plan metadata.',
        impact: 'Zero raw PII sent to external models',
        samplePayload: {
          ticketId: 'TK-8821',
          intent: 'webhook_timeout',
          piiStripped: true,
        },
      },
      {
        id: 'rg-2',
        step: '02',
        title: 'Hybrid Vector Search',
        subtitle: 'BM25 + pgvector',
        kind: 'transform',
        tool: 'Supabase',
        icon: 'supabase',
        latencyMs: 118,
        x: 33,
        y: 50,
        purpose: 'Combines dense embeddings and keyword ranking over docs & changelogs to pull top 5 passages.',
        impact: 'Sub-120ms retrieval over 40k doc chunks',
        samplePayload: {
          topK: 5,
          topSimilarity: 0.93,
          sources: ['docs/webhooks.md#L42', 'docs/retries.md#L18'],
        },
      },
      {
        id: 'rg-3',
        step: '03',
        title: 'Grounded Draft + Gate',
        subtitle: 'Citation verifier',
        kind: 'ai',
        tool: 'LangGraph',
        icon: 'langgraph',
        latencyMs: 620,
        x: 56,
        y: 50,
        purpose: 'Generates a cited answer and runs a strict faithfulness check that blocks any unsupported claim.',
        impact: '0 unverified claims in production runs',
        samplePayload: {
          faithfulness: 0.96,
          citations: 2,
          policyPass: true,
        },
      },
      {
        id: 'rg-4',
        step: '04A',
        title: 'Send Verified Reply',
        subtitle: 'Confidence ≥ 0.88',
        kind: 'action',
        tool: 'Zendesk',
        icon: 'zendesk',
        latencyMs: 130,
        x: 84,
        y: 26,
        purpose: 'Delivers an immediate cited reply in Zendesk and logs resolution telemetry for continuous evals.',
        impact: '1.4s median first-response latency',
        samplePayload: {
          resolution: 'auto_replied',
          csatPrompted: true,
        },
      },
      {
        id: 'rg-5',
        step: '04B',
        title: 'Escalate With Brief',
        subtitle: 'Low confidence path',
        kind: 'router',
        tool: 'Linear',
        icon: 'linear',
        latencyMs: 110,
        x: 84,
        y: 74,
        purpose: 'Creates a Linear issue prefilled with retrieved docs, suspected cause, and a ready draft for engineering.',
        impact: 'Saves engineers ~6 mins per escalation',
        samplePayload: {
          linearIssue: 'ENG-319',
          prefilledSummary: true,
        },
      },
    ],
    edges: [
      { id: 'e-rg-1', from: 'rg-1', to: 'rg-2' },
      { id: 'e-rg-2', from: 'rg-2', to: 'rg-3' },
      { id: 'e-rg-3', from: 'rg-3', to: 'rg-4', label: 'Verified' },
      { id: 'e-rg-4', from: 'rg-3', to: 'rg-5', label: 'Escalate' },
    ],
  },
  {
    id: 'ops-sync',
    code: '03',
    title: 'Multi-Channel Ops & Reporting',
    roleTag: 'Full-Stack + Ops',
    summary: 'Syncs Stripe, GitHub, and vendor portals on a schedule into PostgreSQL dashboards and morning Slack digests.',
    headlineMetric: '10 hrs/wk ops saved',
    tools: [
      { name: 'GitHub', icon: 'github' },
      { name: 'Playwright', icon: 'playwright' },
      { name: 'Python', icon: 'python' },
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'Notion', icon: 'notion' },
    ],
    nodes: [
      {
        id: 'op-1',
        step: '01',
        title: 'Scheduled Trigger',
        subtitle: 'Daily 08:00 PHT',
        kind: 'trigger',
        tool: 'GitHub Actions',
        icon: 'github',
        latencyMs: 25,
        x: 11,
        y: 50,
        purpose: 'Starts an idempotent daily sync job guarded by a Redis distributed lock to prevent duplicate writes.',
        impact: '99.95% on-time scheduled runs',
        samplePayload: {
          schedule: '0 0 * * *',
          lockKey: 'ops-sync:2026-11-26',
          idempotent: true,
        },
      },
      {
        id: 'op-2',
        step: '02',
        title: 'Parallel Data Pull',
        subtitle: 'APIs + headless scrape',
        kind: 'transform',
        tool: 'Playwright + Node',
        icon: 'playwright',
        latencyMs: 410,
        x: 33,
        y: 50,
        purpose: 'Fetches Stripe revenue, PR throughput, and legacy vendor portals concurrently with exponential retry.',
        impact: 'Unified 4 fragmented dashboards into 1',
        samplePayload: {
          sourcesFetched: ['stripe', 'github', 'notion', 'vendor_portal'],
          retries: 0,
        },
      },
      {
        id: 'op-3',
        step: '03',
        title: 'Delta & Anomaly Digest',
        subtitle: 'AI trend synthesis',
        kind: 'ai',
        tool: 'Python + OpenAI',
        icon: 'python',
        latencyMs: 490,
        x: 56,
        y: 50,
        purpose: 'Computes week-over-week deltas, flags outliers, and formats a crisp 5-bullet founder brief.',
        impact: 'Surfaces anomalies 3 days earlier',
        samplePayload: {
          anomaliesDetected: 1,
          deltaMRR: '+6.4%',
          bulletsGenerated: 5,
        },
      },
      {
        id: 'op-4',
        step: '04A',
        title: 'Update Live Dashboard',
        subtitle: 'Postgres + ISR cache',
        kind: 'action',
        tool: 'PostgreSQL',
        icon: 'postgres',
        latencyMs: 120,
        x: 84,
        y: 26,
        purpose: 'Upserts normalized daily snapshots and revalidates Next.js edge cache for instant dashboard loads.',
        impact: 'Sub-50ms executive overview reads',
        samplePayload: {
          rowsUpserted: 128,
          cacheRevalidated: '/ops/overview',
        },
      },
      {
        id: 'op-5',
        step: '04B',
        title: 'Notion & Slack Pulse',
        subtitle: 'Morning team brief',
        kind: 'router',
        tool: 'Notion API',
        icon: 'notion',
        latencyMs: 140,
        x: 84,
        y: 74,
        purpose: 'Archives structured metrics in Notion and posts the morning executive digest into Slack.',
        impact: 'Eliminated weekly manual spreadsheet prep',
        samplePayload: {
          notionPageId: 'ntn-9941',
          slackDelivered: true,
        },
      },
    ],
    edges: [
      { id: 'e-op-1', from: 'op-1', to: 'op-2' },
      { id: 'e-op-2', from: 'op-2', to: 'op-3' },
      { id: 'e-op-3', from: 'op-3', to: 'op-4', label: 'Persist' },
      { id: 'e-op-4', from: 'op-3', to: 'op-5', label: 'Notify' },
    ],
  },
];
