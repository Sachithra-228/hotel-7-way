import Image from 'next/image';
import Link from 'next/link';
import { siteData } from '@/data/siteData';

export function Hero() {
  return (
    <section id="home" className="relative isolate">
      <Image
        src={siteData.heroImage}
        alt="Hotel Seven Way exterior"
        fill
        priority
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/85 via-espresso/70 to-espresso/35" />

      <div className="section-padding container-width flex min-h-[82vh] items-center">
        <div className="max-w-3xl">
          <p className="mb-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
            Welcome to {siteData.hotelName}
          </p>
          <h1 className="font-[var(--font-display)] text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {siteData.hotelName}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">{siteData.tagline}</p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="rounded-full bg-gold px-7 py-3 text-center text-sm font-semibold uppercase tracking-wide text-espresso transition hover:bg-sand"
            >
              Book Now
            </Link>
            <a
              href={siteData.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-7 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/15"
            >
              View Location
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


