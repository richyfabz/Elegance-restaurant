import { SectionHeading } from '@/components/common/SectionHeading';
import { BranchMapCard } from '@/components/common/BranchMapCard';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function ContactPage() {
  useDocumentMeta(`Contact | ${restaurantConfig.name}`, 'Find branch details, contact channels, and social updates.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Contact" title="Find the right contact path." description="Branch details, phone numbers, and social channels are centralised so they can be updated in one place." />
        <div className="grid-two">
          <article className="card note-card">
            <h2>Phone and email</h2>
            <p className="muted">{restaurantConfig.phone}</p>
            <p className="muted">{restaurantConfig.email}</p>
          </article>
          <article className="card note-card">
            <h2>Social</h2>
            {restaurantConfig.socialLinks.map((link) => (
              <p key={link.label}>
                <strong>{link.label}</strong>
                <br />
                <span className="muted">{link.note}</span>
              </p>
            ))}
          </article>
        </div>
        <div className="stack">
          <h2 className="section-title">Find us on the map</h2>
          <div className="grid-two">
            {restaurantConfig.locations.map((location) => (
              <BranchMapCard key={location.id} branch={location} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
