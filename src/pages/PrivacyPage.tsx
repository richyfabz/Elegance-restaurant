import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function PrivacyPage() {
  useDocumentMeta(`Privacy | ${restaurantConfig.name}`, 'Privacy and data handling placeholder page.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Privacy" title="A straightforward privacy placeholder." description="No unnecessary personal data is stored beyond the cart and form state needed for this front-end build." />
        <article className="card note-card">
          <p className="muted">
            Replace this page with the final privacy policy before launch. Any real backend, analytics, or payment provider should be documented here.
          </p>
        </article>
      </div>
    </section>
  );
}
