import { ArrowRight, ChevronRight, Volume2, Square } from 'lucide-react';
import { Button } from '../ui/button';
import { FAGuideAvatar } from './FAGuideAvatar';
import type {
  CandidateListItem,
  FAGuideMessage as FAGuideMessageType,
} from '../../lib/fa-guide/types';
import { cn } from '../ui/utils';

interface FAGuideMessageProps {
  message: FAGuideMessageType;
  onAction?: (route: string) => void;
  /** TTS controls — when omitted, the replay button is hidden. */
  tts?: {
    supported: boolean;
    playingId: string | null;
    speak: (id: string, text: string) => void;
    stop: () => void;
  };
}

export function FAGuideMessage({ message, onAction, tts }: FAGuideMessageProps) {
  const isUser = message.role === 'user';
  const showReplay = !isUser && tts?.supported;
  const isPlaying = tts?.playingId === message.id;

  // Candidate-list bubbles are wider and structured — render them with a
  // dedicated layout (not a chat bubble).
  if (message.kind === 'candidate_list') {
    return (
      <div className="flex gap-2 group">
        <FAGuideAvatar size="sm" className="mt-1" />
        <div className="flex-1 min-w-0 space-y-2">
          <p className="text-sm leading-relaxed text-foreground">{message.text}</p>
          <ul className="space-y-2">
            {message.candidates.map((c) => (
              <li key={c.id}>
                <CandidateRow item={c} onOpen={() => onAction?.(`/candidate/${c.id}`)} />
              </li>
            ))}
          </ul>
          {showReplay && (
            <button
              type="button"
              onClick={() => (isPlaying ? tts?.stop() : tts?.speak(message.id, message.text))}
              aria-label={isPlaying ? 'Stop playback' : 'Replay aloud'}
              className={cn(
                'inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors',
                isPlaying && 'text-primary',
              )}
            >
              {isPlaying ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3 h-3" />}
              {isPlaying ? 'Stop' : 'Replay'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex gap-2 group', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && <FAGuideAvatar size="sm" className="mt-1" />}
      <div
        className={cn(
          'max-w-[85%] rounded-[var(--radius)] px-3 py-2 relative',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-sm'
            : 'bg-secondary text-secondary-foreground rounded-bl-sm',
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
        {message.kind === 'action' && (
          <Button
            variant="secondary"
            size="sm"
            className="mt-2 bg-card hover:bg-card/90 text-foreground"
            onClick={() => onAction?.(message.actionRoute)}
          >
            {message.actionLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        )}
        {showReplay && (
          <button
            type="button"
            onClick={() => (isPlaying ? tts?.stop() : tts?.speak(message.id, message.text))}
            aria-label={isPlaying ? 'Stop playback' : 'Replay aloud'}
            className={cn(
              'absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-card border border-border-subtle',
              'flex items-center justify-center text-muted-foreground hover:text-foreground',
              'shadow-[var(--elevation-xs)] transition-opacity',
              isPlaying ? 'opacity-100 text-primary' : 'opacity-0 group-hover:opacity-100 focus:opacity-100',
            )}
          >
            {isPlaying ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3 h-3" />}
          </button>
        )}
      </div>
    </div>
  );
}

const TONE_BAR: Record<NonNullable<CandidateListItem['tone']>, string> = {
  urgent: 'var(--outcome-disqualify)',
  warning: 'var(--outcome-review)',
  info: 'var(--primary)',
};

function CandidateRow({ item, onOpen }: { item: CandidateListItem; onOpen: () => void }) {
  const accent = TONE_BAR[item.tone ?? 'info'];
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'w-full text-left flex items-center gap-3 bg-card border border-border-subtle rounded-[var(--radius-card)] p-3',
        'shadow-[var(--elevation-xs)] transition-colors hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
      )}
    >
      <span
        className="self-stretch w-1 rounded-full shrink-0"
        style={{ backgroundColor: accent }}
        aria-hidden
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
        <p className="text-xs text-muted-foreground truncate">
          {item.position} · {item.employer}
        </p>
        <p className="text-xs text-foreground mt-1">{item.note}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden />
    </button>
  );
}

/** Animated three-dot typing indicator in a FA Guide-style bubble. */
export function FAGuideTypingIndicator() {
  return (
    <div className="flex gap-2 justify-start" aria-label="FA Guide is typing">
      <FAGuideAvatar size="sm" className="mt-1" />
      <div className="bg-secondary text-secondary-foreground rounded-[var(--radius)] rounded-bl-sm px-3 py-2.5 inline-flex items-center gap-1">
        <Dot delay="0ms" />
        <Dot delay="150ms" />
        <Dot delay="300ms" />
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-pulse"
      style={{ animationDelay: delay, animationDuration: '1s' }}
    />
  );
}
