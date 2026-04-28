import { FALogoSparkle } from '../fa-guide/FALogoSparkle';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { DECISION_OUTCOMES, AI_TO_DECISION, type DecisionOutcome } from '../../lib/outcomes';
import type { AISuggestedOutcome } from '../../types';
import { cn } from '../ui/utils';

interface OutcomeSelectorProps {
  value: DecisionOutcome | null;
  onChange: (value: DecisionOutcome) => void;
  /** AI-suggested outcome — used to badge the recommended option. */
  aiSuggestion: AISuggestedOutcome;
}

/** Single decision surface — radio cards aligned with AI recommendation. */
export function OutcomeSelector({ value, onChange, aiSuggestion }: OutcomeSelectorProps) {
  const suggestedDecision = AI_TO_DECISION[aiSuggestion];

  return (
    <fieldset className="space-y-3">
      <legend className="text-label text-muted-foreground mb-2">Your decision</legend>
      <RadioGroup
        value={value ?? ''}
        onValueChange={(v) => onChange(v as DecisionOutcome)}
        className="gap-2"
      >
        {(Object.keys(DECISION_OUTCOMES) as DecisionOutcome[]).map((key) => {
          const visual = DECISION_OUTCOMES[key];
          const Icon = visual.icon;
          const isSelected = value === key;
          const isSuggested = suggestedDecision === key;
          return (
            <Label
              key={key}
              htmlFor={`outcome-${key}`}
              className={cn(
                'flex items-center gap-3 p-3 rounded-[var(--radius)] border cursor-pointer transition-colors',
                'hover:border-border',
                isSelected ? 'border-current' : 'border-border-subtle',
              )}
              style={{
                color: isSelected ? visual.color : undefined,
                backgroundColor: isSelected ? visual.softBg : 'var(--card)',
              }}
            >
              <RadioGroupItem
                id={`outcome-${key}`}
                value={key}
                className="border-border"
                style={isSelected ? { color: visual.color, borderColor: visual.color } : undefined}
              />
              <Icon className="w-4 h-4" style={{ color: visual.color }} />
              <span
                className={cn('text-base flex-1', isSelected ? 'font-medium' : 'font-normal')}
                style={{ color: isSelected ? visual.color : 'var(--foreground)' }}
              >
                {visual.label}
              </span>
              {isSuggested && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  <FALogoSparkle className="w-3 h-3" />
                  AI pick
                </span>
              )}
            </Label>
          );
        })}
      </RadioGroup>
    </fieldset>
  );
}
