import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteData } from '@/data/siteData';

export function Rooms() {
  return (
    <section id="rooms" className="section-padding">
      <div className="container-width">
        <SectionHeading
          eyebrow="Rooms"
          title="Comfort-focused options for every guest"
          description="Choose from clean, practical, and thoughtfully designed room options based on your travel needs."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteData.rooms.map((room) => (
            <article key={room.name} className="card-surface overflow-hidden">
              <div className="relative h-56">
                <Image src={room.image} alt={room.name} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-[var(--font-display)] text-2xl font-semibold text-espresso">{room.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cocoa/85">{room.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-cocoa">
                  {room.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  className="mt-6 inline-flex rounded-full bg-espresso px-5 py-2 text-sm font-semibold text-white transition hover:bg-cocoa"
                >
                  Inquire Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


