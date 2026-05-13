import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Users, Wifi, Tv, Snowflake } from 'lucide-react';
import type { Room } from '@/lib/site';

const featureIcon: Record<string, React.ReactNode> = {
  Sleeps: <Users size={14} />,
  Wifi: <Wifi size={14} />,
  TV: <Tv size={14} />,
  AC: <Snowflake size={14} />,
};

function iconFor(feature: string) {
  if (feature.startsWith('Sleeps')) return featureIcon.Sleeps;
  if (feature.toLowerCase().includes('wi-fi')) return featureIcon.Wifi;
  if (feature.toLowerCase().includes('tv')) return featureIcon.TV;
  if (feature.toLowerCase().includes('ac')) return featureIcon.AC;
  return <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />;
}

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group bg-white overflow-hidden shadow-soft hover:shadow-card transition-all duration-500 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={room.image}
          alt={room.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 left-4 bg-white/95 text-primary px-3 py-1 text-xs uppercase tracking-widest">
          From $129/night
        </div>
      </div>

      <div className="p-7 flex flex-col flex-1">
        <h3 className="heading-md mb-2 text-primary">{room.name}</h3>
        <p className="text-muted text-[0.95rem] mb-5 leading-relaxed flex-1">{room.blurb}</p>

        <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs text-primary/75 mb-6 border-y border-gray-100 py-4">
          {room.features.map((f) => (
            <span key={f} className="flex items-center gap-2">
              <span className="text-accent">{iconFor(f)}</span>
              {f}
            </span>
          ))}
        </div>

        <Link
          href="/reservation"
          className="inline-flex items-center justify-between font-medium text-primary border-b border-primary/20 pb-3 hover:border-accent hover:text-accent transition-colors uppercase tracking-[0.14em] text-[0.78rem]"
        >
          View &amp; Reserve <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
