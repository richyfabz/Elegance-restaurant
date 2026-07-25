import { SectionHeading } from '@/components/common/SectionHeading';
import { deliveryFaqs } from '@/data/faqs';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function DeliveryPage() {
  useDocumentMeta(`Delivery | ${restaurantConfig.name}`, 'Understand delivery coverage, hours, notes, and minimum-order placeholders.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Delivery"
          title="Doorstep delivery, explained clearly."
          description="Commercial details stay editable in one place so the page does not pretend to know facts that still need operational confirmation."
        />
        <div className="grid-two">
          <article className="card note-card">
            <h2>Delivery details</h2>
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
            <p className="muted">Minimum order and delivery fee logic remain placeholders until commercial rules are finalised. Delivery timings are estimates and may vary by branch, traffic, and weather.</p>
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
        <a className="button button-primary" href="/pre-order">
          Start a delivery request
        </a>
      </div>
    </section>
  );
}
