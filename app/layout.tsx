import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'Colonel Williams Resort & Suites — a refined Adirondack retreat in Lake George, NY with spacious rooms, two pools, hot tub, sauna and family-friendly amenities.',
  keywords: [
    'Lake George NY resort', 'Lake George NY motel', 'family-friendly resort',
    'Adirondack hotel', 'Queen room Lake George', 'King bed Lake George',
    'Junior Suite Lake George', 'Deluxe Suite Lake George',
  ],
  metadataBase: new URL('https://colonelwilliamsresort.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#fdfbf6] text-ink">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
