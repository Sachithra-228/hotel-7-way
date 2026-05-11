import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteData } from '@/data/siteData';

export function About() {
  return (
    <section id="about" className="section-padding bg-warm-glow">
      <div className="container-width">
        <SectionHeading
          eyebrow="About"
          title="A welcoming stay for every kind of trip"
          description={siteData.about}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {['Families', 'Travelers', 'Business Visitors', 'Short Stays'].map((audience) => (
            <div key={audience} className="card-surface p-5 text-sm font-medium text-cocoa">
              {audience}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


