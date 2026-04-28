/**
 * Temporary keyword-based replies for the record-level AI chat UI.
 * Replace with server-side or client AI completion when wiring real models.
 */
export function getMockRecordChatReply(
  userMessage: string,
  selectedOutcome: string
): string {
  const q = userMessage.toLowerCase();

  if (q.includes('policy') || q.includes('violate')) {
    return "Based on the employer's policy guidelines, this record falls within acceptable parameters for the position. The offense occurred over 7 years ago and was a misdemeanor, which aligns with the company's look-back period and severity thresholds.";
  }
  if (q.includes('risk') || q.includes('concern')) {
    return 'The risk assessment indicates a low probability of future incidents. Key factors include: completion of all sentencing requirements, no subsequent offenses, and positive employment history since the incident.';
  }
  if (q.includes('recommend') || q.includes('decision')) {
    return `The AI recommends "${selectedOutcome}" based on the comprehensive analysis of the background check records, policy alignment, and risk factors. This decision balances compliance requirements with fair chance hiring practices.`;
  }
  return 'I can help you analyze this record in detail. You can ask me about policy compliance, risk assessment, legal considerations, or specific details about the charges and dispositions.';
}
