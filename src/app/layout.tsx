import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'AURA ATELIER // The 2026 Jersey Experience',
  description:
    'A cinematic product scrub brand experience celebrating the sacred emotional weight of a football jersey: belief, hope, passion, and excitement.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#060709] text-[#ededed] selection:bg-[#d4af37] selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
