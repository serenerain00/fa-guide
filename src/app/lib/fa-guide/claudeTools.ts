import type Anthropic from '@anthropic-ai/sdk';

/**
 * Tool definitions FA Guide exposes to Claude. Action-only — these all map to
 * UI side-effects (route changes / URL params), not data fetches. Data lives
 * in the per-request context payload, so we never need a multi-turn round-trip.
 *
 * The tool name strings are the contract between Claude and the engine —
 * keep them stable.
 */

export const TOOL_NAMES = {
  navigateTo: 'navigate_to',
  sortQueue: 'sort_queue',
  filterQueue: 'filter_queue',
  suggestFollowups: 'suggest_followups',
} as const;

export type ToolName = (typeof TOOL_NAMES)[keyof typeof TOOL_NAMES];

export const FA_GUIDE_TOOLS: Anthropic.Tool[] = [
  {
    name: TOOL_NAMES.navigateTo,
    description:
      'Navigate the user to a specific screen in the app. Use when the user explicitly asks to "open", "go to", "show", "take me to", or "navigate" to somewhere. For candidates, prefer specifying candidate_id when you can identify them; otherwise use route directly.',
    input_schema: {
      type: 'object',
      properties: {
        route: {
          type: 'string',
          description:
            'Either a known route ("/" for the candidates queue, "/home" for the adjudicator home) or "/candidate/{id}" for a specific candidate review.',
        },
        candidate_id: {
          type: 'string',
          description:
            'When navigating to a candidate, their id (e.g. "cand-001"). If provided, the engine constructs the candidate route from this.',
        },
      },
      required: ['route'],
    },
  },
  {
    name: TOOL_NAMES.sortQueue,
    description:
      'Sort the candidates queue by a column. Use when the user asks to sort, order, or rank the queue. Field choices map to the queue table columns.',
    input_schema: {
      type: 'object',
      properties: {
        field: {
          type: 'string',
          enum: [
            'priority',
            'riskLevel',
            'daysInQueue',
            'candidateName',
            'status',
            'aiSuggestedOutcome',
            'employer',
            'submittedDate',
          ],
          description: 'The column to sort by.',
        },
        direction: {
          type: 'string',
          enum: ['asc', 'desc'],
          description:
            'Sort direction. Default desc for priority/risk/days/submittedDate (most concerning first); default asc for name/employer/status/outcome.',
        },
      },
      required: ['field', 'direction'],
    },
  },
  {
    name: TOOL_NAMES.filterQueue,
    description:
      'Filter the candidates queue by a single attribute (e.g. show only urgent, only disputes). Returns the user to / with the filter applied.',
    input_schema: {
      type: 'object',
      properties: {
        attribute: {
          type: 'string',
          enum: ['urgent', 'disputes', 'pending', 'completed', 'high_risk'],
          description: 'The slice to show.',
        },
      },
      required: ['attribute'],
    },
  },
  {
    name: TOOL_NAMES.suggestFollowups,
    description:
      'Suggest 2-3 likely next-step prompts the user might want to ask given the reply you just gave. CALL THIS ON EVERY RESPONSE. Each prompt is a short, tappable phrase (≤6 words) — questions or commands the user could naturally say next. Examples: "Show me the policy", "Why that confidence?", "Open the queue". The UI surfaces these as quick-tap chips.',
    input_schema: {
      type: 'object',
      properties: {
        prompts: {
          type: 'array',
          items: { type: 'string' },
          description: 'Array of 2-3 short phrases (≤6 words each).',
          minItems: 2,
          maxItems: 4,
        },
      },
      required: ['prompts'],
    },
  },
];

/** Map a filter attribute keyword to the same URL pattern the queue page reads. */
export function filterAttributeToParams(attribute: string): { sort?: string; dir?: 'asc' | 'desc' } {
  switch (attribute) {
    case 'urgent':
      return { sort: 'priority', dir: 'desc' };
    case 'disputes':
      // No native dispute filter today — closest signal is sorting by AI outcome
      // (most-concerning-first surfaces disputes near the top).
      return { sort: 'aiSuggestedOutcome', dir: 'asc' };
    case 'pending':
      return { sort: 'status', dir: 'asc' };
    case 'completed':
      return { sort: 'status', dir: 'desc' };
    case 'high_risk':
      return { sort: 'riskLevel', dir: 'desc' };
    default:
      return {};
  }
}
