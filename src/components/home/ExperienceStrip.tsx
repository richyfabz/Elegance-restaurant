import { SectionHeading } from '@/components/common/SectionHeading';

const highlights = [
  '5-star dining experience',
  'Fresh daily preparation',
  'Delivery coverage in selected zones',
  'Carefully selected Nigerian dishes',
];

export function ExperienceStrip() {
  return (
    <section className="section experience-strip">
      <div className="container stack">
        <SectionHeading eyebrow="Experience" title="A short read on what guests can expect." align="center" />
        <div className="experience-strip__grid card">
          {highlights.map((item) => (
            <div key={item} className="experience-strip__item">
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
