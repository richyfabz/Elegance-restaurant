import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function TermsPage() {
  useDocumentMeta(`Terms | ${restaurantConfig.name}`, 'Terms and conditions placeholder page.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Terms" title="Terms placeholder." description="The website uses honest mock submission messaging until a real order system is connected." />
        <article className="card note-card">
          <p className="muted">
            Replace this page with production legal terms before release. {restaurantConfig.name} does not confirm reservations or take payment inside this front-end build.
          </p>
        </article>
      </div>
    </section>
  );
}
