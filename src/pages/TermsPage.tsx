import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function TermsPage() {
  useDocumentMeta(`Terms | ${restaurantConfig.name}`, 'Terms governing mock pre-orders, reservations, and site use.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Terms" title="Terms of use for the restaurant site." description="The site supports mock pre-orders and reservation requests, so the terms explain how those requests are handled." />
        <article className="card note-card">
          <p className="muted">
            {restaurantConfig.name} does not confirm reservations or take payment inside this front-end build. Final legal terms, refund language, and service policies should be reviewed before launch.
          </p>
        </article>
      </div>
    </section>
  );
}
