import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Rooms } from '@/components/sections/Rooms';
import { Facilities } from '@/components/sections/Facilities';
import { Gallery } from '@/components/sections/Gallery';
import { Location } from '@/components/sections/Location';
import { ContactForm } from '@/components/sections/ContactForm';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Facilities />
        <Gallery />
        <Location />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}


