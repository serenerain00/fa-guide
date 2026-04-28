import type { AISuggestedOutcome } from '../types';

export interface NonEligibleSearchTypeRow {
  id: string;
  name: string;
  /** AI-suggested outcome for this item — drives badge styling via outcomes module. */
  outcome: AISuggestedOutcome;
}

/** Demo rows for EA home "items requiring review" selector. */
export const NON_ELIGIBLE_SEARCH_TYPES: NonEligibleSearchTypeRow[] = [
  { id: 'employment', name: 'Employment', outcome: 'On Hold' },
  { id: 'criminal-county', name: 'Criminal: County', outcome: 'Decisional' },
];
