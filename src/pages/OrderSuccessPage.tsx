import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

type LocationState = {
  reference?: string;
  message?: string;
};

export function OrderSuccessPage() {
  const location = useLocation();
  const state = location.state as LocationState | null;
  useDocumentMeta(`Order received | ${restaurantConfig.name}`, 'Your pre-order request has been received.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="Success" title="Your pre-order request has been received." />
        <article className="card success-panel">
          <CheckCircle2 size={32} />
          <p>{state?.message ?? 'This mocked request has been captured locally for review.'}</p>
          {state?.reference ? <strong>Reference: {state.reference}</strong> : null}
          <p className="muted">No payment has been taken and no kitchen confirmation is implied.</p>
          <div className="cluster">
            <Link className="button button-primary" to="/menu">
              Back to menu
            </Link>
            <Link className="button button-secondary" to="/delivery">
              View delivery
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
