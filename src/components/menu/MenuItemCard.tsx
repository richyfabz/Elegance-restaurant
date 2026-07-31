import { motion, useReducedMotion } from 'framer-motion';
import { Flame, Info, ShoppingBag } from 'lucide-react';
import type { MenuItem } from '@/types/menu';
import { currencyFormatter } from '@/data/menu';
import { motionTokens } from '@/config/restaurant';
import { useCart } from '@/state/cart';
import { useUiState } from '@/state/ui';

type MenuItemCardProps = {
  item: MenuItem;
};

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem } = useCart();
  const { openItemDetail, openCartDrawer } = useUiState();
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="menu-card card"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: motionTokens.durationFast }}
    >
      <button type="button" className="menu-card__image-button" onClick={() => openItemDetail(item)} aria-label={`View ${item.name}`}>
        <img src={item.image} alt={item.name} className="menu-card__image" />
      </button>
      <div className="menu-card__content stack">
        <div className="cluster menu-card__meta">
          <span className="pill">{item.category}</span>
          {item.featured ? <span className="pill pill--accent">Featured</span> : null}
          {!item.available ? <span className="pill pill--danger">Sold out</span> : null}
        </div>
        <div className="menu-card__title-row">
          <div className="stack menu-card__copy">
            <h3>{item.name}</h3>
            <p className="muted">{item.description}</p>
          </div>
          {typeof item.spiceLevel === 'number' ? (
            <span className="menu-card__spice" aria-label={`Spice level ${item.spiceLevel} of 3`}>
              <Flame size={15} /> {item.spiceLevel}
            </span>
          ) : null}
        </div>
        <div className="menu-card__bottom">
          <strong>{currencyFormatter.format(item.price)}</strong>
          <div className="cluster">
            <button className="button button-secondary" type="button" onClick={() => openItemDetail(item)}>
              <Info size={16} />
              Details
            </button>
            <button
              className="button button-primary"
              type="button"
              disabled={!item.available}
              onClick={() => {
                addItem(item);
                openCartDrawer();
              }}
            >
              <ShoppingBag size={16} />
              Add
            </button>
          </div>
        </div>
        {item.sectionNote ? <p className="menu-card__note muted">{item.sectionNote}</p> : null}
      </div>
    </motion.article>
  );
}
