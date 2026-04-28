import { OutcomeBadge } from './OutcomeBadge';
import type { NonEligibleSearchTypeRow } from '../../ea/nonEligibleSearchTypes';
import { cn } from '../ui/utils';

interface ReviewItemSelectorProps {
  items: NonEligibleSearchTypeRow[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/** List of items requiring adjudication review. Single-select. */
export function ReviewItemSelector({ items, selectedId, onSelect }: ReviewItemSelectorProps) {
  return (
    <div className="space-y-2" role="radiogroup" aria-label="Items requiring review">
      {items.map((item) => {
        const isSelected = selectedId === item.id;
        return (
          <button
            key={item.id}
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(item.id)}
            className={cn(
              'w-full flex items-center justify-between gap-3 p-3 rounded-[var(--radius)] border text-left transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
              isSelected
                ? 'border-primary bg-primary/5'
                : 'border-border-subtle bg-card hover:border-border',
            )}
          >
            <span
              className={cn(
                'text-base text-foreground',
                isSelected ? 'font-medium' : 'font-normal',
              )}
            >
              {item.name}
            </span>
            <OutcomeBadge outcome={item.outcome} />
          </button>
        );
      })}
    </div>
  );
}
