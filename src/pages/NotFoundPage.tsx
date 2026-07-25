import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function NotFoundPage() {
  useDocumentMeta(`404 | ${restaurantConfig.name}`, 'Page not found.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="404" title="We could not find that page." description="Use the navigation to get back to the restaurant experience." />
        <Link className="button button-primary" to="/">
          Return home
        </Link>
      </div>
    </section>
  );
}
