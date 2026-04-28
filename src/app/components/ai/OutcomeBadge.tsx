import { AI_OUTCOME_VISUALS } from '../../lib/outcomes';
import type { AISuggestedOutcome } from '../../types';
import { cn } from '../ui/utils';

interface OutcomeBadgeProps {
  outcome: AISuggestedOutcome;
  size?: 'sm' | 'md';
  className?: string;
}

/** Token-driven badge for AI-suggested outcomes. */
export function OutcomeBadge({ outcome, size = 'sm', className }: OutcomeBadgeProps) {
  const visual = AI_OUTCOME_VISUALS[outcome];
  const Icon = visual.icon;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        className,
      )}
      style={{ backgroundColor: visual.softBg, color: visual.color }}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      {visual.label}
    </span>
  );
}
