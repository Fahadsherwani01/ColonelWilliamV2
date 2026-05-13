'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ReservationForm() {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const params = useSearchParams();

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [roomType, setRoomType] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  // Pre-fill from query string (e.g. when arriving from hero widget)
  useEffect(() => {
    const ci = params.get('check_in');
    const co = params.get('check_out');
    const rt = params.get('room_type');
    if (ci) setCheckIn(ci);
    if (co) setCheckOut(co);
    if (rt) setRoomType(rt);
  }, [params]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');

    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());

    try {
      const r = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Failed to send. Please try again.');
      setStatus('success');
      (e.target as HTMLFormElement).reset();
      setCheckIn(''); setCheckOut(''); setRoomType('');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed to send.');
    }
  }

  return (
    <div className="bg-white p-7 md:p-12 shadow-card max-w-5xl mx-auto relative">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-light to-accent" />

      {status === 'success' && (
        <div className="bg-green-50 border-l-4 border-green-600 text-green-900 p-5 mb-7 rounded-sm">
          <strong className="font-serif text-lg block mb-1">Reservation request received.</strong>
          <p className="text-sm m-0">
            Our team will email you a confirmation within 24 hours. For urgent questions
            please call (518) 668-5727.
          </p>
        </div>
      )}
      {status === 'error' && (
        <div className="bg-red-50 border-l-4 border-red-600 text-red-900 p-5 mb-7 rounded-sm">
          <strong>Something went wrong.</strong>
          <p className="text-sm m-0">{error}</p>
        </div>
      )}

      <form onSubmit={onSubmit} autoComplete="on">
        <div className="flex items-center gap-3 mb-7 pb-5 border-b border-primary/10">
          <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center font-serif text-sm">1</div>
          <h3 className="font-serif text-2xl text-primary m-0">Stay Details</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label htmlFor="check_in" className="field-label">Check-In Date *</label>
            <input id="check_in" name="check_in" type="date" required min={today}
              value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="input" />
          </div>
          <div>
            <label htmlFor="check_out" className="field-label">Check-Out Date *</label>
            <input id="check_out" name="check_out" type="date" required
              min={checkIn || today} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="input" />
          </div>
          <div>
            <label htmlFor="room_type" className="field-label">Room Type *</label>
            <select id="room_type" name="room_type" required value={roomType}
              onChange={(e) => setRoomType(e.target.value)} className="input">
              <option value="">Select a room…</option>
              <option>Queen Room with Two Queen Beds</option>
              <option>Double Room with Two Double Beds</option>
              <option>Junior Suite</option>
              <option>Deluxe Suite</option>
              <option>King Bed Room</option>
              <option>Standard Single Room</option>
              <option>No preference — surprise me</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div>
            <label htmlFor="adults" className="field-label">Adults *</label>
            <select id="adults" name="adults" required defaultValue="2" className="input">
              <option value="1">1 Adult</option>
              <option value="2">2 Adults</option>
              <option value="3">3 Adults</option>
              <option value="4">4 Adults</option>
            </select>
          </div>
          <div>
            <label htmlFor="children" className="field-label">Children</label>
            <select id="children" name="children" defaultValue="0" className="input">
              <option value="0">0 Children</option>
              <option value="1">1 Child</option>
              <option value="2">2 Children</option>
              <option value="3">3 Children</option>
              <option value="4">4 Children</option>
            </select>
          </div>
          <div>
            <label htmlFor="rooms" className="field-label">Rooms Needed</label>
            <select id="rooms" name="rooms" defaultValue="1" className="input">
              <option value="1">1 Room</option>
              <option value="2">2 Rooms</option>
              <option value="3">3 Rooms</option>
              <option value="4">4 Rooms</option>
              <option value="5+">5+ Rooms (Group)</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-7 pb-5 border-b border-primary/10">
          <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center font-serif text-sm">2</div>
          <h3 className="font-serif text-2xl text-primary m-0">Your Information</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="guest_name" className="field-label">Full Name *</label>
            <input id="guest_name" name="guest_name" type="text" required
              placeholder="John Smith" autoComplete="name" className="input" />
          </div>
          <div>
            <label htmlFor="email" className="field-label">Email Address *</label>
            <input id="email" name="email" type="email" required
              placeholder="you@example.com" autoComplete="email" className="input" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div>
            <label htmlFor="phone" className="field-label">Phone Number *</label>
            <input id="phone" name="phone" type="tel" required
              placeholder="(518) 555-1212" autoComplete="tel" className="input" />
          </div>
          <div>
            <label htmlFor="country" className="field-label">Country / Region</label>
            <input id="country" name="country" type="text" placeholder="USA"
              autoComplete="country-name" className="input" />
          </div>
        </div>

        <div className="flex items-center gap-3 mb-7 pb-5 border-b border-primary/10">
          <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center font-serif text-sm">3</div>
          <h3 className="font-serif text-2xl text-primary m-0">Special Requests</h3>
        </div>
        <div className="mb-7">
          <label htmlFor="requests" className="field-label">
            Anything we should know? (allergies, accessibility, occasion, etc.)
          </label>
          <textarea
            id="requests" name="requests" rows={5}
            placeholder="Tell us how we can make your stay special…"
            className="input min-h-[140px]"
          />
        </div>

        <label className="flex items-start gap-3 mb-8 text-sm text-ink/80">
          <input type="checkbox" name="agree" required className="w-4 h-4 mt-1 accent-accent" />
          <span>I agree to be contacted by Colonel Williams Resort regarding my reservation request. *</span>
        </label>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full bg-primary hover:bg-primary-dark text-white uppercase tracking-[0.18em] text-sm font-semibold py-5 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-soft hover:shadow-card"
        >
          {status === 'sending' ? 'Sending…' : 'Submit Reservation Request'}
        </button>
        <p className="text-xs text-muted mt-4 text-center leading-relaxed">
          This is a reservation request — not an instant booking. We confirm availability
          by email within 24 hours. Submissions go to{' '}
          <strong className="text-primary">info@colonelwilliamsresort.com</strong>.
        </p>
      </form>
    </div>
  );
}
