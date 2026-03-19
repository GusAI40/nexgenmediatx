import { Inter } from 'next/font/google';
import './globals.css';
import ConditionalLayout from '@/components/ConditionalLayout';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'NexGen Media | Video Production DFW | Dallas-Fort Worth TX',
  description:
    'NexGen Media TX — full-service creative production studio in Dallas-Fort Worth. Videography, photography, drone, brand films, commercials, real estate media, and event coverage. 300+ projects, 400+ happy clients.',
  keywords:
    'video production DFW, videography Dallas, photography Fort Worth, drone services DFW, brand video production Dallas, commercial video Texas, real estate media DFW, event videography Dallas',
  openGraph: {
    title: 'NexGen Media | Video Production DFW',
    description:
      'Full-service creative production studio in Dallas-Fort Worth. We make brands impossible to ignore.',
    url: 'https://nexgenmediatx.com',
    siteName: 'NexGen Media TX',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexGen Media | Video Production DFW',
    description: 'Full-service creative production studio in Dallas-Fort Worth.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'NexGen Media TX',
  description:
    'Full-service creative production studio in Dallas-Fort Worth. Videography, photography, drone, brand films, and more.',
  url: 'https://nexgenmediatx.com',
  telephone: '(469) 800-0000',
  email: 'gussanchez@nexgenmediatx.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dallas',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 32.7767,
      longitude: -96.797,
    },
    geoRadius: '80000',
  },
  sameAs: [
    'https://www.instagram.com/nexgenmediatx/',
    'https://www.facebook.com/profile.php?id=61568497056187',
    'https://www.tiktok.com/@nexgenmediatx',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '400',
    bestRating: '5',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#0A0A0A] text-[#F5F5F0] antialiased">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
