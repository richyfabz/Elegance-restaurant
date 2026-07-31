import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { currencyFormatter, getMenuItemById } from '@/data/menu';
import { motionTokens } from '@/config/restaurant';
import { useCart } from '@/state/cart';
import { useUiState } from '@/state/ui';
import { joinClasses } from '@/utils/format';

export function CartDrawer() {
  const reduceMotion = useReducedMotion();
  const ui = useUiState();
  const open = ui.cartDrawerOpen;
  const close = ui.closeCartDrawer;
  const { lines, subtotal, total, deliveryFee, orderMethod, increaseQuantity, decreaseQuantity, removeItem, clearCart, setOrderMethod } =
    useCart();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <div className="drawer-layer" role="presentation">
          <button className="drawer__backdrop" type="button" aria-label="Close cart backdrop" onClick={close} />
          <motion.aside
            className="drawer surface"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={reduceMotion ? { opacity: 0 } : { x: 420, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { x: 420, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : motionTokens.durationBase, ease: motionTokens.easeOut }}
          >
            <div className="drawer__top">
              <div>
                <p className="eyebrow">Cart</p>
                <h2 id="cart-drawer-title" className="drawer__title">
                  Your order
                </h2>
              </div>
              <button ref={closeButtonRef} className="icon-button" type="button" onClick={close} aria-label="Close cart">
                <X size={20} />
              </button>
            </div>
            <div className="drawer__controls">
              <button
                type="button"
                className={joinClasses('toggle-chip', orderMethod === 'pickup' && 'toggle-chip--active')}
                onClick={() => setOrderMethod('pickup')}
              >
                Pickup
              </button>
              <button
                type="button"
                className={joinClasses('toggle-chip', orderMethod === 'delivery' && 'toggle-chip--active')}
                onClick={() => setOrderMethod('delivery')}
              >
                Delivery
              </button>
            </div>
            <div className="drawer__body">
              {lines.length === 0 ? (
                <div className="empty-state card">
                  <p className="empty-state__title">Your cart is empty.</p>
                  <p className="muted">Browse the menu and add dishes to begin your pre-order.</p>
                </div>
              ) : (
                lines.map((line) => {
                  const item = getMenuItemById(line.itemId);
                  if (!item) {
                    return null;
                  }
                  return (
                    <article key={line.itemId} className="cart-line card">
                      <img src={item.image} alt={item.name} className="cart-line__image" />
                      <div className="stack cart-line__content">
                        <div className="cart-line__top">
                          <div>
                            <h3 className="cart-line__title">{item.name}</h3>
                            <p className="muted">{currencyFormatter.format(item.price)}</p>
                          </div>
                          <button className="icon-button" type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="cluster">
                          <button className="quantity-button" type="button" onClick={() => decreaseQuantity(item.id)} aria-label={`Decrease ${item.name}`}>
                            <Minus size={14} />
                          </button>
                          <span aria-label={`Quantity ${line.quantity}`}>{line.quantity}</span>
                          <button className="quantity-button" type="button" onClick={() => increaseQuantity(item.id)} aria-label={`Increase ${item.name}`}>
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="drawer__subtotal">{currencyFormatter.format(item.price * line.quantity)}</p>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
            <div className="drawer__summary card">
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{currencyFormatter.format(subtotal)}</strong>
              </div>
              <div className="summary-row">
                <span>Delivery fee</span>
                <strong>{currencyFormatter.format(deliveryFee)}</strong>
              </div>
              <div className="summary-row summary-row--total">
                <span>Total</span>
                <strong>{currencyFormatter.format(total)}</strong>
              </div>
              <div className="cluster">
                <Link className="button button-primary" to="/pre-order" onClick={close}>
                  Continue checkout
                </Link>
                <button className="button button-secondary" type="button" onClick={clearCart}>
                  Clear cart
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
