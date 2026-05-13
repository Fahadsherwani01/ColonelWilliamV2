import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Quote } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import RoomCard from '@/components/RoomCard';
import StatsBar from '@/components/StatsBar';
import AmenityFeature from '@/components/AmenityFeature';
import { AMENITIES, ROOMS, TESTIMONIALS, IMG, GALLERY_IDS } from '@/lib/site';

export default function HomePage() {
  return (
    <main className="bg-[#fdfbf6]">
      <HeroSlider />

      {/* Spacer for booking widget overhang */}
      <div className="h-40 sm:h-28 lg:h-24 bg-[#fdfbf6]" />

      {/* === Welcome === */}
      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <span className="eyebrow-left">Welcome to the Resort</span>
            <h2 className="heading-lg mt-4 mb-4">
              An Adirondack escape where comfort meets quiet luxury.
            </h2>
            <div className="divider-left" />
            <p className="text-ink/80 leading-relaxed text-[1.02rem] mb-5">
              Set on landscaped grounds just minutes from Lake George Village, Colonel Williams
              Resort &amp; Suites is the kind of place that turns a getaway into a tradition.
              Spacious cottage-style rooms, two well-tended pools, a hot tub, and the warm
              hospitality of a family-run inn.
            </p>
            <p className="text-ink/80 leading-relaxed text-[1.02rem] mb-7">
              The Trolley to the Village stops at our door every 30 minutes — making The Great
              Escape, Lake George Outlets, lakeside dining, and Million Dollar Beach all minutes
              away.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/story-spotlight" className="btn btn-dark">Our Story</Link>
              <Link href="/amenities" className="btn btn-outline-dark">All Amenities</Link>
            </div>
          </div>

          {/* Decorative image stack */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <div className="relative aspect-[4/5] img-frame img-frame-dark overflow-hidden max-w-[460px] ml-auto">
              <Image
                src={`${IMG}/welcome.jpg`}
                alt="Colonel Williams Resort grounds"
                fill
                sizes="(min-width:1024px) 38vw, 80vw"
                className="object-cover"
              />
            </div>
            <div className="hidden md:block absolute -bottom-10 -left-2 w-56 aspect-square overflow-hidden img-frame img-frame-dark shadow-card">
              <Image
                src={`${IMG}/pool-outdoor.jpg`}
                alt="Outdoor pool"
                fill
                sizes="14rem"
                className="object-cover"
              />
            </div>
            <div className="hidden md:flex absolute top-6 -left-6 bg-primary text-white px-6 py-7 w-44 shadow-card flex-col items-start">
              <div className="font-serif text-5xl text-accent leading-none">60</div>
              <div className="text-[0.7rem] uppercase tracking-[0.22em] mt-2 text-white/80">
                Years of Hospitality
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Stats bar === */}
      <StatsBar />

      {/* === Rooms === */}
      <section className="section bg-sand/30">
        <div className="container-x">
          <div className="text-center mb-14">
            <span className="eyebrow">Accommodations</span>
            <h2 className="heading-lg mt-4">Rooms &amp; Suites</h2>
            <div className="divider" />
            <p className="text-muted max-w-2xl mx-auto text-[1.02rem]">
              From cozy standard rooms to spacious family suites — every room is air-conditioned
              and comes with refrigerator, microwave, and a smart TV.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ROOMS.map((r) => <RoomCard key={r.slug} room={r} />)}
          </div>
          <div className="text-center mt-12">
            <Link href="/reservation" className="btn btn-dark">Reserve Your Room</Link>
          </div>
        </div>
      </section>

      {/* === Pool feature === */}
      <section className="section">
        <AmenityFeature
          image={`${IMG}/pool-indoor.jpg`}
          imageAlt="Indoor pool"
          eyebrow="Indoor & Outdoor Pools"
          title="Two pools, year-round."
          body={
            <>
              <p className="mb-3">
                Cool off in the heated outdoor pool with cushioned lounge chairs, or
                slip into the indoor pool on rainy days — complete with hot tub, sauna,
                and a kiddie pool for the little ones.
              </p>
              <p>Towels are set out by the staff. Just bring your sunglasses.</p>
            </>
          }
          cta={<Link href="/amenities" className="btn btn-outline-dark">See All Amenities</Link>}
        />
      </section>

      {/* === Amenities grid === */}
      <section className="section bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
        <div className="container-x relative">
          <div className="text-center mb-14">
            <span className="eyebrow text-accent">Resort Features</span>
            <h2 className="heading-lg mt-4 text-white">Amenities You&apos;ll Love</h2>
            <div className="divider" />
            <p className="text-white/70 max-w-2xl mx-auto text-[1.02rem]">
              Generously appointed for families and travelers alike.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {AMENITIES.slice(0, 12).map((a, i) => (
              <div key={a.title} className="flex items-start gap-4">
                <div className="num-circle shrink-0">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">{a.title}</h4>
                  <p className="text-white/65 text-sm leading-relaxed m-0">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === Gallery preview — asymmetric === */}
      <section className="section">
        <div className="container-x">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <span className="eyebrow-left">Photo Gallery</span>
              <h2 className="heading-lg mt-3">A glimpse around the resort.</h2>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-2 text-primary hover:text-accent border-b border-primary/30 hover:border-accent pb-2 uppercase tracking-[0.14em] text-xs font-semibold transition-colors">
              View Full Gallery <ChevronRight size={14} />
            </Link>
          </div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-4 gap-4 md:grid-rows-2 md:h-[560px]">
            {[
              { id: GALLERY_IDS[0], cls: 'col-span-4 md:col-span-2 md:row-span-2' },
              { id: GALLERY_IDS[1], cls: 'col-span-2 md:col-span-1' },
              { id: GALLERY_IDS[2], cls: 'col-span-2 md:col-span-1' },
              { id: GALLERY_IDS[3], cls: 'col-span-2 md:col-span-1' },
              { id: GALLERY_IDS[4], cls: 'col-span-2 md:col-span-1' },
            ].map((g) => (
              <Link
                key={g.id}
                href="/gallery"
                className={`relative overflow-hidden group ${g.cls}`}
              >
                <Image
                  src={`${IMG}/gallery/${g.id}.jpg`}
                  alt={`Gallery photo ${g.id}`}
                  fill
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* === Testimonials === */}
      <section className="section bg-cream relative">
        <div className="container-x">
          <div className="text-center mb-14">
            <Quote size={36} className="text-accent mx-auto mb-3" strokeWidth={1.5} />
            <span className="eyebrow">Guest Stories</span>
            <h2 className="heading-lg mt-4">Loved by families, year after year.</h2>
            <div className="divider" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.author}
                className="relative bg-white p-9 shadow-soft hover:shadow-card transition-all duration-300"
              >
                <div className="text-accent tracking-[0.4em] mb-4 text-sm">★ ★ ★ ★ ★</div>
                <blockquote className="font-serif italic text-primary text-lg leading-relaxed mb-6">
                  “{t.body}”
                </blockquote>
                <figcaption className="flex items-center gap-3 pt-5 border-t border-primary/10">
                  <div className="w-11 h-11 rounded-full bg-primary text-accent flex items-center justify-center font-serif text-lg">
                    {t.author[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-primary">{t.author}</div>
                    <div className="text-xs text-muted uppercase tracking-widest">{t.location}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/story-spotlight" className="btn btn-outline-dark">Read More Stories</Link>
          </div>
        </div>
      </section>

      {/* === Parallax CTA banner === */}
      <section className="relative h-[60vh] min-h-[460px] bg-fixed bg-center bg-cover overflow-hidden" style={{ backgroundImage: `url('${IMG}/slider/slider-3.jpg')` }}>
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative h-full flex items-center justify-center text-center text-white px-6">
          <div className="max-w-2xl">
            <span className="eyebrow text-white/85">Plan Your Stay</span>
            <h2 className="heading-lg text-white mt-4 mb-5">Your Lake George story begins here.</h2>
            <p className="text-white/85 mb-8 text-lg leading-relaxed">
              Book directly with us for the best rate, a friendly welcome, and easy cancellations.
            </p>
            <div className="flex gap-3 flex-wrap justify-center">
              <Link href="/reservation" className="btn btn-primary">Reserve Your Room</Link>
              <a href="tel:5186685727" className="btn btn-outline-white">Call (518) 668-5727</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
