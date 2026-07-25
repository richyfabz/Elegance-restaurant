import { SectionHeading } from '@/components/common/SectionHeading';
import { ReservationForm } from '@/components/forms/ReservationForm';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function ReservationsPage() {
  useDocumentMeta(`Reservations | ${restaurantConfig.name}`, 'Request a table reservation with special requests and accessibility needs.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Reservations"
          title="Request a table."
          description="Choose your time, guest count, seating preference, and any special needs. Reservations are limited to 2026 and must fall within the next 48 hours."
        />
        <div className="grid-two">
          <div className="stack">
            <article className="card note-card">
              <p className="eyebrow">Alternative times</p>
              <p className="muted">If a slot is unavailable, nearby slots remain visible in the form so you can adjust without starting over. The restaurant contact number is shown in the form for further help.</p>
            </article>
            <article className="card note-card">
              <p className="eyebrow">Accessibility</p>
              <p className="muted">Please tell us about wheelchair access, step-free seating, or child seating needs in the form.</p>
            </article>
          </div>
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}
