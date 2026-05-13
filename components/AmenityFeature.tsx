import Image from 'next/image';

type Props = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  body: string | React.ReactNode;
  reverse?: boolean;
  cta?: React.ReactNode;
};

export default function AmenityFeature({ image, imageAlt, eyebrow, title, body, reverse, cta }: Props) {
  return (
    <div className="container-x grid lg:grid-cols-12 gap-10 items-center">
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="relative aspect-[4/3] img-frame img-frame-dark overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className={`lg:col-span-5 ${reverse ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}`}>
        <span className="eyebrow-left">{eyebrow}</span>
        <h2 className="heading-lg mt-4 mb-4">{title}</h2>
        <div className="divider-left" />
        <div className="text-ink/80 leading-relaxed text-[1.02rem]">{body}</div>
        {cta && <div className="mt-7">{cta}</div>}
      </div>
    </div>
  );
}
