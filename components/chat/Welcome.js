'use client';

import { ArrowRight } from 'lucide-react';
import { playPop } from './sound';

const HEADLINE = 'Ask Me Anything!';

export default function Welcome({ muted, onStart }) {
  const chars = HEADLINE.split('');

  const handleClick = () => {
    playPop(muted);
    onStart();
  };

  return (
    <div className="grg-chat-welcome-center">
      <h1 className="grg-chat-welcome-h1" aria-label={HEADLINE}>
        {chars.map((ch, idx) => (
          <span
            key={idx}
            className="grg-chat-char"
            aria-hidden="true"
            style={{
              animationDelay: `${0.15 + idx * 0.045}s`,
              whiteSpace: ch === ' ' ? 'pre' : undefined,
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
        <span className="grg-chat-cursor" aria-hidden="true" />
      </h1>

      <button
        type="button"
        className="grg-chat-start-btn"
        onClick={handleClick}
      >
        <span>Start Chat</span>
        <span className="grg-chat-start-badge" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={2.4} />
        </span>
      </button>
    </div>
  );
}
