import { Progress } from '../ui/progress';
import { FALogoSparkle } from '../fa-guide/FALogoSparkle';
import { OutcomeBadge } from './OutcomeBadge';
import { confidenceColor } from '../../lib/ai/confidenceStyle';
import type { AIRecommendation } from '../../types';

interface AISuggestionAnchorProps {
  recommendation: AIRecommendation;
}

/**
 * Anchored AI suggestion banner. Surfaces the suggested outcome and
 * confidence first, before the user is asked to commit a decision.
 */
export function AISuggestionAnchor({ recommendation }: AISuggestionAnchorProps) {
  const score = recommendation.confidenceScore;
  return (
    <section
      aria-label="AI suggestion"
      className="rounded-[var(--radius-card)] border border-border-subtle bg-primary/5 p-4"
    >
      <header className="flex items-center gap-2 mb-3">
        <FALogoSparkle className="w-4 h-4" />
        <p className="text-label text-muted-foreground">AI suggests</p>
      </header>

      <div className="flex items-center justify-between gap-4 mb-3">
        <OutcomeBadge outcome={recommendation.suggestedOutcome} size="md" />
        <div className="text-right">
          <span
            className="text-h4 font-bold tabular-nums"
            style={{ color: confidenceColor(score) }}
          >
            {score}%
          </span>
          <p className="text-label text-muted-foreground">confidence</p>
        </div>
      </div>

      <Progress value={score} className="h-1.5" />

      <p className="mt-3 text-base text-foreground leading-relaxed">{recommendation.summary}</p>
    </section>
  );
}
