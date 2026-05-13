'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mail, MapPin, Facebook, Youtube } from 'lucide-react';
import { SITE, NAV } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const transparent = isHome && !scrolled;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60]">
      {/* Top info bar — always dark, always readable */}
      <div className="hidden lg:block bg-primary-dark text-white/85 text-[0.78rem] py-2.5">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 whitespace-nowrap">
          <div className="flex flex-wrap gap-6">
            <a href={`tel:${SITE.phoneRaw}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Phone size={13} /> {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Mail size={13} /> {SITE.email}
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} /> {SITE.address}
            </span>
          </div>
          <div className="flex gap-3">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-accent transition-colors">
              <Facebook size={14} />
            </a>
            <a href={SITE.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-accent transition-colors">
              <Youtube size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Main nav — always has a backdrop so it's always readable */}
      <nav
        className={`relative transition-all duration-300 ${
          transparent
            ? 'bg-primary-dark/55 backdrop-blur-[2px] border-b border-white/10'
            : 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-[0_2px_24px_rgba(0,0,0,0.06)]'
        }`}
      >
        {/* Soft gradient veil on transparent — adds extra contrast at the top */}
        {transparent && (
          <div className="absolute inset-x-0 -top-12 h-32 bg-gradient-to-b from-black/40 via-black/15 to-transparent pointer-events-none" aria-hidden />
        )}

        <div className="container-x relative flex items-center justify-between py-3 lg:py-4 gap-4">
          <Link href="/" className="shrink-0 flex items-center" aria-label="Home">
            <Image
              src="/images/logo.png"
              alt={SITE.name}
              width={220}
              height={70}
              className={`h-12 lg:h-14 w-auto transition-[filter] ${transparent ? 'brightness-0 invert' : ''}`}
              priority
            />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden p-2 ${transparent ? 'text-white' : 'text-primary'}`}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>

          <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
            {NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`block whitespace-nowrap px-3 xl:px-4 py-2 text-[0.78rem] xl:text-[0.82rem] uppercase tracking-[0.14em] font-semibold transition-colors relative ${
                      transparent
                        ? `text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] hover:text-accent-light ${active ? 'text-accent-light' : ''}`
                        : `text-primary hover:text-accent ${active ? 'text-accent' : ''}`
                    }`}
                  >
                    {n.label}
                    {active && (
                      <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-px ${transparent ? 'bg-accent-light' : 'bg-accent'}`} />
                    )}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/reservation"
                className="whitespace-nowrap inline-block bg-accent hover:bg-accent-dark text-white text-[0.74rem] xl:text-[0.78rem] uppercase tracking-[0.16em] font-semibold px-5 xl:px-6 py-3 ml-3 shadow-soft hover:shadow-card transition-all"
              >
                Book a Stay
              </Link>
            </li>
          </ul>
        </div>

        {open && (
          <div className="lg:hidden bg-white shadow-md border-t border-gray-100">
            <ul className="container-x flex flex-col py-3 list-none m-0 p-0">
              {NAV.map((n) => {
                const active = pathname === n.href;
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className={`block px-2 py-3.5 text-sm uppercase tracking-[0.14em] font-medium border-b border-gray-100 ${
                        active ? 'text-accent' : 'text-primary/85 hover:text-accent'
                      }`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-4 pb-2">
                <Link
                  href="/reservation"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center bg-accent text-white uppercase tracking-[0.16em] text-sm font-semibold px-6 py-4 shadow-soft"
                >
                  Book a Stay
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
}
