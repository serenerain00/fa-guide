import { useEffect, useRef } from 'react';
import { FAGuideMessage, FAGuideTypingIndicator } from './FAGuideMessage';
import type { FAGuideMessage as FAGuideMessageType } from '../../lib/fa-guide/types';

interface FAGuideMessageListProps {
  messages: FAGuideMessageType[];
  sending: boolean;
  onAction?: (route: string) => void;
  tts?: {
    supported: boolean;
    playingId: string | null;
    speak: (id: string, text: string) => void;
    stop: () => void;
  };
}

export function FAGuideMessageList({ messages, sending, onAction, tts }: FAGuideMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, sending]);

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Conversation with FA Guide"
      className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
    >
      {messages.map((m) => (
        <FAGuideMessage key={m.id} message={m} onAction={onAction} tts={tts} />
      ))}
      {sending && <FAGuideTypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
