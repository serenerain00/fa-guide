import { CheckCircle, AlertCircle, XCircle, Clock, ScaleIcon } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import type { AISuggestedOutcome } from '../types';

export type DecisionOutcome = 'approve' | 'review' | 'disqualify';

export interface OutcomeVisual {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** CSS variable for the strong/foreground color */
  color: string;
  /** CSS variable for the soft/background tint */
  softBg: string;
}

/** Visuals for the user's decision options (radio + commit). */
export const DECISION_OUTCOMES: Record<DecisionOutcome, OutcomeVisual> = {
  approve: {
    label: 'Approve',
    icon: CheckCircle,
    color: 'var(--outcome-approve)',
    softBg: 'var(--outcome-approve-soft)',
  },
  review: {
    label: 'Mark for review',
    icon: AlertCircle,
    color: 'var(--outcome-review)',
    softBg: 'var(--outcome-review-soft)',
  },
  disqualify: {
    label: 'Disqualify',
    icon: XCircle,
    color: 'var(--outcome-disqualify)',
    softBg: 'var(--outcome-disqualify-soft)',
  },
};

/** Visuals for AI-suggested outcomes (badges, anchored suggestion banner). */
export const AI_OUTCOME_VISUALS: Record<AISuggestedOutcome, OutcomeVisual> = {
  Eligible: {
    label: 'Eligible',
    icon: CheckCircle,
    color: 'var(--outcome-approve)',
    softBg: 'var(--outcome-approve-soft)',
  },
  'Needs Review': {
    label: 'Needs review',
    icon: AlertCircle,
    color: 'var(--outcome-review)',
    softBg: 'var(--outcome-review-soft)',
  },
  'Potential Disqualification': {
    label: 'Potential disqualification',
    icon: XCircle,
    color: 'var(--outcome-disqualify)',
    softBg: 'var(--outcome-disqualify-soft)',
  },
  'On Hold': {
    label: 'On hold',
    icon: Clock,
    color: 'var(--outcome-hold)',
    softBg: 'var(--outcome-hold-soft)',
  },
  Decisional: {
    label: 'Decisional',
    icon: ScaleIcon,
    color: 'var(--outcome-decisional)',
    softBg: 'var(--outcome-decisional-soft)',
  },
};

/** Map an AI-suggested outcome to the user's commit-decision option. */
export const AI_TO_DECISION: Record<AISuggestedOutcome, DecisionOutcome> = {
  Eligible: 'approve',
  'Needs Review': 'review',
  'Potential Disqualification': 'disqualify',
  'On Hold': 'review',
  Decisional: 'review',
};

export { confidenceColor } from './ai/confidenceStyle';
