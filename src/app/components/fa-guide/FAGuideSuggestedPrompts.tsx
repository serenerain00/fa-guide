interface FAGuideSuggestedPromptsProps {
  prompts: string[];
  onPick: (prompt: string) => void;
}

/** Quick-tap prompt chips above the composer. */
export function FAGuideSuggestedPrompts({ prompts, onPick }: FAGuideSuggestedPromptsProps) {
  if (prompts.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5 px-4 pb-2">
      {prompts.map((p) => (
        <button
          key={p}
          onClick={() => onPick(p)}
          className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors border border-border-subtle"
        >
          {p}
        </button>
      ))}
    </div>
  );
}
