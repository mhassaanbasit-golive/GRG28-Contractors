'use client';

import { useState } from 'react';
import { playDing } from './sound';
import { safeStorage } from './storage';

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function cleanDigits(val) {
  return val.replace(/[\s+\-()]/g, '');
}

export default function DetailsForm({ muted, initialLead, onSuccess }) {
  const [name, setName] = useState(initialLead?.name || '');
  const [email, setEmail] = useState(initialLead?.email || '');
  const [phone, setPhone] = useState(initialLead?.phone || '');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim()) {
      const cleaned = cleanDigits(phone);
      if (!/^\d{10,}$/.test(cleaned)) {
        next.phone = 'Phone number must be at least 10 digits.';
      }
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);

    if (honeypot.trim()) {
      safeStorage.set('grg_honeypot', '1');
    } else {
      safeStorage.remove('grg_honeypot');
    }

    const visitor = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    };

    safeStorage.set('grg_visitor', JSON.stringify(visitor));
    playDing(muted);

    setTimeout(() => {
      setSubmitting(false);
      onSuccess(visitor);
    }, 120);
  };

  return (
    <div className="grg-chat-form-wrap" data-lenis-prevent="">
      <form className="grg-chat-form-card" onSubmit={handleSubmit} noValidate>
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
          Please enter your details
        </h2>

        <input
          type="text"
          name="company_website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="honeypot-field"
          aria-hidden="true"
        />

        <div style={{ display: 'grid', gap: '6px' }}>
          <label
            htmlFor="grg-chat-name"
            style={{ fontSize: '12px', fontWeight: 500, color: 'var(--slate)' }}
          >
            Name
          </label>
          <input
            id="grg-chat-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="grg-chat-pill-input"
            required
          />
          {errors.name && (
            <span style={{ fontSize: '12px', color: 'var(--error)' }}>{errors.name}</span>
          )}
        </div>

        <div style={{ display: 'grid', gap: '6px' }}>
          <label
            htmlFor="grg-chat-email"
            style={{ fontSize: '12px', fontWeight: 500, color: 'var(--slate)' }}
          >
            Email
          </label>
          <input
            id="grg-chat-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="grg-chat-pill-input"
            required
          />
          {errors.email && (
            <span style={{ fontSize: '12px', color: 'var(--error)' }}>{errors.email}</span>
          )}
        </div>

        <div style={{ display: 'grid', gap: '6px' }}>
          <label
            htmlFor="grg-chat-phone"
            style={{ fontSize: '12px', fontWeight: 500, color: 'var(--slate)' }}
          >
            Phone (optional)
          </label>
          <input
            id="grg-chat-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(915) 555-0100"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="grg-chat-pill-input"
          />
          {errors.phone && (
            <span style={{ fontSize: '12px', color: 'var(--error)' }}>{errors.phone}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="grg-chat-pill-submit"
          style={{ marginTop: '6px' }}
        >
          {submitting ? 'SUBMITTING...' : 'SUBMIT DETAILS'}
        </button>
      </form>
    </div>
  );
}
