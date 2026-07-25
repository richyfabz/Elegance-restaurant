import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { testimonials } from '@/data/testimonials';
import { StarRating } from '@/components/common/StarRating';
import { motionTokens } from '@/config/restaurant';

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const touchStart = useRef<number | null>(null);
  const active = testimonials[index] ?? testimonials[0]!;

  useEffect(() => {
    if (paused || reduceMotion) {
      return;
    }
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <div
      className="testimonial-carousel card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const end = event.changedTouches[0]?.clientX ?? null;
        if (touchStart.current !== null && end !== null) {
          const delta = end - touchStart.current;
          if (Math.abs(delta) > 40) {
            setIndex((current) => (delta < 0 ? (current + 1) % testimonials.length : (current - 1 + testimonials.length) % testimonials.length));
          }
        }
        touchStart.current = null;
      }}
    >
      <div className="testimonial-carousel__toolbar">
        <button type="button" className="icon-button" onClick={() => setIndex((current) => (current - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial">
          <ChevronLeft size={18} />
        </button>
        <button type="button" className="icon-button" onClick={() => setIndex((current) => (current + 1) % testimonials.length)} aria-label="Next testimonial">
          <ChevronRight size={18} />
        </button>
      </div>
      <AnimatePresence mode="wait">
        <motion.figure
          key={active.id}
          className="testimonial-carousel__figure"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: reduceMotion ? 0 : motionTokens.durationBase }}
        >
          <Quote className="testimonial-carousel__quote" size={30} />
          <div className="testimonial-carousel__avatar">
            <img src={active.portrait} alt="" aria-hidden="true" />
          </div>
          <blockquote className="testimonial-carousel__quote-text">{active.quote}</blockquote>
          <figcaption className="testimonial-carousel__caption">
            <strong>{active.name}</strong>
            <span className="muted">{active.location}</span>
            {active.isDemo ? <span className="pill">Demo testimonial</span> : null}
            <StarRating value={active.rating} label={`${active.rating} out of 5 stars`} />
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </div>
  );
}
