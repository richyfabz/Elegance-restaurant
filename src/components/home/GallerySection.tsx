import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/common/SectionHeading';
import { motionTokens } from '@/config/restaurant';

const gallery = [
  { src: '/img/download.jfif', alt: 'A warm portrait of a guest in a bright red jacket.' },
  {
    src: '/img/leisure-young-long-haired-asian-woman-with-cup-sideways-camera-pointing-screen-curly-bearded-indian-man-cheerful-looking-laptop-sitting-stairs-home_259150-58771.avif',
    alt: 'A relaxed pair seated on stairs at home with drinks and a laptop nearby.',
  },
  { src: '/img/istockphoto-2172317014-612x612.jpg', alt: 'A bearded guest giving a thumbs-up while holding a laptop.' },
  { src: '/img/Homem%20bonito%20com%20um%20port%C3%A1til_%20_%20Foto%20Gr%C3%A1tis.jfif', alt: 'A smiling guest presenting a laptop during a portrait session.' },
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
