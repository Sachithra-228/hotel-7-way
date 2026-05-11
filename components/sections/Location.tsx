import { MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteData } from '@/data/siteData';

export function Location() {
  return (
    <section id="location" className="section-padding bg-beige/20">
      <div className="container-width grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Location"
            title="Easy access when you need it most"
            description="Find us quickly and plan your route in a few taps."
          />

          <div className="card-surface mt-6 p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 text-gold" size={20} />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold">Address Area</p>
                <p className="mt-2 text-sm leading-relaxed text-cocoa/85">{siteData.address}</p>
              </div>
            </div>

            <a
              href={siteData.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-espresso px-5 py-2 text-sm font-semibold text-white transition hover:bg-cocoa"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="card-surface overflow-hidden">
          <iframe
            title="Hotel Seven Way Google Map"
            src={siteData.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[380px] w-full border-0 sm:h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}


