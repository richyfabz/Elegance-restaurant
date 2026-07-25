import { SectionHeading } from '@/components/common/SectionHeading';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';

export function AboutPage() {
  useDocumentMeta(`About | ${restaurantConfig.name}`, 'Learn about Elegance and the way the restaurant experience is structured.');

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow="About" title="A restaurant built around care." description={restaurantConfig.description} />
        <div className="grid-two">
          <article className="card note-card">
            <h2>What we value</h2>
            <p className="muted">Ingredient quality, warm service, and a food-first layout that keeps the website calm and easy to use.</p>
          </article>
          <article className="card note-card">
            <h2>Content note</h2>
            <p className="muted">Business facts are intentionally centralised in configuration while placeholders remain clearly marked for later replacement.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
