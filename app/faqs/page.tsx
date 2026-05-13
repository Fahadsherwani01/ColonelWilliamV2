import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { FAQS, IMG } from '@/lib/site';

export const metadata = {
  title: 'FAQs',
  description: 'Frequently asked questions about Colonel Williams Resort & Suites in Lake George, NY.',
};

export default function FAQsPage() {
  return (
    <main className="bg-[#fdfbf6]">
      <PageHeader
        title="Frequently Asked Questions"
        breadcrumb="FAQs"
        eyebrow="Helpful Answers"
        bg={`${IMG}/slider/slider-1.jpg`}
      />

      <section className="section">
        <div className="container-x max-w-3xl">
          <div className="text-center mb-12">
            <span className="eyebrow">Your Questions Answered</span>
            <h2 className="heading-lg mt-4">Everything you need to know.</h2>
            <div className="divider" />
            <p className="text-muted">
              Don&apos;t see your question?{' '}
              <Link href="/contact" className="text-accent hover:text-accent-dark underline-offset-4 hover:underline">Get in touch</Link>{' '}
              or call{' '}
              <a href="tel:5186685727" className="text-accent hover:text-accent-dark underline-offset-4 hover:underline">(518) 668-5727</a>.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                className="bg-white border border-gray-200 group overflow-hidden transition-all hover:shadow-soft"
                open={i === 0}
              >
                <summary className="flex justify-between items-center cursor-pointer px-7 py-6 font-serif text-primary text-lg md:text-xl gap-4">
                  <span>{f.q}</span>
                  <span className="text-accent text-3xl font-light leading-none transition-transform group-open:rotate-45 shrink-0">+</span>
                </summary>
                <div className="px-7 pb-7 text-ink/85 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-white">
        <div className="container-x">
          <h2 className="heading-md text-white mb-3">Still curious?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Our friendly team is happy to help — call or send us a quick message.
          </p>
          <Link href="/contact" className="btn btn-primary">Contact Us</Link>
        </div>
      </section>
    </main>
  );
}
