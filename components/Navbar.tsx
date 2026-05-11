'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { siteData } from '@/data/siteData';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cocoa/10 bg-ivory/95 backdrop-blur">
      <div className="container-width flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#home" className="font-[var(--font-display)] text-2xl font-semibold text-espresso">
          {siteData.hotelName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {siteData.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-cocoa transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="rounded-full bg-espresso px-5 py-2 text-sm font-semibold text-white transition hover:bg-cocoa"
          >
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-full border border-cocoa/20 p-2 text-espresso md:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-cocoa/10 bg-white md:hidden">
          <nav className="container-width flex flex-col px-4 py-4 sm:px-6">
            {siteData.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-cocoa transition hover:bg-beige/35 hover:text-espresso"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="mt-2 rounded-lg bg-espresso px-3 py-2 text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Book Now
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}


