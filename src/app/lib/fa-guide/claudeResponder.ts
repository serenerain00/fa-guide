import { getClaudeClient } from './claude';
import { FA_GUIDE_SYSTEM_PROMPT } from './systemPrompt';
import { APP_DATA_BLOCK } from './appData';
import { FA_GUIDE_TOOLS, TOOL_NAMES, filterAttributeToParams } from './claudeTools';
import { buildContextBlock } from './claudeContext';
import type { FAGuideContextSnapshot } from './types';

/** Side-effects FA Guide wants the host app to perform after the reply lands. */
export interface ClaudeSideEffects {
  navigate?: { route: string; delayMs?: number };
}

export interface ClaudeStreamHandlers {
  onTextDelta: (delta: string) => void;
}

export interface ClaudeReplyResult {
  text: string;
  effects: ClaudeSideEffects;
  /** Adaptive next-step prompts the model emitted via the suggest_followups tool. */
  followups?: string[];
}

interface ToolUseInput {
  route?: string;
  candidate_id?: string;
  field?: string;
  direction?: 'asc' | 'desc';
  attribute?: string;
  prompts?: string[];
}

/**
 * Single-turn streaming call to Claude. Two-block cached system prefix —
 * persona/voice + the full app data dump — so FA Guide always knows about
 * every candidate and recommendation regardless of which screen the user is
 * on. Per-request user message contains only screen-pointer + question.
 *
 * Tool surface is action + advisory:
 *   - navigate_to / sort_queue / filter_queue → side-effect URL changes
 *   - suggest_followups → adaptive next-step chips
 *
 * Returns null when Claude is not configured (no API key) — caller should
 * fall back to the local engine.
 */
export async function respondWithClaude(
  input: string,
  ctx: FAGuideContextSnapshot,
  handlers: ClaudeStreamHandlers,
): Promise<ClaudeReplyResult | null> {
  const setup = getClaudeClient();
  if (!setup) return null;
  const { client, model } = setup;

  const contextBlock = buildContextBlock(ctx);

  const stream = client.messages.stream({
    model,
    // Tight cap: 1-2 sentence default + tool calls (followups + optional
    // navigate). 250 tokens covers a 3-sentence answer and the tool overhead
    // while physically blocking ramble.
    max_tokens: 280,
    // Two-block cached prefix. cache_control on the LAST block caches
    // everything before it (tools → persona prompt → app data). After the
    // first request, all of this reads from cache at ~0.1× cost.
    system: [
      { type: 'text', text: FA_GUIDE_SYSTEM_PROMPT },
      { type: 'text', text: APP_DATA_BLOCK, cache_control: { type: 'ephemeral' } },
    ],
    tools: FA_GUIDE_TOOLS,
    messages: [
      {
        role: 'user',
        content: `${contextBlock}\n\nUser: ${input}`,
      },
    ],
  });

  // Strip `**bold**` markdown on the way to the bubble. The system prompt
  // tells Claude to emit plain text; this is defense-in-depth in case it
  // slips. `**` always comes in pairs and is unlikely to be split across
  // deltas, so a simple per-delta replace works without buffering.
  stream.on('text', (delta) => {
    const cleaned = delta.replace(/\*\*/g, '');
    if (cleaned) handlers.onTextDelta(cleaned);
  });

  let finalMessage;
  try {
    finalMessage = await stream.finalMessage();
  } catch (err) {
    console.warn('[FA Guide Claude] stream failed', err);
    return null;
  }

  let text = '';
  const effects: ClaudeSideEffects = {};
  let followups: string[] | undefined;

  for (const block of finalMessage.content) {
    if (block.type === 'text') {
      text += block.text.replace(/\*\*/g, '');
    } else if (block.type === 'tool_use') {
      const input = block.input as ToolUseInput;
      if (block.name === TOOL_NAMES.suggestFollowups) {
        if (Array.isArray(input.prompts) && input.prompts.length > 0) {
          followups = input.prompts.map((p) => String(p).trim()).filter(Boolean).slice(0, 4);
        }
      } else {
        const sideEffect = mapToolUse(block.name, input);
        if (sideEffect) Object.assign(effects, sideEffect);
      }
    }
  }

  return { text, effects, followups };
}

function mapToolUse(name: string, input: ToolUseInput): ClaudeSideEffects | null {
  switch (name) {
    case TOOL_NAMES.navigateTo: {
      let route = input.route ?? '';
      if (input.candidate_id) {
        route = `/candidate/${input.candidate_id}`;
      }
      if (!route) return null;
      return { navigate: { route } };
    }
    case TOOL_NAMES.sortQueue: {
      if (!input.field || !input.direction) return null;
      return { navigate: { route: `/?sort=${input.field}&dir=${input.direction}` } };
    }
    case TOOL_NAMES.filterQueue: {
      if (!input.attribute) return null;
      const params = filterAttributeToParams(input.attribute);
      const qs = new URLSearchParams();
      if (params.sort) qs.set('sort', params.sort);
      if (params.dir) qs.set('dir', params.dir);
      const route = qs.toString() ? `/?${qs.toString()}` : '/';
      return { navigate: { route } };
    }
    default:
      return null;
  }
}
