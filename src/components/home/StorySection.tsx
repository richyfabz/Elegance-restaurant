import { homeStoryImage } from '@/data/homeMedia';
import { SectionHeading } from '@/components/common/SectionHeading';

export function StorySection() {
  return (
    <section className="section">
      <div className="container story">
        <div className="story__media">
          <img src={homeStoryImage.src} alt={homeStoryImage.alt} />
        </div>
        <div className="story__content stack">
          <SectionHeading
            eyebrow="Brand story"
            title="Built for warm hospitality and careful plates."
            description="Elegance is designed as a modern Nigerian dining room: generous, orderly, and celebratory without feeling loud. Ingredients are treated with respect, and service is meant to feel attentive from first greeting to final plate."
          />
          <div className="story__notes card">
            <p>Thoughtful portions</p>
            <p>Special requests handled with care</p>
            <p>Pickup, delivery, and table service</p>
          </div>
        </div>
      </div>
    </section>
  );
}
