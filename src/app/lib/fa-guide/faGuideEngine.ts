import { candidatesQueue } from '../../data/mockData';
import type {
  ActionMessage,
  CandidateListItem,
  CandidateListMessage,
  FAGuideContextSnapshot,
  FAGuideMessage,
  TextMessage,
} from './types';

/**
 * Local intent engine — handles a small set of fast, deterministic intents
 * (greet, help, sort, structural navigate, bare candidate name) without
 * going through the LLM. For everything else, FAGuideContext falls back to
 * Claude (see claudeResponder.ts).
 *
 * The split exists so:
 *  - "hi FA Guide" stays instant and consistent
 *  - "open Sarah Mitchell" / "sort by priority" remain deterministic
 *  - hallucination risk is bounded for the open-ended question space only
 */

export interface EngineReply {
  messages: Omit<FAGuideMessage, 'id' | 'createdAt' | 'role'>[];
  followups?: string[];
  navigate?: { route: string; delayMs?: number };
}

const ROUTE_KEYWORDS: { keywords: string[]; route: string; label: string }[] = [
  { keywords: ['queue', 'candidates', 'list', 'dashboard'], route: '/', label: 'Candidates queue' },
  { keywords: ['home', 'screening', 'adjudicator'], route: '/home', label: 'Adjudicator home' },
];

function newId() {
  return Math.random().toString(36).slice(2, 11);
}

function asText(text: string): Omit<TextMessage, 'id' | 'createdAt' | 'role'> {
  return { kind: 'text', text };
}

function asAction(
  text: string,
  actionLabel: string,
  actionRoute: string,
): Omit<ActionMessage, 'id' | 'createdAt' | 'role'> {
  return { kind: 'action', text, actionLabel, actionRoute };
}

function asCandidateList(
  text: string,
  candidates: CandidateListItem[],
): Omit<CandidateListMessage, 'id' | 'createdAt' | 'role'> {
  return { kind: 'candidate_list', text, candidates };
}

function has(input: string, keywords: string[]): boolean {
  const lower = input.toLowerCase();
  return keywords.some((k) => lower.includes(k));
}

function findCandidateByName(input: string) {
  const lower = input.toLowerCase();
  return candidatesQueue.find((c) => {
    const parts = c.candidateName.toLowerCase().split(/\s+/);
    return parts.some((p) => p.length > 2 && lower.includes(p));
  });
}

function greeting(): string {
  const options = ['Hey.', 'Hi.', "What's up?", 'Yeah?'];
  return options[Math.floor(Math.random() * options.length)];
}

function help(): string {
  return 'Summarize a screen, weigh in on a decision, pull policy or reasoning, list urgent candidates, sort the queue, or jump you to a candidate. Mic works too.';
}

// ── Sort intent ────────────────────────────────────────────────────────────

type QueueSortField =
  | 'priority'
  | 'riskLevel'
  | 'daysInQueue'
  | 'candidateName'
  | 'status'
  | 'aiSuggestedOutcome'
  | 'employer'
  | 'submittedDate';

type SortDir = 'asc' | 'desc';

interface SortFieldSpec {
  field: QueueSortField;
  keywords: string[];
  defaultDir: SortDir;
  label: string;
}

const SORT_FIELD_SPECS: SortFieldSpec[] = [
  { field: 'priority', keywords: ['priority'], defaultDir: 'desc', label: 'priority' },
  { field: 'riskLevel', keywords: ['risk'], defaultDir: 'desc', label: 'risk level' },
  {
    field: 'daysInQueue',
    keywords: ['days', 'wait', 'longest', 'time in queue', 'oldest'],
    defaultDir: 'desc',
    label: 'days in queue',
  },
  {
    field: 'candidateName',
    keywords: ['name', 'candidate name', 'alphabetical', 'alphabetically'],
    defaultDir: 'asc',
    label: 'name',
  },
  { field: 'status', keywords: ['status'], defaultDir: 'asc', label: 'status' },
  {
    field: 'aiSuggestedOutcome',
    keywords: ['outcome', 'ai suggestion', 'ai outcome', 'recommendation', 'suggested'],
    defaultDir: 'asc',
    label: 'AI outcome',
  },
  { field: 'employer', keywords: ['employer', 'company'], defaultDir: 'asc', label: 'employer' },
  { field: 'submittedDate', keywords: ['submitted', 'date'], defaultDir: 'desc', label: 'submitted date' },
];

function parseSortIntent(
  input: string,
): { field: QueueSortField; direction: SortDir; label: string } | null {
  if (!has(input, ['sort', 'order by', 'rank', 'arrange'])) return null;
  const lower = input.toLowerCase();
  let direction: SortDir | null = null;
  if (has(lower, ['ascending', 'a to z', 'oldest first', 'low to high', 'low first', 'lowest first', 'asc'])) {
    direction = 'asc';
  }
  if (
    has(lower, [
      'descending',
      'z to a',
      'newest first',
      'high to low',
      'high first',
      'highest first',
      'top first',
      'desc',
    ])
  ) {
    direction = 'desc';
  }
  for (const spec of SORT_FIELD_SPECS) {
    if (has(lower, spec.keywords)) {
      return { field: spec.field, direction: direction ?? spec.defaultDir, label: spec.label };
    }
  }
  return null;
}

