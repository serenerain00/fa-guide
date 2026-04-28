import { ChevronRight, Trash2, Volume2, VolumeX } from 'lucide-react';
import { Button } from '../ui/button';
import { FAGuideAvatar } from './FAGuideAvatar';
import { FAGuideMessageList } from './FAGuideMessageList';
import { FAGuideSuggestedPrompts } from './FAGuideSuggestedPrompts';
import { FAGuideComposer } from './FAGuideComposer';
import { FAGuideWelcome } from './FAGuideWelcome';
import { useFAGuide } from '../../lib/fa-guide/FAGuideContext';
import { starterPromptCards } from '../../lib/fa-guide/faGuideEngine';
import { cn } from '../ui/utils';

interface FAGuidePanelProps {
  open: boolean;
}

const KBD =
  typeof navigator !== 'undefined' && navigator.platform.toLowerCase().includes('mac') ? '⌘J' : 'Ctrl+J';

export function FAGuidePanel({ open }: FAGuidePanelProps) {
  const { messages, sending, send, clear, context, suggestions, setOpen, navigateTo, tts } = useFAGuide();

  // Auto-play happens inside FAGuideProvider.send() so the audio.play() call
  // stays within the user-gesture stack (browsers block delayed plays).

  // Stop any current playback when the user clears the conversation.
  const handleClear = () => {
    tts.stop();
    clear();
  };

  const isEmpty = messages.length === 0;
  const welcomeCards = isEmpty ? starterPromptCards(context) : null;

  return (
    <aside
      role="dialog"
      aria-label="FA Guide assistant"
      aria-hidden={!open}
      className={cn(
        'fixed top-0 right-0 z-50 h-full w-[420px] max-w-full',
        'bg-card border-l border-border-subtle shadow-[var(--elevation-lg)]',
        'flex flex-col overflow-hidden',
        'transition-transform duration-300 ease-in-out',
        open ? 'translate-x-0' : 'translate-x-full pointer-events-none',
      )}
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-2 px-4 py-3 border-b border-border-subtle">
        <div className="flex items-center gap-2 min-w-0">
          <FAGuideAvatar size="md" />
          <div className="min-w-0">
            <p className="text-base font-medium text-foreground leading-tight">FA Guide</p>
            <p className="text-label text-muted-foreground truncate">{context.screenLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {tts.supported && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => tts.setEnabled(!tts.enabled)}
              aria-label={tts.enabled ? 'Mute FA Guide' : 'Let FA Guide speak'}
              aria-pressed={tts.enabled}
              title={tts.enabled ? 'Mute FA Guide' : 'Let FA Guide speak'}
              className={tts.enabled ? 'text-primary' : undefined}
            >
              {tts.enabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </Button>
          )}
          {messages.length > 0 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClear}
              aria-label="Clear conversation"
              title="Clear conversation"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            aria-label="Close FA Guide"
            title={`Close (${KBD})`}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Body */}
      {welcomeCards ? (
        <FAGuideWelcome cards={welcomeCards} onPick={send} />
      ) : isEmpty ? (
        <FAGuideEmptyState />
      ) : (
        <FAGuideMessageList
          messages={messages}
          sending={sending}
          onAction={navigateTo}
          tts={{
            supported: tts.supported,
            playingId: tts.playingId,
            speak: tts.speak,
            stop: tts.stop,
          }}
        />
      )}

      {/* Suggestion chips. Adaptive followups from the latest assistant
          reply take priority; otherwise fall back to static screen-aware
          starters. Chips hide in the welcome state (cards are the starters
          there) and while the user is typing a new question. */}
      {!welcomeCards &&
        (() => {
          const last = messages[messages.length - 1];
          const dynamic =
            last?.role === 'assistant' && last.followups && last.followups.length > 0
              ? last.followups
              : null;
          const showStatic = isEmpty || last?.role === 'assistant';
          const prompts = dynamic ?? (showStatic ? suggestions : null);
          return prompts ? <FAGuideSuggestedPrompts prompts={prompts} onPick={send} /> : null;
        })()}

      <FAGuideComposer onSend={send} disabled={sending} autoFocus={open} />
    </aside>
  );
}

function FAGuideEmptyState() {
  const { context } = useFAGuide();
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-8 gap-3">
      <FAGuideAvatar size="lg" />
      <div>
        <p className="text-base font-medium text-foreground">Hi, I'm FA Guide.</p>
        <p className="text-label text-muted-foreground mt-1">
          I can summarize the screen, weigh in on decisions, or jump you anywhere in the app.
        </p>
      </div>
      <p className="text-label text-muted-foreground mt-1">
        Right now you're on <span className="font-medium text-foreground">{context.screenLabel}</span>.
      </p>
    </div>
  );
}
