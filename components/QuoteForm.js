'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY } from '@/data/company';

const PROJECT_TYPES = [
  'Steel erection or metal building',
  'Aircraft hangar or canopy',
  'Cold storage or self-storage',
  'Remodeling or addition',
  'Siding or exterior',
  'Deck, pergola, or pavilion',
  'Something else',
];

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function digitCount(val) {
  return val.replace(/\D/g, '').length;
}

export default function QuoteForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const getFieldError = (field, values = { name, phone, email, projectType, message }) => {
    if (field === 'name' && values.name.trim().length < 2) {
      return 'Please enter your name.';
    }
    if (field === 'email' && !isValidEmail(values.email)) {
      return 'Please enter a valid email address.';
    }
    if (field === 'phone' && values.phone.trim() && digitCount(values.phone) < 10) {
      return 'Phone number must be at least 10 digits.';
    }
    if (field === 'message' && !values.message.trim() && !values.projectType) {
      return 'Please select a project type or describe your job.';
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
          projectType,
          location: location.trim(),
          message: message.trim(),
          company_website: honeypot,
          source: 'contact',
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
      <div style={{ padding: '24px 0', display: 'grid', gap: '12px' }}>
        <h3>Message received</h3>
        <p style={{ color: 'var(--slate)' }}>
          Thanks. We got your message and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '22px' }}>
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

      <div className="field-group">
        <label htmlFor="qf-name" className="field-label">
          Name
        </label>
        <div className="field-control-wrap">
          <input
            id="qf-name"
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '22px' }}>
        <div className="field-group">
          <label htmlFor="qf-phone" className="field-label">
            Phone
          </label>
          <div className="field-control-wrap">
            <input
              id="qf-phone"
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

        <div className="field-group">
          <label htmlFor="qf-email" className="field-label">
            Email
          </label>
          <div className="field-control-wrap">
            <input
              id="qf-email"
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
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '22px' }}>
        <div className="field-group">
          <label htmlFor="qf-type" className="field-label">
            Project type
          </label>
          <div className="field-control-wrap">
            <select
              id="qf-type"
              name="projectType"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="field-input"
            >
              <option value="">Select project type</option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <span className="field-line" aria-hidden="true" />
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="qf-location" className="field-label">
            Project city and state
          </label>
          <div className="field-control-wrap">
            <input
              id="qf-location"
              name="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="field-input"
            />
            <span className="field-line" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="qf-message" className="field-label">
          Message
        </label>
        <div className="field-control-wrap">
          <textarea
            id="qf-message"
            name="message"
            rows={3}
            value={message}
            onChange={(e) => {
              const val = e.target.value;
              setMessage(val);
              if (errors.message && (val.trim() || projectType)) {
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
          className="btn btn-primary btn-submit-full"
        >
          <span>{status === 'sending' ? 'Sending...' : 'Send request'}</span>
          <ArrowUpRight className="btn-arrow" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
