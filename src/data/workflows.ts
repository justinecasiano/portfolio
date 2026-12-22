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
  nodeSummary: string;
  repoUrl?: string;
  tools: { name: string; icon: TechIconId }[];
  nodes: WorkflowNodeData[];
  edges: WorkflowEdgeData[];
}

export const WORKFLOWS: WorkflowBlueprint[] = [
  {
    id: 'voiceops',
    code: '01',
    title: 'VoiceOps: Voice-to-Action Assistant',
    roleTag: 'AI Automation',
    summary:
      'Turns one Telegram voice note into Notion tasks, Google Sheets ideas, and ready-to-review Gmail drafts automatically.',
    headlineMetric: 'Saves 30 to 60 mins/day',
    nodeSummary: 'Self-hosted n8n in Docker · 27 nodes · Safety guards + instant error alerts',
    repoUrl: 'https://github.com/justinecasiano/n8n-voiceops',
    tools: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Telegram', icon: 'telegram' },
      { name: 'Gemini API', icon: 'gemini' },
      { name: 'Notion', icon: 'notion' },
      { name: 'Google Sheets', icon: 'googlesheets' },
      { name: 'Gmail', icon: 'gmail' },
    ],
    nodes: [
      {
        id: 'vo-1',
        step: '01',
        title: 'Receive Voice Note',
        subtitle: 'Owner sends voice or text',
        kind: 'trigger',
        tool: 'Telegram Bot',
        icon: 'telegram',
        latencyMs: 45,
        x: 11,
        y: 50,
        purpose:
          'Listens for a voice note or text message in Telegram, checks that the sender is approved, and blocks oversized audio clips above 15 MB.',
        impact: 'Capture tasks and ideas hands-free in seconds',
        samplePayload: {
          source: 'Telegram Voice',
          authorized: true,
          withinLimit: true,
        },
      },
      {
        id: 'vo-2',
        step: '02',
        title: 'Transcribe Voice',
        subtitle: 'Turns speech into text',
        kind: 'transform',
        tool: 'Gemini AI',
        icon: 'gemini',
        latencyMs: 680,
        x: 33,
        y: 50,
        purpose:
          'Converts the voice recording into accurate text and adds today\'s date so phrases like "by Friday" or "tomorrow" resolve into real dates.',
        impact: 'No manual typing on your phone after calls',
        samplePayload: {
          transcript: 'Remind me to review Sarah\'s landing page by Friday...',
          todayIso: '2026-12-22',
        },
      },
      {
        id: 'vo-3',
        step: '03',
        title: 'Split Into Actions',
        subtitle: 'Sorts tasks, ideas & emails',
        kind: 'ai',
        tool: 'n8n + Gemini',
        icon: 'n8n',
        latencyMs: 820,
        x: 56,
        y: 50,
        purpose:
          'Reads one multi-topic message, separates every distinct task, content idea, and email request, and sends each one down its own branch.',
        impact: '1 voice note updates 3 business apps at once',
        samplePayload: {
          actionsExtracted: 3,
          routes: ['Notion Task', 'Sheets Idea', 'Gmail Draft'],
        },
      },
      {
        id: 'vo-4a',
        step: '04A',
        title: 'Add Task to Notion',
        subtitle: 'Saves task, priority & date',
        kind: 'action',
        tool: 'Notion',
        icon: 'notion',
        latencyMs: 220,
        x: 84,
        y: 17,
        purpose:
          'Creates a new task in Notion with the right priority level, resolved due date, and source tag so deliverables never slip through the cracks.',
        impact: 'Keeps client tasks organized automatically',
        samplePayload: {
          task: 'Review Sarah\'s landing page',
          priority: 'High',
          dueDate: '2026-12-25',
        },
      },
      {
        id: 'vo-4b',
        step: '04B',
        title: 'Save Idea to Sheets',
        subtitle: 'Logs post to Content Bank',
        kind: 'action',
        tool: 'Google Sheets',
        icon: 'googlesheets',
        latencyMs: 180,
        x: 84,
        y: 50,
        purpose:
          'Writes marketing and LinkedIn post ideas with a punchy hook and angle straight into the Google Sheets Content Bank tab.',
        impact: 'Captures content ideas before you forget them',
        samplePayload: {
          sheet: 'Ideas',
          platform: 'LinkedIn',
          status: 'Draft Idea',
        },
      },
      {
        id: 'vo-4c',
        step: '04C',
        title: 'Draft Email & Confirm',
        subtitle: 'Finds email & saves draft',
        kind: 'router',
        tool: 'Gmail + Telegram',
        icon: 'gmail',
        latencyMs: 340,
        x: 84,
        y: 83,
        purpose:
          'Looks up missing contact emails from Google Sheets, saves a polite reply in Gmail Drafts (never auto-sends blindly), and replies in Telegram confirming all completed actions.',
        impact: 'Faster client replies with human review',
        samplePayload: {
          contactLookup: 'Mark -> mark@acmecorp.com',
          mode: 'Gmail Draft (Safe)',
          confirmationSent: true,
        },
      },
    ],
    edges: [
      { id: 'e-vo-1', from: 'vo-1', to: 'vo-2' },
      { id: 'e-vo-2', from: 'vo-2', to: 'vo-3' },
      { id: 'e-vo-3', from: 'vo-3', to: 'vo-4a', label: 'Task' },
      { id: 'e-vo-4', from: 'vo-3', to: 'vo-4b', label: 'Idea' },
      { id: 'e-vo-5', from: 'vo-3', to: 'vo-4c', label: 'Email' },
    ],
  },
];
