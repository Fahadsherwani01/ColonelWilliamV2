import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import ReservationForm from '@/components/ReservationForm';
import { IMG } from '@/lib/site';
import { Star, MailCheck, Heart, Phone } from 'lucide-react';

export const metadata = {
  title: 'Reservation',
  description:
    'Reserve your stay at Colonel Williams Resort & Suites in Lake George, NY. Quick reservation form — our team confirms by email.',
};

export default function ReservationPage() {
  return (
    <main className="bg-[#fdfbf6]">
      <PageHeader title="Reserve Your Stay" breadcrumb="Reservation" eyebrow="Begin Your Getaway" bg={`${IMG}/slider/slider-1.jpg`} />

      <section className="section">
        <div className="container-x">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="eyebrow">Book Direct &amp; Save</span>
            <h2 className="heading-lg mt-4">Make a reservation.</h2>
            <div className="divider" />
            <p className="text-muted text-[1.02rem] leading-relaxed">
              Tell us about your stay — our team will confirm availability by email within
              24 hours. For instant assistance, call{' '}
              <a href="tel:5186685727" className="text-accent hover:text-accent-dark underline-offset-4 hover:underline">(518) 668-5727</a>.
            </p>
          </div>

          <Suspense fallback={<div className="text-center text-muted py-10">Loading…</div>}>
            <ReservationForm />
          </Suspense>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
            {[
              { Icon: Star, title: 'Best Rate Promise', body: 'Book directly with us for the best available price. No hidden fees.' },
              { Icon: MailCheck, title: 'Fast Confirmation', body: 'We respond to requests within 24 hours — often much faster.' },
              { Icon: Heart, title: 'Personal Touch', body: 'Speak directly with our team. Share special requests easily.' },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="text-center p-7 bg-white shadow-soft hover:shadow-card transition-all">
                <div className="w-14 h-14 mx-auto mb-4 border border-accent/40 text-accent flex items-center justify-center">
                  <Icon size={22} />
                </div>
                <h4 className="font-serif text-xl mb-2">{title}</h4>
                <p className="text-muted text-sm m-0 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14 bg-primary text-white py-10 px-6">
            <Phone size={28} className="mx-auto mb-3 text-accent" />
            <p className="text-white/80 uppercase tracking-[0.2em] text-xs mb-1">Prefer to book by phone?</p>
            <a href="tel:5186685727" className="font-serif text-3xl md:text-4xl text-accent hover:text-accent-light transition-colors">
              (518) 668-5727
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
