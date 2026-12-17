'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY } from '@/data/company';

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function digitCount(val) {
  return val.replace(/\D/g, '').length;
}

export default function QuickQuoteForm({ dark = true }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const getFieldError = (field) => {
    if (field === 'name' && name.trim().length < 2) {
      return 'Please enter your name.';
    }
    if (field === 'email' && !isValidEmail(email)) {
      return 'Please enter a valid email address.';
    }
    if (field === 'phone' && phone.trim() && digitCount(phone) < 10) {
      return 'Phone number must be at least 10 digits.';
    }
    if (field === 'message' && !message.trim()) {
      return 'Please tell us briefly about your job.';
    }
    return '';
  };

  const validateField = (field) => {
    const err = getFieldError(field);
    setErrors((prev) => {
      if ((prev[field] || '') === err) return prev;
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  };

  const validate = () => {
    const next = {};
    for (const field of ['name', 'phone', 'email', 'message']) {
      const err = getFieldError(field);
      if (err) next[field] = err;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/quote/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: message.trim(),
          company_website: honeypot,
          source: 'footer',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className={dark ? 'is-dark' : ''}>
        <p style={{ color: 'var(--white)', fontWeight: 500 }}>
          Thanks. We got your message and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={dark ? 'is-dark' : ''}
      style={{ display: 'grid', gap: '18px' }}
    >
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '18px' }}>
        <div className="field-group">
          <label htmlFor="qq-name" className="field-label">
            Name
          </label>
          <div className="field-control-wrap">
            <input
              id="qq-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                const val = e.target.value;
                setName(val);
                if (errors.name && val.trim().length >= 2) {
                  setErrors((prev) => {
                    const next = { ...prev };
                    delete next.name;
                    return next;
                  });
                }
              }}
              onBlur={() => validateField('name')}
              className="field-input"
              required
            />
            <span className="field-line" aria-hidden="true" />
          </div>
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field-group">
          <label htmlFor="qq-phone" className="field-label">
            Phone
          </label>
          <div className="field-control-wrap">
            <input
              id="qq-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                const val = e.target.value;
                setPhone(val);
                if (errors.phone && (!val.trim() || digitCount(val) >= 10)) {
                  setErrors((prev) => {
                    const next = { ...prev };
                    delete next.phone;
                    return next;
                  });
                }
              }}
              onBlur={() => validateField('phone')}
              className="field-input"
            />
            <span className="field-line" aria-hidden="true" />
          </div>
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="qq-email" className="field-label">
          Email
        </label>
        <div className="field-control-wrap">
          <input
            id="qq-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              const val = e.target.value;
              setEmail(val);
              if (errors.email && isValidEmail(val)) {
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.email;
                  return next;
                });
              }
            }}
            onBlur={() => validateField('email')}
            className="field-input"
            required
          />
          <span className="field-line" aria-hidden="true" />
        </div>
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="field-group">
        <label htmlFor="qq-message" className="field-label">
          Message
        </label>
        <div className="field-control-wrap">
          <textarea
            id="qq-message"
            name="message"
            rows={2}
            value={message}
            onChange={(e) => {
              const val = e.target.value;
              setMessage(val);
              if (errors.message && val.trim()) {
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.message;
                  return next;
                });
              }
            }}
            onBlur={() => validateField('message')}
            className="field-input"
            style={{ resize: 'vertical' }}
            required
          />
          <span className="field-line" aria-hidden="true" />
        </div>
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>

      {status === 'error' && (
        <p className="field-error">
          Something went wrong. Please call {COMPANY.phones.primary.display}.
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn btn-outline btn-submit-full"
        >
          <span>{status === 'sending' ? 'Sending...' : 'Send'}</span>
          <ArrowUpRight className="btn-arrow" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
