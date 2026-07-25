import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';
import { useAuth } from '@/state/auth';

export function AccountPage() {
  const navigate = useNavigate();
  const currentUser = useAuth((state) => state.currentUser);
  const signOut = useAuth((state) => state.signOut);
  const hydrated = useAuth((state) => state.hydrated);
  const hydrate = useAuth((state) => state.hydrate);
  useDocumentMeta(`Account | ${restaurantConfig.name}`, 'Manage your local account details and sign out.');

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!currentUser) {
    if (!hydrated) {
      return null;
    }
    return (
      <section className="section">
        <div className="container stack">
          <SectionHeading eyebrow="Account" title="You are not signed in." description="Create an account or sign in to continue." />
          <div className="cluster">
            <Link className="button button-primary" to="/login">
              Sign in
            </Link>
            <Link className="button button-secondary" to="/signup">
              Create account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container stack auth-shell">
        <SectionHeading eyebrow="Account" title={`Welcome back, ${currentUser.name}.`} description="Your account is stored locally in this browser." />
        <article className="card auth-card stack" aria-label="Account details">
          <p>
            <strong>Email:</strong> {currentUser.email}
          </p>
          <p className="muted">Created on {new Date(currentUser.createdAt).toLocaleString()}</p>
          <div className="cluster">
            <button
              className="button button-primary"
              type="button"
              onClick={() => {
                signOut();
                navigate('/');
              }}
            >
              Sign out
            </button>
            <Link className="button button-secondary" to="/menu">
              Browse menu
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
