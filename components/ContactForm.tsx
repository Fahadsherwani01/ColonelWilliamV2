'use client';

import { useState } from 'react';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const fd = new FormData(e.currentTarget);
    const payload = { kind: 'contact', ...Object.fromEntries(fd.entries()) };
    try {
      const r = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Failed to send.');
      setStatus('success');
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed to send.');
    }
  }

  return (
    <div className="bg-white p-8 md:p-10 shadow-card relative">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-light to-accent" />

      <span className="eyebrow-left">Write to Us</span>
      <h3 className="font-serif text-2xl md:text-3xl text-primary mt-3 mb-2">Send us a message</h3>
      <p className="text-muted text-sm mb-7">We typically reply within 24 hours.</p>

      {status === 'success' && (
        <div className="bg-green-50 border-l-4 border-green-600 text-green-900 p-4 mb-5 text-sm">
          Thanks — your message has been sent. We&apos;ll reply shortly.
        </div>
      )}
      {status === 'error' && (
        <div className="bg-red-50 border-l-4 border-red-600 text-red-900 p-4 mb-5 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div>
            <label className="field-label">Full Name *</label>
            <input name="guest_name" type="text" required className="input" />
          </div>
          <div>
            <label className="field-label">Email *</label>
            <input name="email" type="email" required className="input" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div>
            <label className="field-label">Phone</label>
            <input name="phone" type="tel" className="input" />
          </div>
          <div>
            <label className="field-label">Subject</label>
            <input name="subject" type="text" placeholder="What's this about?" className="input" />
          </div>
        </div>
        <div className="mb-6">
          <label className="field-label">Message *</label>
          <textarea name="requests" rows={5} required className="input min-h-[140px]" placeholder="Tell us what you need…" />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full bg-primary hover:bg-primary-dark text-white uppercase tracking-[0.18em] text-sm font-semibold py-4 transition-all disabled:opacity-60 shadow-soft hover:shadow-card"
        >
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
