export type FAGuideRole = 'user' | 'assistant';

export type FAGuideMessage =
  | TextMessage
  | ActionMessage
  | CandidateListMessage;

interface BaseMessage {
  id: string;
  role: FAGuideRole;
  createdAt: number;
  /** Adaptive next-step prompts emitted with this reply (assistant only). */
  followups?: string[];
}

export interface TextMessage extends BaseMessage {
  kind: 'text';
  text: string;
}

export interface ActionMessage extends BaseMessage {
  kind: 'action';
  text: string;
  /** Action button label */
  actionLabel: string;
  /** Route to navigate to when action is invoked */
  actionRoute: string;
}

/** A reply that includes a list of candidate cards rendered inline. */
export interface CandidateListMessage extends BaseMessage {
  kind: 'candidate_list';
  /** Headline / intro line above the list. */
  text: string;
  candidates: CandidateListItem[];
}

export interface CandidateListItem {
  id: string;
  name: string;
  position: string;
  employer: string;
  /** One-line reason this candidate is in the list (e.g. "5 days in queue · urgent"). */
  note: string;
  /** Highlight tone — drives the color of the right-side accent. */
  tone?: 'urgent' | 'warning' | 'info';
}

/** Live context FA Guide receives from the app shell. */
export interface FAGuideContextSnapshot {
  /** Current pathname */
  route: string;
  /** Friendly screen label (e.g., "Adjudicator home — John Smith") */
  screenLabel: string;
  /** Optional candidate id when on a candidate-specific screen */
  candidateId?: string;
  /** Optional human description of what's on screen for summarization */
  description?: string;
}
