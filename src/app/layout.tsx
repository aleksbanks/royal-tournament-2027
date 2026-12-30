import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  Great_Vibes,
  Ruslan_Display,
} from 'next/font/google';
import './globals.css';

const ruslanDisplay = Ruslan_Display({
  weight: '400',
  subsets: ['cyrillic', 'latin'],
  variable: '--font-display',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  subsets: ['cyrillic', 'latin'],
  variable: '--font-body',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  weight: '400',
  subsets: ['cyrillic', 'latin'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Королевский турнир 2027',
  description:
    'Новогодний турнир гильдий: узнай свою судьбу и храни тайное поручение.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f2eadd',
  colorScheme: 'light',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="ru"
      className={`${ruslanDisplay.variable} ${cormorantGaramond.variable} ${greatVibes.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
