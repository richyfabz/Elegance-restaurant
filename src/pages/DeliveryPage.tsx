import { SectionHeading } from '@/components/common/SectionHeading';
import { BranchMapCard } from '@/components/common/BranchMapCard';
import { deliveryFaqs } from '@/data/faqs';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';
import { Link } from 'react-router-dom';

export function DeliveryPage() {
  useDocumentMeta(`Delivery | ${restaurantConfig.name}`, 'Understand delivery coverage, hours, notes, and branch availability.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Delivery"
          title="Doorstep delivery, explained clearly."
          description="Commercial details stay editable in one place, so the page stays honest while branch-level delivery rules remain easy to update."
        />
        <div className="grid-two">
          <article className="card note-card">
            <h2>Delivery promise</h2>
            <p className="muted">{restaurantConfig.diningPromise}</p>
          </article>
          <article className="card note-card">
            <h2>Service zones</h2>
            {restaurantConfig.deliveryZones.map((zone) => (
              <p key={zone.city}>
                <strong>{zone.city}</strong> - <span className="muted">{zone.summary}</span>
              </p>
            ))}
          </article>
        </div>
        <div className="grid-two">
          <article className="card note-card">
            <h2>Hours and fees</h2>
            <p className="muted">Minimum order values and delivery fee logic are configured separately from the page so they can change without a redesign.</p>
          </article>
          <article className="card note-card">
            <h2>Special handling</h2>
            <p className="muted">Keep sauces separate, include landmark details, and mention any temperature-sensitive items in your order request.</p>
          </article>
        </div>
        <div className="stack">
          <h2 className="section-title">Frequently asked questions</h2>
          <div className="stack">
            {deliveryFaqs.map((faq) => (
              <details key={faq.question} className="card faq">
                <summary>{faq.question}</summary>
                <p className="muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="stack">
          <h2 className="section-title">Branch maps</h2>
          <div className="grid-two">
            {restaurantConfig.locations.map((location) => (
              <BranchMapCard key={location.id} branch={location} />
            ))}
          </div>
        </div>
        <Link className="button button-primary" to="/pre-order">
          Start a delivery request
        </Link>
      </div>
    </section>
  );
}
