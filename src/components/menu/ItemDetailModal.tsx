import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useEffect, useRef, type MouseEvent } from 'react';
import type { MenuItem } from '@/types/menu';
import { currencyFormatter } from '@/data/menu';
import { motionTokens } from '@/config/restaurant';
import { useCart } from '@/state/cart';
import { useUiState } from '@/state/ui';
import { useScrollLock } from '@/hooks/useScrollLock';

type ItemDetailModalProps = {
  item: MenuItem;
  onClose: () => void;
};

export function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  const reduceMotion = useReducedMotion();
  const { addItem } = useCart();
  const { openCartDrawer } = useUiState();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useScrollLock(true);

  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const trigger = triggerRef.current;
    return () => trigger?.focus();
  }, []);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div className="dialog-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <button type="button" className="dialog__backdrop" aria-label="Close item details backdrop" onClick={onClose} />
        <motion.section
          className="dialog surface"
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-detail-title"
          onClick={(event: MouseEvent<HTMLElement>) => event.stopPropagation()}
          initial={reduceMotion ? { scale: 1 } : { scale: 0.96, y: 12 }}
          animate={{ scale: 1, y: 0 }}
          exit={reduceMotion ? { scale: 1 } : { scale: 0.96, y: 12 }}
          transition={{ duration: reduceMotion ? 0 : motionTokens.durationBase, ease: motionTokens.easeOut }}
        >
          <button className="icon-button dialog__close" type="button" onClick={onClose} aria-label="Close item details" ref={closeRef}>
            <X size={20} />
          </button>
          <img src={item.image} alt={item.name} className="dialog__image" />
          <div className="stack dialog__content">
            <div className="cluster">
              <span className="pill">{item.category}</span>
              {item.available ? (
                <span className="pill pill--success">
                  <Check size={14} /> Available
                </span>
              ) : (
                <span className="pill pill--danger">Sold out</span>
              )}
            </div>
            <h3 id="item-detail-title" className="dialog__title">
              {item.name}
            </h3>
            <p className="muted">{item.description}</p>
            <p className="dialog__price">{currencyFormatter.format(item.price)}</p>
            <div className="cluster">
              <button
                className="button button-primary"
                type="button"
                disabled={!item.available}
                onClick={() => {
                  addItem(item);
                  onClose();
                  openCartDrawer();
                }}
              >
                Add to cart
              </button>
              <button className="button button-secondary" type="button" onClick={onClose}>
                Continue browsing
              </button>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  );
}
