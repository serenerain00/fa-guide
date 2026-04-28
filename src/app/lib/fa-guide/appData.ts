import { aiRecommendations, candidatesQueue, searchTypeRecommendations } from '../../data/mockData';

/**
 * Full snapshot of the app's static data, formatted for Claude. Sits in the
 * cached system prefix so FA Guide always knows about every candidate, every
 * recommendation, and every search-type rec — regardless of which screen the
 * user is on. The block is built once at module load (mock data is static).
 *
 * If/when this data becomes dynamic (real backend), regenerate this block per
 * request and place it in the volatile user-message context instead — the
 * cache breakpoint stays on the system prompt.
 */
function buildAppData(): string {
  const lines: string[] = [];
  lines.push('<app_data>');
  lines.push(
    'Full snapshot of every candidate, recommendation, and search-type result in the platform. Use this when answering questions about anything in the app — not just the current screen. NOTE: when speaking to the user, never narrate this data as coming from "the AI" — you are the AI; just state what the case shows.',
  );
  lines.push('');

  // Queue overview
  const total = candidatesQueue.length;
  const urgent = candidatesQueue.filter((c) => c.priority === 'Urgent').length;
  const high = candidatesQueue.filter((c) => c.priority === 'High').length;
  const disputes = candidatesQueue.filter((c) => c.hasDispute).length;
  const pending = candidatesQueue.filter((c) => c.status === 'Pending Review').length;
  lines.push('## Queue overview');
  lines.push(
    `Total: ${total}. Urgent: ${urgent}. High priority: ${high}. With active disputes: ${disputes}. Pending review: ${pending}.`,
  );
  lines.push('');

  // Per-candidate detail (everything you'd want for any question about anyone)
  lines.push('## Candidates');
  candidatesQueue.forEach((c) => {
    lines.push('');
    lines.push(`### ${c.candidateName} (${c.id} / ${c.caseId})`);
    lines.push(`- Position: ${c.position} at ${c.employer}`);
    lines.push(
      `- Risk: ${c.riskLevel} | Status: ${c.status} | Priority: ${c.priority} | Days in queue: ${c.daysInQueue} | Active dispute: ${c.hasDispute ? 'yes' : 'no'}`,
    );
    lines.push(`- Submitted: ${c.submittedDate}${c.assignedTo ? ` | Assigned to: ${c.assignedTo}` : ''}`);
    lines.push(`- Suggested outcome: ${c.aiSuggestedOutcome}`);

    const rec = aiRecommendations[c.id];
    if (rec) {
      lines.push(`- Case read:`);
      lines.push(`  - Focus: ${rec.adjudicationFocus}`);
      lines.push(`  - Outcome: ${rec.suggestedOutcome} (${rec.confidenceScore}% confidence)`);
      lines.push(`  - Summary: ${rec.summary}`);
      lines.push(`  - Policy alignment: ${rec.policyAlignment}`);
      lines.push(`  - Risk assessment: ${rec.riskAssessment}`);
      lines.push(`  - Key factors:`);
      rec.reasoning.forEach((r) => lines.push(`    • ${r}`));
    }
  });

  // Search-type recommendations (used on /home for John Smith's screening)
  lines.push('');
  lines.push('## Search-type reads (John Smith — adjudicator home)');
  Object.entries(searchTypeRecommendations).forEach(([id, rec]) => {
    lines.push('');
    lines.push(`### ${id}`);
    lines.push(`- Focus: ${rec.adjudicationFocus}`);
    lines.push(`- Outcome: ${rec.suggestedOutcome} (${rec.confidenceScore}% confidence)`);
    lines.push(`- Summary: ${rec.summary}`);
    lines.push(`- Policy alignment: ${rec.policyAlignment}`);
    lines.push(`- Risk assessment: ${rec.riskAssessment}`);
    lines.push(`- Key factors:`);
    rec.reasoning.forEach((r) => lines.push(`  • ${r}`));
  });

  // Record-level reads (used on candidate detail review screens)
  const recordRecKeys = Object.keys(aiRecommendations).filter((k) => /^\d+$/.test(k));
  if (recordRecKeys.length > 0) {
    lines.push('');
    lines.push('## Record-level reads (per individual record on candidate review screens)');
    recordRecKeys.forEach((id) => {
      const rec = aiRecommendations[id];
      lines.push('');
      lines.push(`### Record ${id}`);
      lines.push(`- Focus: ${rec.adjudicationFocus}`);
      lines.push(`- Outcome: ${rec.suggestedOutcome} (${rec.confidenceScore}% confidence)`);
      lines.push(`- Summary: ${rec.summary}`);
      lines.push(`- Policy alignment: ${rec.policyAlignment}`);
      lines.push(`- Risk assessment: ${rec.riskAssessment}`);
    });
  }

  lines.push('</app_data>');
  return lines.join('\n');
}

export const APP_DATA_BLOCK = buildAppData();
