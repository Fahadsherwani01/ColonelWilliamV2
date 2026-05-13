import Link from 'next/link';

type Props = {
  title: string;
  bg: string;
  breadcrumb?: string;
  eyebrow?: string;
};

export default function PageHeader({ title, bg, breadcrumb, eyebrow }: Props) {
  return (
    <header
      className="relative h-[60vh] min-h-[420px] bg-cover bg-center flex items-center justify-center text-white text-center -mt-px"
      style={{ backgroundImage: `url('${bg}')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/55 to-primary/85" />
      <div className="absolute inset-0 bg-noise opacity-20" />
      <div className="relative z-10 px-6 max-w-4xl">
        {eyebrow && <span className="eyebrow text-white/85 mb-4">{eyebrow}</span>}
        <h1 className="font-serif text-white text-4xl md:text-6xl leading-tight">{title}</h1>
        <div className="mx-auto h-px w-20 bg-accent my-6" />
        {breadcrumb && (
          <div className="text-xs text-white/85 uppercase tracking-[0.22em]">
            <Link href="/" className="hover:text-accent">Home</Link>
            <span className="mx-3 text-accent">/</span>
            <span>{breadcrumb}</span>
          </div>
        )}
      </div>
    </header>
  );
}
