import { useState } from 'react';
import { Link } from 'react-router-dom';
import { footerNavigation } from '@/config/navigation';
import { restaurantConfig } from '@/config/restaurant';
import { BrandMark } from '@/components/layout/BrandMark';
import { openMailDraft } from '@/utils/email';

export function Footer() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="stack">
          <BrandMark />
          <p className="muted">{restaurantConfig.description}</p>
        </div>
        <div className="stack">
          <h2 className="footer-heading">Explore</h2>
          {footerNavigation.map((item) => (
            <Link key={item.href} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="stack">
          <h2 className="footer-heading">Contact</h2>
          <a href={`tel:${restaurantConfig.phone}`}>{restaurantConfig.phone}</a>
          <a href={`mailto:${restaurantConfig.email}`}>{restaurantConfig.email}</a>
          <span className="muted">Opening hours and branch details are editable in configuration.</span>
        </div>
        <form
          className="stack footer-newsletter"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            const email = String(formData.get('newsletter') ?? '').trim();
            if (email) {
              openMailDraft({
                to: restaurantConfig.notificationEmail,
                subject: 'Newsletter subscription request',
                body: `Please add this address to the Elegance newsletter list:\n\n${email}`,
              });
            }
            setSubmitted(true);
          }}
        >
          <h2 className="footer-heading">Newsletter</h2>
          <label className="stack">
            <span className="muted">Email address</span>
            <input type="email" name="newsletter" placeholder="you@example.com" required />
          </label>
          <button className="button button-primary" type="submit">
            Join updates
          </button>
          {submitted ? <p className="success-text">Thanks. Your newsletter email draft opened for {restaurantConfig.notificationEmail}.</p> : null}
        </form>
      </div>
      <div className="container site-footer__bottom">
        <span>&copy; {new Date().getFullYear()} Elegance</span>
        <span className="muted">Red-and-white hospitality, thoughtfully built.</span>
      </div>
    </footer>
  );
}
