import Anthropic from '@anthropic-ai/sdk';

/**
 * Anthropic client for FA Guide. Demo-only — the API key is embedded in the
 * bundle via Vite's VITE_-prefix env. For production, route messages through
 * a server proxy and remove `dangerouslyAllowBrowser`.
 */

let cached: Anthropic | null = null;

export interface ClaudeConfig {
  apiKey: string;
  model: string;
}

export function getClaudeConfig(): ClaudeConfig | null {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) return null;
  // Haiku 4.5 — lowest-latency 4.x for short conversational replies. Doesn't
  // support extended thinking or the `effort` param; both are unnecessary
  // for FA Guide's grounded summarization workload.
  return { apiKey, model: 'claude-haiku-4-5' };
}

export function getClaudeClient(): { client: Anthropic; model: string } | null {
  const config = getClaudeConfig();
  if (!config) return null;
  if (!cached) {
    cached = new Anthropic({ apiKey: config.apiKey, dangerouslyAllowBrowser: true });
  }
  return { client: cached, model: config.model };
}
