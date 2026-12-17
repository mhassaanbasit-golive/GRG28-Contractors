'use client';

import { useState } from 'react';
import { ThumbsDown, ThumbsUp } from 'lucide-react';

export default function Survey({ onComplete }) {
  const [firstTime, setFirstTime] = useState('');
  const [answered, setAnswered] = useState('');
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setDone(true);
    await onComplete({
      firstTime,
      answered,
      rating,
      comment: comment.trim(),
    });
  };

  if (done) {
    return (
      <div className="grg-chat-form-wrap" style={{ alignItems: 'center' }}>
        <p style={{ fontSize: '20px', fontWeight: 600, color: 'var(--ink)' }}>
          Thank you.
        </p>
      </div>
    );
  }

  return (
    <div className="grg-chat-form-wrap" data-lenis-prevent="">
      <form className="grg-chat-form-card" onSubmit={handleSubmit}>
        <h2
          style={{
            fontFamily: 'var(--font-sans), system-ui, sans-serif',
            fontWeight: 600,
            fontSize: 'clamp(20px, 3vw, 24px)',
            textTransform: 'none',
            lineHeight: 1.25,
            color: 'var(--ink)',
          }}
        >
          You have closed the chat.
        </h2>

        <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'grid', gap: '8px' }}>
          <legend style={{ fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '4px' }}>
            Is this the first time you have chatted with us about this project?
          </legend>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Yes', 'No'].map((opt) => (
              <label
                key={opt}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}
              >
                <input
                  type="radio"
                  name="firstTime"
                  value={opt}
                  checked={firstTime === opt}
                  onChange={() => setFirstTime(opt)}
                  style={{ accentColor: 'var(--orange-deep)', width: '16px', height: '16px' }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'grid', gap: '8px' }}>
          <legend style={{ fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '4px' }}>
            Was your question answered during the chat?
          </legend>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Yes', 'No'].map((opt) => (
              <label
                key={opt}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}
              >
                <input
                  type="radio"
                  name="answered"
                  value={opt}
                  checked={answered === opt}
                  onChange={() => setAnswered(opt)}
                  style={{ accentColor: 'var(--orange-deep)', width: '16px', height: '16px' }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div style={{ display: 'grid', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--ink)' }}>
            How would you rate this chat?
          </span>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              type="button"
              aria-label="Thumbs up"
              aria-pressed={rating === 'up'}
              onClick={() => setRating(rating === 'up' ? null : 'up')}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: `1px solid ${rating === 'up' ? 'var(--orange)' : 'var(--line)'}`,
                background: rating === 'up' ? 'var(--orange)' : '#FFFFFF',
                color: 'var(--ink)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ThumbsUp size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Thumbs down"
              aria-pressed={rating === 'down'}
              onClick={() => setRating(rating === 'down' ? null : 'down')}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: `1px solid ${rating === 'down' ? 'var(--orange)' : 'var(--line)'}`,
                background: rating === 'down' ? 'var(--orange)' : '#FFFFFF',
                color: 'var(--ink)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ThumbsDown size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '6px' }}>
          <label
            htmlFor="grg-survey-comment"
            style={{ fontSize: '12px', fontWeight: 500, color: 'var(--slate)' }}
          >
            Comment (optional)
          </label>
          <textarea
            id="grg-survey-comment"
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{
              width: '100%',
              borderRadius: '16px',
              border: '1px solid var(--line)',
              padding: '12px 14px',
              fontSize: '16px',
              outline: 'none',
              resize: 'vertical',
            }}
          />
        </div>

        <button type="submit" className="grg-chat-pill-submit">
          SUBMIT
        </button>
      </form>
    </div>
  );
}
