import Image from 'next/image';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteData } from '@/data/siteData';

export function Gallery() {
  return (
    <section id="gallery" className="section-padding">
      <div className="container-width">
        <SectionHeading
          eyebrow="Gallery"
          title="A quick look at the hotel atmosphere"
          description="Placeholder visuals are currently shown here and can be replaced with real property photos anytime."
          centered
        />

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {siteData.galleryImages.map((image, index) => (
            <div key={image} className="card-surface relative aspect-[4/3] overflow-hidden">
              <Image
                src={image}
                alt={`Hotel Seven Way gallery placeholder ${index + 1}`}
                fill
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


