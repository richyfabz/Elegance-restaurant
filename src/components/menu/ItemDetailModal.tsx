import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Share2, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { MenuItem } from '@/types/menu';
import { currencyFormatter } from '@/data/menu';
import { motionTokens } from '@/config/restaurant';
import { useCart } from '@/state/cart';
import { useScrollLock } from '@/hooks/useScrollLock';

type ItemDetailModalProps = {
  item: MenuItem;
  onClose: () => void;
};

export function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();
  const { addItem } = useCart();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [sharing, setSharing] = useState(false);
  const [shareMessage, setShareMessage] = useState<string | null>(null);

  useScrollLock(true);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') {
      return `/menu?item=${encodeURIComponent(item.slug)}`;
    }
    return new URL(`/menu?item=${encodeURIComponent(item.slug)}`, window.location.origin).toString();
  }, [item.slug]);

  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const trigger = triggerRef.current;
    return () => trigger?.focus();
  }, []);

  const handleClose = useCallback(() => {
    if (new URLSearchParams(location.search).has('item')) {
      navigate({ pathname: '/menu', search: '' }, { replace: true });
    }
    onClose();
  }, [location.search, navigate, onClose]);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [handleClose]);

  async function handleShare() {
    if (sharing) {
      return;
    }

    setSharing(true);
    setShareMessage(null);

    try {
      const shareData = {
        title: `${item.name} | Elegance`,
        text: `Have a look at ${item.name} at Elegance.`,
        url: shareUrl,
      };

      const shareSupported = typeof navigator.share === 'function' && (!navigator.canShare || navigator.canShare(shareData));
      if (shareSupported) {
        await navigator.share(shareData);
        setShareMessage('Share sheet opened.');
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setShareMessage('Product link copied to clipboard.');
        return;
      }

      window.prompt('Copy this product link', shareUrl);
      setShareMessage('Copy the link above to share this product.');
    } catch (error) {
      const cancellation = error instanceof DOMException && (error.name === 'AbortError' || error.name === 'NotAllowedError');
      if (cancellation) {
        setShareMessage('Sharing cancelled.');
        return;
      }

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(shareUrl);
          setShareMessage('Sharing is unavailable here, so the product link was copied instead.');
          return;
        }
      } catch {
        // Fall through to the generic message below.
      }

      setShareMessage('Sharing is unavailable in this browser.');
    } finally {
      setSharing(false);
    }
  }

  return (
    <motion.div className="dialog-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" className="dialog__backdrop" aria-label="Close item details backdrop" onClick={handleClose} />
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
        <button className="icon-button dialog__close" type="button" onClick={handleClose} aria-label="Close item details" ref={closeRef}>
          <X size={20} />
        </button>
        <div className="dialog__media">
          <img src={item.images[0] ?? item.image} alt={item.name} className="dialog__image" loading="eager" decoding="async" />
        </div>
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
            {item.featured ? <span className="pill pill--accent">Featured</span> : null}
          </div>
          <h3 id="item-detail-title" className="dialog__title">
            {item.name}
          </h3>
          <p className="dialog__description">{item.description}</p>
          <div className="dialog__price-row">
            <strong className="dialog__price">{currencyFormatter.format(item.price)}</strong>
            {item.spiceLevel ? <span className="dialog__spice">Spice level {item.spiceLevel} of 3</span> : null}
          </div>
          {item.options?.length ? (
            <div className="stack dialog__options">
              <p className="dialog__section-label">Suggested extras</p>
              <div className="cluster">
                {item.options.map((option) => (
                  <span key={option.id} className="pill">
                    {option.label} +{currencyFormatter.format(option.priceDelta)}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          <div className="cluster">
            <button className="button button-primary" type="button" disabled={!item.available} onClick={() => addItem(item)}>
              Add to cart
            </button>
            <button className="button button-secondary" type="button" onClick={handleShare} disabled={sharing}>
              {sharing ? 'Sharing...' : <><Share2 size={16} /> Share product</>}
            </button>
            <button className="button button-secondary" type="button" onClick={handleClose}>
              Continue browsing
            </button>
          </div>
          {shareMessage ? (
            <p className="dialog__status" aria-live="polite">
              <Copy size={14} aria-hidden="true" /> {shareMessage}
            </p>
          ) : null}
        </div>
      </motion.section>
    </motion.div>
  );
}
