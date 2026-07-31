import { ArrowRight, CalendarDays, Soup, Truck, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';

const services = [
  { title: 'Dine-in', href: '/reservations', icon: UtensilsCrossed, text: 'Book a calm, comfortable table for lunch or dinner.' },
  { title: 'Pre-order', href: '/pre-order', icon: Soup, text: 'Plan ahead for pickup or delivery and save time.' },
  { title: 'Table reservation', href: '/reservations', icon: CalendarDays, text: 'Share guest count, occasion, and special requests.' },
  { title: 'Doorstep delivery', href: '/delivery', icon: Truck, text: 'Check service zones and delivery handling details.' },
];

export function ServicesSection() {
  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Dining services"
          title="Every path leads somewhere useful."
          description="Each service card routes directly into a real workflow so guests can act quickly from mobile or desktop."
        />
        <div className="grid-four">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link key={service.title} className="service-card card" to={service.href}>
                <Icon size={22} />
                <strong>{service.title}</strong>
                <p className="muted">{service.text}</p>
                <span className="service-card__link">
                  Continue <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
