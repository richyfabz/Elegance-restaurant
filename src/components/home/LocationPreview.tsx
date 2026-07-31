import { ArrowRight, Clock3, MapPin, PhoneCall } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { restaurantConfig } from '@/config/restaurant';

export function LocationPreview() {
  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Locations and delivery"
          title="Branch details are centralised, not duplicated."
          description="Branch facts live in configuration so opening hours, contact details, and directions can be updated without touching the layout."
        />
        <div className="grid-two">
          {restaurantConfig.locations.map((location) => (
            <article key={location.id} className="location-card card">
              <div className="cluster">
                <MapPin size={18} />
                <strong>{location.name}</strong>
              </div>
              <p className="muted">{location.address}</p>
              <p className="cluster">
                <Clock3 size={16} />
                Delivery {location.deliveryAvailable ? 'available' : 'unavailable'}
              </p>
              <p className="cluster">
                <PhoneCall size={16} />
                {location.phone}
              </p>
              <a className="button button-secondary" href={location.directionsUrl}>
                Directions <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
