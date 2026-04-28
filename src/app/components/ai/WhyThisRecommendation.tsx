import { ChevronDown, CheckCircle } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';

interface WhyThisRecommendationProps {
  reasoning: string[];
}

/** Collapsible explanation panel — keeps the drawer compact by default. */
export function WhyThisRecommendation({ reasoning }: WhyThisRecommendationProps) {
  return (
    <Collapsible className="rounded-[var(--radius-card)] border border-border-subtle bg-card group">
      <CollapsibleTrigger
        className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/50 transition-colors rounded-[var(--radius-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <span className="text-base font-medium text-foreground">Why this recommendation?</span>
        <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="px-4 pb-4">
        <ul className="space-y-2 pt-3 border-t border-border-subtle">
          {reasoning.map((reason, idx) => (
            <li key={idx} className="flex gap-2">
              <CheckCircle className="w-4 h-4 text-[var(--chart-2)] flex-shrink-0 mt-0.5" />
              <span className="text-base text-foreground">{reason}</span>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
