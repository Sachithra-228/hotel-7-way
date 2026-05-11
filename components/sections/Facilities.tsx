import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteData } from '@/data/siteData';

export function Facilities() {
  return (
    <section id="facilities" className="section-padding bg-beige/25">
      <div className="container-width">
        <SectionHeading
          eyebrow="Facilities"
          title="Practical comforts for a smooth stay"
          description="Thoughtful amenities designed to support restful stays and convenient travel planning."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.facilities.map((facility) => {
            const Icon = facility.icon;
            return (
              <article key={facility.title} className="card-surface p-6 transition-transform hover:-translate-y-1">
                <div className="inline-flex rounded-xl bg-gold/10 p-3 text-gold">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-espresso">{facility.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa/85">{facility.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


