import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';
import { SITE, IMG } from '@/lib/site';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact Colonel Williams Resort & Suites in Lake George, NY — phone, email, address and map.',
};

const items = [
  {
    icon: MapPin,
    title: 'Visit',
    lines: ['1787 U.S. 9', 'Lake George, NY 12845'],
    href: SITE.addressMapUrl,
  },
  {
    icon: Phone,
    title: 'Call',
    lines: [SITE.phone, 'Reception 8 AM – 10 PM'],
    href: `tel:${SITE.phoneRaw}`,
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [SITE.email, 'We reply within 24 hrs'],
    href: `mailto:${SITE.email}`,
  },
  {
    icon: Clock,
    title: 'Hours',
    lines: ['Check-In: 3:00 PM', 'Check-Out: 11:00 AM'],
  },
];

export default function ContactPage() {
  return (
    <main className="bg-[#fdfbf6]">
      <PageHeader title="We'd love to hear from you." breadcrumb="Contact" eyebrow="Get In Touch" bg={`${IMG}/slider/slider-2.jpg`} />

      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow-left">Reach Out</span>
            <h2 className="heading-lg mt-4 mb-4">Our team is happy to help.</h2>
            <div className="divider-left" />
            <p className="text-muted mb-9 leading-relaxed">
              Whether you have a question about a reservation, group booking, or something
              special — drop us a note and we&apos;ll reply by email.
            </p>

            <div className="space-y-2">
              {items.map(({ icon: Icon, title, lines, href }) => {
                const inner = (
                  <div className="flex gap-5 items-start py-5 border-b border-primary/10 last:border-b-0 group">
                    <div className="w-12 h-12 border border-primary/15 group-hover:border-accent group-hover:bg-accent group-hover:text-white text-accent flex items-center justify-center shrink-0 transition-all">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="text-[0.72rem] uppercase tracking-[0.22em] text-accent font-semibold mb-1">{title}</div>
                      {lines.map((l) => (
                        <div key={l} className="text-primary font-serif text-lg leading-snug">{l}</div>
                      ))}
                    </div>
                  </div>
                );
                return href ? (
                  <a key={title} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={title}>{inner}</div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        <div className="container-x mt-20">
          <div className="overflow-hidden shadow-soft h-[460px] relative img-frame img-frame-dark">
            <iframe
              src={SITE.mapEmbed}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              title="Resort location"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
