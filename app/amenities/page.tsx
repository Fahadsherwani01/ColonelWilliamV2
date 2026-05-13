import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import AmenityFeature from '@/components/AmenityFeature';
import { AMENITIES, IMG } from '@/lib/site';

export const metadata = {
  title: 'Amenities',
  description:
    'Discover the amenities at Colonel Williams Resort & Suites in Lake George, NY: indoor & outdoor pools, hot tub, sauna, BBQ, playground, laundry and more.',
};

export default function AmenitiesPage() {
  return (
    <main className="bg-[#fdfbf6]">
      <PageHeader title="Resort Amenities" breadcrumb="Amenities" eyebrow="What Awaits You" bg={`${IMG}/pool-outdoor.jpg`} />

      <section className="section">
        <div className="container-x">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="eyebrow">What We Offer</span>
            <h2 className="heading-lg mt-4">Every comfort, carefully considered.</h2>
            <div className="divider" />
            <p className="text-muted text-[1.02rem] leading-relaxed">
              From two well-tended pools to family-friendly grounds, our amenities are
              designed for guests of every age — and every weather.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
            {AMENITIES.map((a, i) => (
              <div key={a.title} className="flex gap-5 items-start">
                <div className="num-circle shrink-0 leading-none">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h4 className="font-serif text-xl text-primary mb-2">{a.title}</h4>
                  <p className="text-muted leading-relaxed m-0">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand/30">
        <AmenityFeature
          image={`${IMG}/pool-indoor.jpg`}
          imageAlt="Indoor pool"
          eyebrow="Pool & Spa"
          title="Two pools, year-round comfort."
          body={
            <>
              <p className="mb-3">
                Outdoor pool with cushioned lounge chairs, tables and chairs — pool towels
                set out for you. Indoor pool with hot tub, sauna, and a Kiddie Pool for the
                little ones.
              </p>
              <p>Just bring your sunglasses — we'll handle the rest.</p>
            </>
          }
          cta={<Link href="/gallery" className="btn btn-outline-dark">See Pool Photos</Link>}
        />
      </section>

      <section className="section">
        <AmenityFeature
          reverse
          image={`${IMG}/pool-outdoor.jpg`}
          imageAlt="Picnic grounds"
          eyebrow="Family Grounds"
          title="A backyard built for memories."
          body={
            <>
              <p className="mb-3">
                Shaded picnic tables, BBQ grills, a children&apos;s playground, and open lawn
                space for after-pool naps in the sun. There&apos;s an outdoor basketball court too.
              </p>
              <p>
                We even keep a small store on-site for the things you forgot to pack.
              </p>
            </>
          }
        />
      </section>

      <section className="section bg-primary text-white">
        <div className="container-x grid lg:grid-cols-2 gap-12">
          <div>
            <span className="eyebrow text-accent">Property Policies</span>
            <h2 className="heading-lg text-white mt-4">Check-in &amp; Check-out</h2>
            <div className="divider-left" />
            <div className="space-y-4 text-white/85">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="uppercase tracking-[0.15em] text-xs text-white/60">Check-In</span>
                <span className="font-serif text-accent text-xl">3:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="uppercase tracking-[0.15em] text-xs text-white/60">Check-Out</span>
                <span className="font-serif text-accent text-xl">11:00 AM</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="uppercase tracking-[0.15em] text-xs text-white/60">Late Check-Out</span>
                <span className="font-serif text-accent text-xl">up to 2:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="uppercase tracking-[0.15em] text-xs text-white/60">Late Fee</span>
                <span className="font-serif text-accent text-xl">$30.00</span>
              </div>
            </div>
          </div>
          <div>
            <span className="eyebrow text-accent">House Rules</span>
            <h2 className="heading-lg text-white mt-4">Cancellation &amp; Terms</h2>
            <div className="divider-left" />
            <p className="text-white/80 leading-relaxed mb-4">
              Cancellations must be made <strong>2 days prior</strong> to arrival for weekdays
              and <strong>7 days prior</strong> for weekends, or a 1-night fee applies. Holiday
              bookings require 7 days notice.
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>· Rates based on double occupancy (2 adults).</li>
              <li>· Maximum 4 persons per double room or suite.</li>
              <li>· Quiet hours: 10 PM – 8 AM.</li>
              <li>· All visitors must leave by 9 PM.</li>
              <li>· Pets are not allowed on the property.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 text-center">
        <div className="container-x">
          <h2 className="heading-md mb-4">Ready for your Lake George stay?</h2>
          <p className="text-muted max-w-2xl mx-auto mb-8">
            Reserve your room directly with our team — we'll confirm by email within 24 hours.
          </p>
          <Link href="/reservation" className="btn btn-primary">Reserve Your Room</Link>
        </div>
      </section>
    </main>
  );
}
