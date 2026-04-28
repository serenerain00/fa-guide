import { ChevronLeft } from 'lucide-react';
import { FALogoSparkle } from './FALogoSparkle';
import { useFAGuide } from '../../lib/fa-guide/FAGuideContext';
import { cn } from '../ui/utils';

const KBD =
  typeof navigator !== 'undefined' && navigator.platform.toLowerCase().includes('mac') ? '⌘J' : 'Ctrl+J';

/**
 * Edge pull-tab on the right side of the viewport. When FA Guide is closed, a
 * thin vertical handle hints at the drawer; clicking pulls it out. Reads as
 * an integrated workspace panel rather than a chatbot bubble.
 */
export function FAGuideLauncher() {
  const { open, setOpen } = useFAGuide();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Open FA Guide (${KBD})`}
      title={`FA Guide (${KBD})`}
      className={cn(
        'fixed top-1/2 right-0 -translate-y-1/2 z-40',
        'flex flex-col items-center justify-center gap-2 py-4 px-2',
        'bg-card border border-r-0 border-border-subtle rounded-l-[var(--radius)]',
        'shadow-[var(--elevation-sm)] text-foreground',
        'hover:bg-secondary/60 hover:pr-3 transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
        open ? 'opacity-0 translate-x-full pointer-events-none' : 'opacity-100 translate-x-0',
      )}
    >
      <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground" aria-hidden />
      <FALogoSparkle className="w-4 h-4" />
      <span
        className="text-label font-medium tracking-wide"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        FA Guide
      </span>
    </button>
  );
}
