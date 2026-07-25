import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

type LocationState = {
  reference?: string;
  message?: string;
};

export function ReservationSuccessPage() {
  const location = useLocation();
  const state = location.state as LocationState | null;
  useDocumentMeta(`Reservation received | ${restaurantConfig.name}`, 'Your reservation request has been received.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Success" title="Your reservation request has been received." />
        <article className="card success-panel">
          <CheckCircle2 size={32} />
          <p>{state?.message ?? 'This reservation request has been captured locally for review.'}</p>
          {state?.reference ? <strong>Reference: {state.reference}</strong> : null}
          <p className="muted">This is a request only. Final confirmation still depends on the restaurant team.</p>
          <div className="cluster">
            <Link className="button button-primary" to="/reservations">
              Request another
            </Link>
            <Link className="button button-secondary" to="/">
              Home
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
