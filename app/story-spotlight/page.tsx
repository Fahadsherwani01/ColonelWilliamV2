import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { STORIES, IMG } from '@/lib/site';

export const metadata = {
  title: 'Story Spotlight',
  description: 'Guest stories and reviews from Colonel Williams Resort & Suites in Lake George, NY.',
};

export default function StorySpotlightPage() {
  return (
    <main className="bg-[#fdfbf6]">
      <PageHeader
        title="Stories from our guests."
        breadcrumb="Story Spotlight"
        eyebrow="In Their Own Words"
        bg={`${IMG}/slider/slider-3.jpg`}
      />

      <section className="section">
        <div className="container-x max-w-3xl">
          <div className="text-center mb-16">
            <span className="eyebrow">Welcome</span>
            <h2 className="heading-lg mt-4">Where every stay feels like home.</h2>
            <div className="divider" />
            <p className="text-muted text-[1.02rem] leading-relaxed">
              Nestled in the heart of Lake George, Colonel Williams Resort has been a
              cherished getaway for travelers seeking comfort, relaxation, and a touch of
              Adirondack charm.
            </p>
          </div>

          <div className="space-y-8">
            {STORIES.map((s, i) => (
              <article
                key={s.title}
                className="bg-white p-9 md:p-12 shadow-soft relative"
              >
                <div className="absolute top-9 right-9 text-7xl text-accent/15 font-serif leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl" aria-hidden>{s.icon}</span>
                  <h3 className="font-serif text-2xl text-primary m-0">{s.title}</h3>
                </div>
                <div className="text-sm text-muted uppercase tracking-[0.2em] mb-4">
                  — {s.author}
                </div>
                <blockquote className="font-serif italic text-primary text-lg md:text-xl leading-relaxed border-l-2 border-accent pl-5 mb-5">
                  “{s.quote}”
                </blockquote>
                <p className="text-ink/80 leading-relaxed m-0">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[50vh] min-h-[400px] bg-fixed bg-center bg-cover" style={{ backgroundImage: `url('${IMG}/slider/slider-1.jpg')` }}>
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative h-full flex items-center justify-center text-center text-white px-6">
          <div className="max-w-2xl">
            <h2 className="heading-lg text-white mb-4">Write your own story.</h2>
            <p className="text-white/85 mb-7">Reserve your stay and let our team welcome you to Lake George.</p>
            <Link href="/reservation" className="btn btn-primary">Reserve Your Stay</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
