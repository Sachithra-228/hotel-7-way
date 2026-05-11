import Link from 'next/link';
import { siteData } from '@/data/siteData';

export function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-white">
      <div className="container-width section-padding grid gap-10 md:grid-cols-3 md:py-14">
        <div>
          <h3 className="font-[var(--font-display)] text-2xl font-semibold text-espresso">{siteData.hotelName}</h3>
          <p className="mt-3 max-w-sm text-sm text-cocoa/85">{siteData.tagline}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-cocoa/90">
            {siteData.navItems.map((item) => (
              <li key={item.href}>
                <Link className="transition hover:text-gold" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-cocoa/90">
            <li>{siteData.address}</li>
            <li>
              <a className="transition hover:text-gold" href={`tel:${siteData.phone}`}>
                {siteData.phone}
              </a>
            </li>
            <li>
              <a className="transition hover:text-gold" href={`mailto:${siteData.email}`}>
                {siteData.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cocoa/10 px-4 py-4 text-center text-xs text-cocoa/70 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {siteData.hotelName}. All rights reserved.
      </div>
    </footer>
  );
}


