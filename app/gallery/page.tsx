import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Lightbox from '@/components/Lightbox';
import { GALLERY_IDS, IMG } from '@/lib/site';

export const metadata = {
  title: 'Gallery',
  description:
    'Photo gallery of Colonel Williams Resort & Suites — rooms, pools, grounds and amenities in Lake George, NY.',
};

export default function GalleryPage() {
  const images = GALLERY_IDS.map((id) => ({
    src: `${IMG}/gallery/${id}.jpg`,
    alt: `Colonel Williams Resort — photo ${id}`,
  }));

  return (
    <main className="bg-[#fdfbf6]">
      <PageHeader
        title="A look around the resort."
        breadcrumb="Gallery"
        eyebrow="Photo Gallery"
        bg={`${IMG}/slider/slider-2.jpg`}
      />

      <section className="section">
        <div className="container-x">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="eyebrow">Snapshots</span>
            <h2 className="heading-lg mt-4">Rooms, pools &amp; grounds.</h2>
            <div className="divider" />
            <p className="text-muted">Tap any photo to view full size.</p>
          </div>
          <Lightbox images={images} />
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-white">
        <div className="container-x">
          <h2 className="heading-md text-white mb-3">Like what you see?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Reserve your stay today — we'd love to welcome you.
          </p>
          <Link href="/reservation" className="btn btn-primary">Reserve Your Room</Link>
        </div>
      </section>
    </main>
  );
}
