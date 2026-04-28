import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { useSpeechRecognition } from '../../lib/fa-guide/useSpeechRecognition';
import { cn } from '../ui/utils';

interface FAGuideComposerProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  /** Auto-focus on mount (e.g., when panel opens). */
  autoFocus?: boolean;
}

export function FAGuideComposer({ onSend, disabled, autoFocus }: FAGuideComposerProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { supported, listening, interimTranscript, start, stop } = useSpeechRecognition((finalText) => {
    setValue((current) => (current ? `${current} ${finalText}` : finalText));
  });

  useEffect(() => {
    if (autoFocus) textareaRef.current?.focus();
  }, [autoFocus]);

  const submit = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue('');
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="border-t border-border-subtle bg-card p-3"
    >
      <div className="flex items-end gap-2">
        {supported && (
          <Button
            type="button"
            variant={listening ? 'default' : 'ghost'}
            size="icon"
            onClick={listening ? stop : start}
            aria-label={listening ? 'Stop dictation' : 'Start dictation'}
            className={cn(
              'shrink-0',
              listening && 'animate-pulse',
            )}
          >
            {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </Button>
        )}
        <textarea
          ref={textareaRef}
          value={listening && interimTranscript ? `${value}${value ? ' ' : ''}${interimTranscript}` : value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder={listening ? 'Listening…' : 'Ask FA Guide anything…'}
          disabled={disabled}
          rows={1}
          className="flex-1 min-h-9 max-h-32 resize-none text-sm rounded-md border border-input bg-input-background px-3 py-2 outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] transition-[color,box-shadow] disabled:opacity-50"
        />
        <Button
          type="submit"
          size="icon"
          disabled={!value.trim() || disabled}
          aria-label="Send message"
          className="shrink-0"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
