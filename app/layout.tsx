import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display'
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body'
});

export const metadata: Metadata = {
  title: 'Hotel Seven Way | Comfortable stays. Easy access. Warm hospitality.',
  description:
    'Hotel Seven Way offers comfortable stays for families, travelers, and business visitors with convenient location access and warm hospitality.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${manrope.variable} font-[var(--font-body)]`}>
        {children}
      </body>
    </html>
  );
}


