'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, BedDouble, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '@/lib/site';

export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [room, setRoom] = useState('');

  function submitWidget(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set('check_in', checkIn);
    if (checkOut) params.set('check_out', checkOut);
    if (room) params.set('room_type', room);
    router.push('/reservation?' + params.toString());
  }

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-black -mt-px">
      {/* Slides */}
      {HERO_SLIDES.map((s, i) => (
        <div key={s.src} className={`hero-slide ${i === idx ? 'active' : ''}`}>
          <div className="ken absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${s.src}')` }} />
        </div>
      ))}

      {/* Vignette overlay */}
      <div className="absolute inset-0 hero-vignette" />

      {/* Top label */}
      <div className="absolute top-20 lg:top-24 left-1/2 -translate-x-1/2 z-10 text-center text-white/90 w-full px-6">
        <div className="eyebrow text-white/80 whitespace-nowrap text-[0.7rem] sm:text-xs">Since 1960 · Lake George, NY</div>
      </div>

      {/* Hero text — sits in middle, leaves bottom room for widget */}
      <div className="relative z-10 min-h-[100svh] flex flex-col items-center justify-center text-center text-white px-6 pt-32 pb-56 lg:pb-64">
        <h1 className="text-white font-serif font-bold leading-[0.98] text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[5.5rem] drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)] max-w-5xl">
          A Timeless Retreat in the<br />
          <span className="italic text-accent-light">Heart of the Adirondacks</span>
        </h1>
        <div className="mx-auto h-px w-24 bg-accent/70 my-7" />
        <p className="text-base md:text-lg text-white/90 max-w-2xl tracking-wide">
          Colonel Williams Resort &amp; Suites — refined comfort, indoor &amp; outdoor pools, and
          the warm, family-run hospitality Lake George has loved for generations.
        </p>

        <div className="flex gap-3 mt-9 flex-wrap justify-center">
          <Link href="/reservation" className="btn btn-primary">Reserve Your Stay</Link>
          <Link href="/gallery" className="btn btn-outline-white">Explore the Resort</Link>
        </div>
      </div>

      {/* Slide indicator */}
      <div className="absolute bottom-40 sm:bottom-44 lg:bottom-52 left-1/2 -translate-x-1/2 z-10 flex items-center gap-4 text-white/80 text-xs tracking-widest">
        <span>{String(idx + 1).padStart(2, '0')}</span>
        <div className="flex gap-1">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-px transition-all ${i === idx ? 'w-10 bg-accent' : 'w-6 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
        <span>{String(HERO_SLIDES.length).padStart(2, '0')}</span>
      </div>

      {/* Floating booking widget */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 z-20 w-[94%] max-w-4xl">
        <form
          onSubmit={submitWidget}
          className="bg-white shadow-deep grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]"
        >
          <div className="p-5 border-b sm:border-b-0 sm:border-r border-gray-100">
            <label htmlFor="hw_in" className="field-label flex items-center gap-2">
              <Calendar size={12} className="text-accent" /> Arrive
            </label>
            <input
              id="hw_in"
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent border-0 p-0 focus:outline-none text-[15px] font-medium text-primary"
            />
          </div>
          <div className="p-5 border-b sm:border-b-0 sm:border-r border-gray-100">
            <label htmlFor="hw_out" className="field-label flex items-center gap-2">
              <Calendar size={12} className="text-accent" /> Depart
            </label>
            <input
              id="hw_out"
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent border-0 p-0 focus:outline-none text-[15px] font-medium text-primary"
            />
          </div>
          <div className="p-5 border-b sm:border-b-0 lg:border-r border-gray-100">
            <label htmlFor="hw_room" className="field-label flex items-center gap-2">
              <BedDouble size={12} className="text-accent" /> Room
            </label>
            <select
              id="hw_room"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="w-full bg-transparent border-0 p-0 focus:outline-none text-[15px] font-medium text-primary"
            >
              <option value="">Any Room</option>
              <option>Queen Room with Two Queen Beds</option>
              <option>Double Room with Two Double Beds</option>
              <option>Junior Suite</option>
              <option>Deluxe Suite</option>
              <option>King Bed Room</option>
              <option>Standard Single Room</option>
            </select>
          </div>
          <button
            type="submit"
            className="whitespace-nowrap bg-primary hover:bg-primary-dark text-white uppercase text-[0.78rem] tracking-[0.16em] font-semibold px-6 lg:px-10 py-5 lg:py-0 transition-colors inline-flex items-center justify-center gap-2"
          >
            Check Availability <ArrowRight size={14} />
          </button>
        </form>
      </div>
    </section>
  );
}
