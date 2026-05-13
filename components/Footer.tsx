import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Youtube, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { SITE, NAV } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white/85 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

      {/* Newsletter strip */}
      <div className="relative border-b border-white/10">
        <div className="container-x py-12 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="eyebrow-left text-accent">Stay in the Loop</span>
            <h3 className="font-serif text-2xl md:text-3xl text-white mt-3">
              Sign up for seasonal offers &amp; Lake George news.
            </h3>
          </div>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              placeholder="Your email address"
              className="flex-1 bg-white/5 border border-white/20 px-5 py-4 text-white placeholder-white/50 focus:outline-none focus:border-accent rounded-none"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-accent-dark text-white px-7 py-4 uppercase tracking-[0.14em] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              Subscribe <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      <div className="container-x grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 relative">
        <div>
          <Image
            src="/images/logo.png"
            alt={SITE.name}
            width={200}
            height={64}
            className="h-14 w-auto mb-5 brightness-0 invert"
          />
          <p className="text-sm text-white/65 leading-relaxed mb-5">
            A family-run resort in Lake George, NY — comfortable rooms, generous amenities,
            and the warm hospitality of the Adirondacks for over six decades.
          </p>
          <div className="flex gap-2">
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 border border-white/15 hover:border-accent hover:bg-accent flex items-center justify-center transition-colors"
            >
              <Facebook size={15} />
            </a>
            <a
              href={SITE.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-10 h-10 border border-white/15 hover:border-accent hover:bg-accent flex items-center justify-center transition-colors"
            >
              <Youtube size={15} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-white text-lg mb-5">Explore</h4>
          <ul className="space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/70 hover:text-accent transition-colors inline-flex items-center gap-2 group">
                  <span className="w-3 h-px bg-accent group-hover:w-5 transition-all" />
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/reservation" className="text-white/70 hover:text-accent transition-colors inline-flex items-center gap-2 group">
                <span className="w-3 h-px bg-accent group-hover:w-5 transition-all" />
                Reservation
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white text-lg mb-5">Visit Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
              <a
                href={SITE.addressMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-accent transition-colors"
              >
                1787 U.S. 9<br />Lake George, NY 12845
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={16} className="text-accent shrink-0" />
              <a href={`tel:${SITE.phoneRaw}`} className="text-white/75 hover:text-accent transition-colors">
                {SITE.phone}
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={16} className="text-accent shrink-0" />
              <a href={`mailto:${SITE.email}`} className="text-white/75 hover:text-accent transition-colors break-all">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-white text-lg mb-5">Reception Hours</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Monday – Friday</span>
              <span className="text-accent">8 AM – 10 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Saturday – Sunday</span>
              <span className="text-accent">8 AM – 11 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Check-In</span>
              <span className="text-accent">3 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Check-Out</span>
              <span className="text-accent">11 AM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 relative">
        <div className="container-x py-6 flex flex-wrap justify-between items-center gap-3 text-xs text-white/55">
          <div>© {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</div>
          <div className="flex gap-5">
            <Link href="/faqs" className="hover:text-accent transition-colors">FAQs</Link>
            <Link href="/amenities" className="hover:text-accent transition-colors">Policies</Link>
            <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
