import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function PrivacyPage() {
  useDocumentMeta(`Privacy | ${restaurantConfig.name}`, 'Privacy and data handling for reservation and order requests.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Privacy" title="A straightforward privacy notice." description="We only keep the information needed to handle orders, reservations, support requests, and basic site behaviour." />
        <article className="card note-card">
          <p className="muted">
            Cart state and form drafts are stored locally in your browser for convenience. Any future backend, analytics, or payment provider should be disclosed here before launch.
          </p>
        </article>
      </div>
    </section>
  );
}
