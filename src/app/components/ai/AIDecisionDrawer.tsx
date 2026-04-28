import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { FALogoSparkle } from '../fa-guide/FALogoSparkle';
import { Separator } from '../ui/separator';
import { ReviewItemSelector } from './ReviewItemSelector';
import { AISuggestionAnchor } from './AISuggestionAnchor';
import { AIAnalysisCard } from './AIAnalysisCard';
import { WhyThisRecommendation } from './WhyThisRecommendation';
import { OutcomeSelector } from './OutcomeSelector';
import type { NonEligibleSearchTypeRow } from '../../ea/nonEligibleSearchTypes';
import type { AIRecommendation } from '../../types';
import type { DecisionOutcome } from '../../lib/outcomes';
import { cn } from '../ui/utils';

export interface AIDecisionDrawerProps {
  open: boolean;
  onClose: () => void;
  candidateName: string;
  items: NonEligibleSearchTypeRow[];
  selectedItemId: string;
  onSelectItem: (id: string) => void;
  recommendation: AIRecommendation;
  decision: DecisionOutcome | null;
  onDecisionChange: (d: DecisionOutcome) => void;
  onSubmit: () => void;
}

/**
 * Right-side AI decision support panel. Overlay (does not push content)
 * to avoid layout collisions with the underlying screening view.
 *
 * UX flow (top → bottom):
 *  1. Items requiring review (selector)
 *  2. AI suggestion anchor (recommendation + confidence + summary)
 *  3. AI analysis (policy, risk)
 *  4. Why this recommendation? (collapsible)
 *  5. Decision (radio + commit button) — single decision surface
 */
export function AIDecisionDrawer({
  open,
  onClose,
  candidateName,
  items,
  selectedItemId,
  onSelectItem,
  recommendation,
  decision,
  onDecisionChange,
  onSubmit,
}: AIDecisionDrawerProps) {
  return (
    <aside
      role="dialog"
      aria-label="AI decision support"
      aria-hidden={!open}
      className={cn(
        'fixed top-0 right-0 z-40 h-full w-[420px] max-w-full bg-card border-l border-border-subtle',
        'shadow-[var(--elevation-lg)] transition-transform duration-300 ease-in-out',
        'flex flex-col',
        open ? 'translate-x-0' : 'translate-x-full',
      )}
    >
      {/* Header */}
      <header className="flex items-start justify-between gap-3 p-5 border-b border-border-subtle">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FALogoSparkle className="w-5 h-5" />
            <h2 className="text-h4 font-medium text-foreground">AI decision support</h2>
          </div>
          <p className="text-label text-muted-foreground">
            Analyzing background check for {candidateName}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close AI decision support"
        >
          <X className="w-4 h-4" />
        </Button>
      </header>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <div>
          <h3 className="text-base font-medium text-foreground mb-3">
            Items requiring review ({items.length})
          </h3>
          <ReviewItemSelector
            items={items}
            selectedId={selectedItemId}
            onSelect={onSelectItem}
          />
        </div>

        <Separator />

        <AISuggestionAnchor recommendation={recommendation} />

        <AIAnalysisCard recommendation={recommendation} />

        <WhyThisRecommendation reasoning={recommendation.reasoning} />

        <Separator />

        <OutcomeSelector
          value={decision}
          onChange={onDecisionChange}
          aiSuggestion={recommendation.suggestedOutcome}
        />
      </div>

      {/* Footer — single decision surface */}
      <footer className="p-5 border-t border-border-subtle bg-card">
        <Button
          className="w-full"
          size="lg"
          disabled={!decision}
          onClick={onSubmit}
        >
          Submit decision
        </Button>
        {!decision && (
          <p className="text-label text-muted-foreground text-center mt-2">
            Select an outcome to continue
          </p>
        )}
      </footer>
    </aside>
  );
}
