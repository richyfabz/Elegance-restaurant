import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function ContactPage() {
  useDocumentMeta(`Contact | ${restaurantConfig.name}`, 'Find contact placeholders, branch details, and social links.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Contact" title="Find the right contact path." description="Use the placeholder details below until verified business information is connected." />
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
                <a href={link.href}>{link.label}</a>
              </p>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
