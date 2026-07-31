import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock3, Star, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motionTokens, restaurantConfig } from '@/config/restaurant';

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero section">
      <div className="container hero__grid">
        <motion.div
          className="hero__content stack"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: motionTokens.staggerBase } },
          }}
        >
          <motion.div
            className="eyebrow"
            variants={{
              hidden: { opacity: 0, y: 8 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : motionTokens.durationFast } },
            }}
          >
            Lagos to Abuja hospitality
          </motion.div>
          <motion.h1
            className="hero__title"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : motionTokens.durationBase } },
            }}
          >
            Nigerian food, plated with quiet confidence.
          </motion.h1>
          <motion.p
            className="hero__copy"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : motionTokens.durationBase } },
            }}
          >
            {restaurantConfig.description} Explore the menu, book a table, or place a pre-order for pickup and doorstep delivery.
          </motion.p>
          <motion.div
            className="cluster"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : motionTokens.durationBase } },
            }}
          >
            <Link className="button button-primary" to="/menu">
              Explore menu <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" to="/reservations">
              Reserve a table
            </Link>
          </motion.div>
          <motion.div
            className="hero__trust card"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : motionTokens.durationBase } },
            }}
          >
            <div className="hero__stars" aria-label="5-star dining experience">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
              ))}
              <span>5-star dining experience</span>
            </div>
            <div className="hero__badges">
              <span className="pill">
                <Clock3 size={14} /> Fresh daily preparation
              </span>
              <span className="pill">
                <Truck size={14} /> Pickup and delivery available
              </span>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero__media"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : motionTokens.durationSlow, ease: motionTokens.easeOut }}
        >
          <img
            src={restaurantConfig.heroImage}
            alt="A generous Nigerian party tray with jollof rice, grilled chicken, plantain, and salad."
            className="hero__image"
          />
          <motion.div
            className="hero__panel card"
            animate={
              reduceMotion
                ? { y: 0 }
                : {
                    y: [0, -6, 0],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 5,
                    repeat: Infinity,
                    ease: motionTokens.easeInOut,
                  }
            }
          >
            <span className="pill">Pre-order today</span>
            <strong>Order for pickup, delivery, or an evening reservation.</strong>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
