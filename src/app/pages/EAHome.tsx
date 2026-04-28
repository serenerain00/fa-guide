import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { FALogoSparkle } from '../components/fa-guide/FALogoSparkle';
import { InteractiveEAWrapper } from '../components/InteractiveEAWrapper';
import { AIDecisionDrawer } from '../components/ai/AIDecisionDrawer';
import { searchTypeRecommendations } from '../data/mockData';
import { NON_ELIGIBLE_SEARCH_TYPES } from '../ea/nonEligibleSearchTypes';
import type { DecisionOutcome } from '../lib/outcomes';

const DEFAULT_ITEM_ID = NON_ELIGIBLE_SEARCH_TYPES[0]?.id ?? 'employment';
const CANDIDATE_NAME = 'John Smith';
const ITEMS_PENDING_COUNT = NON_ELIGIBLE_SEARCH_TYPES.length;

/**
 * Adjudicator home: wraps the static screening view (Figma export) with an
 * AI decision-support drawer. The drawer is an overlay (not a push) so the
 * underlying view never reflows.
 */
export function EAHome() {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string>(DEFAULT_ITEM_ID);
  const [decision, setDecision] = useState<DecisionOutcome | null>(null);

  const recommendation = useMemo(
    () => searchTypeRecommendations[selectedItemId] ?? searchTypeRecommendations[DEFAULT_ITEM_ID],
    [selectedItemId],
  );

  const handleSelectItem = (id: string) => {
    setSelectedItemId(id);
    setDecision(null); // reset commit when switching items
  };

  const handleSubmit = () => {
    // Demo: commit is a no-op. In production, post the decision.
    setDrawerOpen(false);
  };

  return (
    <div className="relative min-h-screen w-full bg-background">
      {/* Slim app toolbar — semantic header, hairline lift via elevation-xs
          so it reads as a layer above the embedded product view. Breadcrumb
          uses chevron for familiarity (Jakob's Law). */}
      <header
        aria-label="Page navigation"
        className="sticky top-0 z-30 flex items-center gap-2 px-4 h-12 bg-card border-b border-border-subtle shadow-[var(--elevation-xs)]"
      >
        <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="-ml-2">
          <ArrowLeft className="w-4 h-4" />
          Back to queue
        </Button>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden />
        <span className="text-label font-medium text-foreground truncate" aria-current="page">
          {CANDIDATE_NAME}
        </span>
      </header>

      {/* Screening view stretches edge-to-edge. The drawer is an overlay, so
          this region never reflows when the drawer opens. */}
      <div className="w-full">
        <InteractiveEAWrapper />
      </div>

      {/* AI decision drawer */}
      <AIDecisionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        candidateName={CANDIDATE_NAME}
        items={NON_ELIGIBLE_SEARCH_TYPES}
        selectedItemId={selectedItemId}
        onSelectItem={handleSelectItem}
        recommendation={recommendation}
        decision={decision}
        onDecisionChange={setDecision}
        onSubmit={handleSubmit}
      />

      {/* Floating toggle — only visible when drawer is closed.
          Stacks above FA Guide's launcher (bottom-6 right-6) so both fit.
          Inline count chip surfaces pending-item state without adding a
          second CTA (Hick's Law) — system status is visible at a glance. */}
      {!drawerOpen && (
        <Button
          onClick={() => setDrawerOpen(true)}
          size="lg"
          className="fixed bottom-24 right-6 z-30 shadow-[var(--elevation-md)]"
          aria-label={`AI decision support — ${ITEMS_PENDING_COUNT} ${
            ITEMS_PENDING_COUNT === 1 ? 'item' : 'items'
          } requiring review`}
        >
          <FALogoSparkle className="w-5 h-5" />
          AI decision support
          {ITEMS_PENDING_COUNT > 0 && (
            <span
              className="ml-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-semibold rounded-full bg-card text-primary"
              aria-hidden
            >
              {ITEMS_PENDING_COUNT}
            </span>
          )}
        </Button>
      )}
    </div>
  );
}
