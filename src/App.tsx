import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';
import { AppRoutes } from '@/router';
import { CartDrawer } from '@/components/order/CartDrawer';
import { ItemDetailModal } from '@/components/menu/ItemDetailModal';
import { useUiState } from '@/state/ui';

export function App() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const ui = useUiState();
  const detail = ui.itemDetail;
  const closeDetail = ui.closeItemDetail;

  useEffect(() => {
    closeDetail();
  }, [closeDetail, location.pathname]);

  return (
    <div className="site-shell">
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="route-frame"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.32 }}
          >
            <AppRoutes />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <CartDrawer />
      <AnimatePresence>
        {detail ? <ItemDetailModal item={detail} onClose={closeDetail} /> : null}
      </AnimatePresence>
    </div>
  );
}