// ── Local dispatcher ────────────────────────────────────────────────────────

/**
 * Returns a local reply when the prompt clearly matches one of the fast,
 * deterministic intents. Returns null when the prompt should be routed to
 * Claude instead.
 */
export function respondLocal(input: string, ctx: FAGuideContextSnapshot): EngineReply | null {
  const t = input.trim();
  const lower = t.toLowerCase();

  // Welcome-card demo prompts — return rich candidate-list bubbles. These
  // run before any other intent so the canned splash-screen prompts always
  // produce the polished UI rather than falling through to Claude.

  // 1. Start Dates Warnings — candidates whose long queue time risks the start date.
  if (
    has(lower, ['miss their start', 'miss the start', 'miss start', 'start date']) &&
    !has(lower, ['policy', 'lookback'])
  ) {
    const atRisk = candidatesQueue
      .filter((c) => c.assignedTo === 'You' && c.daysInQueue >= 5)
      .sort((a, b) => b.daysInQueue - a.daysInQueue)
      .slice(0, 4)
      .map<CandidateListItem>((c) => ({
        id: c.id,
        name: c.candidateName,
        position: c.position,
        employer: c.employer,
        note: `${c.daysInQueue} days in queue · ${c.priority} priority`,
        tone: c.priority === 'Urgent' ? 'urgent' : 'warning',
      }));
    if (atRisk.length === 0) {
      return {
        messages: [asText('Nothing on your plate is at risk of missing a start date right now.')],
      };
    }
    return {
      messages: [
        asCandidateList(
          `${atRisk.length} on your queue may miss their start date if they're not adjudicated soon.`,
          atRisk,
        ),
      ],
      followups: ['Open the most urgent', 'Sort by days in queue'],
    };
  }

  // 2. Recent Order Changes — candidates with non-pending status (i.e., recent activity).
  if (
    has(lower, ['status change', 'recent order', 'recent change', 'changed in', 'last 3 days', 'past 3 days', "viewed in"])
  ) {
    const recent = candidatesQueue
      .filter((c) => c.status === 'In Review' || c.status === 'On Hold' || c.status === 'Completed')
      .slice(0, 4)
      .map<CandidateListItem>((c) => ({
        id: c.id,
        name: c.candidateName,
        position: c.position,
        employer: c.employer,
        note: `Status: ${c.status}${c.hasDispute ? ' · dispute filed' : ''}`,
        tone: c.status === 'On Hold' ? 'warning' : c.hasDispute ? 'urgent' : 'info',
      }));
    return {
      messages: [
        asCandidateList(
          `${recent.length} candidates you've touched have had status changes recently.`,
          recent,
        ),
      ],
      followups: ['Show me disputes', 'Open the queue'],
    };
  }

  // 3. Urgent Reviews — Urgent + High priority candidates assigned to "You".
  if (
    has(lower, ['urgent review', 'urgently review', 'should i urgently', 'urgent orders']) ||
    (has(lower, ['urgent']) && has(lower, ['review', 'orders']))
  ) {
    const urgent = candidatesQueue
      .filter((c) => c.assignedTo === 'You' && (c.priority === 'Urgent' || c.priority === 'High'))
      .sort((a, b) => {
        const pri = { Urgent: 0, High: 1, Normal: 2 } as const;
        return pri[a.priority] - pri[b.priority] || b.daysInQueue - a.daysInQueue;
      })
      .slice(0, 4)
      .map<CandidateListItem>((c) => ({
        id: c.id,
        name: c.candidateName,
        position: c.position,
        employer: c.employer,
        note: `${c.priority} priority · ${c.daysInQueue} days in queue`,
        tone: c.priority === 'Urgent' ? 'urgent' : 'warning',
      }));
    if (urgent.length === 0) {
      return {
        messages: [asText('Nothing on your plate is flagged urgent right now — clean slate.')],
      };
    }
    return {
      messages: [
        asCandidateList(
          `${urgent.length} on your queue need priority review.`,
          urgent,
        ),
      ],
      followups: ['Open the most urgent', 'Sort by priority'],
    };
  }

  // Sort the queue — deterministic URL-driven action, no need for LLM.
  const sortIntent = parseSortIntent(t);
  if (sortIntent) {
    const dirWord = sortIntent.direction === 'asc' ? 'ascending' : 'descending';
    return {
      messages: [asText(`Sorted by ${sortIntent.label}, ${dirWord}.`)],
      navigate: { route: `/?sort=${sortIntent.field}&dir=${sortIntent.direction}` },
    };
  }

  // Greeting — short, casual ack. Strict regex so longer prompts that just
  // happen to start with "hi" don't get poached.
  if (/^(hi|hey|hello|yo|sup)( (fa guide|guide|frank))?\b[\s,.!?]*$/i.test(t)) {
    return { messages: [asText(greeting())] };
  }
  if (has(t, ['who are you'])) {
    return { messages: [asText('FA Guide — your adjudication co-pilot. I suggest, you decide.')] };
  }

  // Help — explicit ask only.
  if (has(t, ['what can you do', 'how do i use', 'use fa guide', 'your features', 'your tools', 'your capabilities', 'help me'])) {
    return { messages: [asText(help())] };
  }

  // Structural navigate — explicit verb + identifiable target.
  if (has(t, ['take me to', 'go to', 'open', 'show me', 'navigate'])) {
    const candidate = findCandidateByName(t);
    if (candidate) {
      const route = `/candidate/${candidate.id}`;
      return {
        messages: [asAction(`Opening ${candidate.candidateName}'s review now.`, `Open ${candidate.candidateName}`, route)],
        followups: ['Summarize this candidate', "What's the read?"],
        navigate: { route },
      };
    }
    const route = ROUTE_KEYWORDS.find((r) => has(t, r.keywords));
    if (route) {
      return {
        messages: [asAction(`Heading to ${route.label} now.`, `Open ${route.label}`, route.route)],
        navigate: { route: route.route },
      };
    }
  }

  // Bare candidate name — needs confirmation, return action button.
  const bareCandidate = findCandidateByName(t);
  if (bareCandidate && t.split(/\s+/).length <= 4) {
    return {
      messages: [
        asAction(
          `${bareCandidate.candidateName} — ${bareCandidate.position}, ${bareCandidate.riskLevel} risk, leaning "${bareCandidate.aiSuggestedOutcome}". Want to open the review?`,
          `Open ${bareCandidate.candidateName}`,
          `/candidate/${bareCandidate.id}`,
        ),
      ],
    };
  }

  // No local match — route to Claude.
  return null;
}

