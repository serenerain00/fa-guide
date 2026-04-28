import type { PromptCard } from '../../lib/fa-guide/faGuideEngine';

interface FAGuideWelcomeProps {
  cards: PromptCard[];
  onPick: (prompt: string) => void;
}

/**
 * Empty-state welcome screen — full FA Guide brand mark + tagline + a stack
 * of card-style prompts. Used when the conversation is empty and the engine
 * has rich starter cards for the current screen (see `starterPromptCards`).
 */
export function FAGuideWelcome({ cards, onPick }: FAGuideWelcomeProps) {
  return (
    <div className="flex-1 overflow-y-auto px-5 pt-10 pb-6">
      <header className="flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <img src="/fa-logomark.svg" alt="" className="h-9 w-auto" aria-hidden />
          <span className="text-h3 font-bold tracking-tight text-foreground">FA Guide</span>
        </div>
        <p className="mt-3 text-base text-muted-foreground">
          Welcome to FA Guide. Not sure where to start?
        </p>
      </header>

      <ul className="mt-8 space-y-3">
        {cards.map((card) => (
          <li key={card.title}>
            <button
              type="button"
              onClick={() => onPick(card.prompt)}
              className="w-full text-left bg-card border border-border-subtle rounded-[var(--radius-card)] p-4 shadow-[var(--elevation-xs)] transition-colors hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <p className="text-base font-semibold text-foreground leading-snug">
                {card.title}
              </p>
              <p className="mt-1 text-label text-muted-foreground leading-relaxed">
                {card.prompt}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
