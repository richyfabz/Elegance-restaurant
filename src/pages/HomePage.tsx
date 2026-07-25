import { Hero } from '@/components/home/Hero';
import { SignatureDishes } from '@/components/home/SignatureDishes';
import { StorySection } from '@/components/home/StorySection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { ExperienceStrip } from '@/components/home/ExperienceStrip';
import { GallerySection } from '@/components/home/GallerySection';
import { LocationPreview } from '@/components/home/LocationPreview';
import { TestimonialCarousel } from '@/components/testimonials/TestimonialCarousel';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function HomePage() {
  useDocumentMeta(
    `${restaurantConfig.name} | Nigerian restaurant, pre-order, reservations and delivery`,
    restaurantConfig.description,
  );

  return (
    <>
      <Hero />
      <SignatureDishes />
      <StorySection />
      <ServicesSection />
      <ExperienceStrip />
      <section className="section">
        <div className="container stack">
          <SectionHeading
            eyebrow="Testimonials"
            title="Guest notes, presented with restraint."
            description="Demo content is clearly marked so it can be replaced with verified guest stories later."
          />
          <TestimonialCarousel />
        </div>
      </section>
      <GallerySection />
      <section className="section reservation-callout">
        <div className="container reservation-callout__inner card">
          <div className="stack">
            <SectionHeading
              eyebrow="Book ahead"
              title="Reserve a table without the back and forth."
              description="Choose a date, time, guest count, and special request in a single focused flow."
            />
          </div>
          <div className="reservation-callout__cta">
            <a className="button button-primary" href="/reservations">
              Book a table
            </a>
            <a className="button button-secondary" href="/pre-order">
              Pre-order instead
            </a>
          </div>
        </div>
      </section>
      <LocationPreview />
    </>
  );
}