/** Card-style starter prompts for the welcome state. Returns null when the
 *  current screen should fall back to the simple chip-style starters. */
export interface PromptCard {
  /** Short topic heading (3-4 words). */
  title: string;
  /** Full natural-language prompt sent when the card is tapped. */
  prompt: string;
}

export function starterPromptCards(ctx: FAGuideContextSnapshot): PromptCard[] | null {
  if (ctx.route === '/') {
    return [
      {
        title: 'Start Dates Warnings',
        prompt: 'Check if there are people assigned to me who may miss their start date.',
      },
      {
        title: 'Recent Order Changes',
        prompt: "Were there status changes of people I've viewed in the last 3 days?",
      },
      {
        title: 'Urgent Reviews',
        prompt: 'Are there orders assigned to me that I should urgently review?',
      },
    ];
  }
  if (ctx.route === '/home') {
    return [
      {
        title: 'Background Status',
        prompt: "Where are we on John Smith's background check and what's blocking it?",
      },
      {
        title: 'Decision Help',
        prompt: 'Help me decide on John Smith based on what we have so far.',
      },
      {
        title: 'Policy Lookup',
        prompt: 'What policy applies to a hold on employment verification?',
      },
    ];
  }
  if (ctx.route.startsWith('/candidate/')) {
    return [
      {
        title: 'Case Read',
        prompt: 'Give me your read on this candidate.',
      },
      {
        title: 'Decision Help',
        prompt: 'Should this candidate be approved given the records on file?',
      },
      {
        title: 'Policy Reference',
        prompt: 'What lookback and policy guidance applies here?',
      },
    ];
  }
  return null;
}

/** Context-aware starter prompts shown as chips after a conversation begins. */
export function starterPrompts(ctx: FAGuideContextSnapshot): string[] {
  if (ctx.route.startsWith('/candidate/')) {
    return [
      'Summarize this candidate',
      'Should I approve?',
      'What policy applies here?',
      'Open the queue',
    ];
  }
  if (ctx.route === '/home') {
    return [
      'Summarize this background check',
      'Should I approve John Smith?',
      'Why is employment on hold?',
      'Open the queue',
    ];
  }
  return [
    'Summarize the queue',
    'Who needs urgent review?',
    'Open Sarah Mitchell',
    'How do I use FA Guide?',
  ];
}

/**
 * Wrap engine messages with stable ids + timestamps. Caller adds role.
 * Attaches `reply.followups` to the FIRST assistant message so the panel can
 * surface them as adaptive suggestion chips.
 */
export function materialize(reply: EngineReply, role: 'user' | 'assistant'): FAGuideMessage[] {
  return reply.messages.map((m, i) => {
    const base = { ...m, id: newId(), createdAt: Date.now(), role } as FAGuideMessage;
    if (i === 0 && role === 'assistant' && reply.followups && reply.followups.length > 0) {
      base.followups = reply.followups;
    }
    return base;
  });
}

export const faGuideIds = { new: newId };
