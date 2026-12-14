import './globals.css';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import SwRegister from '@/components/SwRegister';

const plex = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['400', '500', '600', '700'] });
export const metadata: Metadata = {
  title: 'Link Cars Sy – قسم السيارات', description: 'قسم السيارات - Link Cars Sy: بيع وشراء وإيجار السيارات في سوريا',
  manifest: '/manifest.json', icons: { icon: '/icon-192.png', apple: '/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'Link Cars Sy', statusBarStyle: 'default' },
};
export const viewport: Viewport = { themeColor: '#0B4D26', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="ar" dir="rtl"><body className={plex.className}>{children}<SwRegister /></body></html>);
}
