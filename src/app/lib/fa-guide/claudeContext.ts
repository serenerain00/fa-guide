import type { FAGuideContextSnapshot } from './types';

/**
 * Per-request volatile context — just the pointer to "where is the user right
 * now." The full app data lives in the cached system prefix (see appData.ts),
 * so FA Guide already knows every candidate and recommendation. This block
 * only tells Claude which screen is active so answers can be grounded
 * ("the candidate on screen", "this candidate" etc.).
 */
export function buildContextBlock(ctx: FAGuideContextSnapshot): string {
  const lines: string[] = [`<screen_context>`];
  lines.push(`Current route: ${ctx.route}`);
  lines.push(`Screen: ${ctx.screenLabel}`);
  if (ctx.candidateId) {
    lines.push(`Candidate currently on screen: ${ctx.candidateId}`);
  }
  if (ctx.route === '/home') {
    lines.push(`On adjudicator home — reviewing John Smith's screening (search-type recs apply).`);
  }
  lines.push(`</screen_context>`);
  return lines.join('\n');
}
