import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/common/SectionHeading';
import { motionTokens } from '@/config/restaurant';

const gallery = [
  { src: '/img/Nigerian%20jollof.jfif', alt: 'A jollof rice plate with chicken and plantain.' },
  { src: '/img/download.webp', alt: 'A celebratory tray of Nigerian dishes laid out together.' },
  { src: '/img/download%20(1).webp', alt: 'Pounded yam served with rich egusi soup.' },
  { src: '/img/download%20(4).webp', alt: 'Grilled suya skewers with peppers.' },
  { src: '/img/%D7%90%D7%95%D7%9B%D7%9C%20%D7%96%D7%94%20%D7%9B%D7%90%D7%9F.webp', alt: 'A whole grilled fish with vegetables and lemon.' },
  { src: '/img/download%20(3).webp', alt: 'A chicken-filled wrap with vegetables and sauce.' },
];

export function GallerySection() {
  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Gallery"
          title="An editorial spread of the kitchen."
          description="Food, service, and atmosphere are shown in a mixed composition so the page feels art-directed instead of templated."
        />
        <div className="gallery">
          {gallery.map((item, index) => (
            <motion.figure
              key={item.src}
              className={`gallery__item gallery__item--${(index % 4) + 1}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: motionTokens.durationBase, delay: index * 0.05 }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
