import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandMark } from '@/components/layout/BrandMark';
import { primaryNavigation } from '@/config/navigation';
import { motionTokens, restaurantConfig } from '@/config/restaurant';
import { useCart } from '@/state/cart';
import { useAuth } from '@/state/auth';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useUiState } from '@/state/ui';
import { joinClasses } from '@/utils/format';

const buttonLabel = 'Order Now';

export function Header() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const cartCount = useCart().itemCount;
  const currentUser = useAuth((state) => state.currentUser);
  const signOut = useAuth((state) => state.signOut);
  const ui = useUiState();
  const { openCartDrawer, mobileMenuOpen, openMobileMenu, closeMobileMenu, toggleMobileMenu } = ui;
  const [isScrolled, setIsScrolled] = useState(false);
  const [desktopNavOpen, setDesktopNavOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const desktopNavRef = useRef<HTMLDivElement | null>(null);

  useScrollLock(mobileMenuOpen);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      triggerRef.current?.focus();
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
        setDesktopNavOpen(false);
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [closeMobileMenu]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!desktopNavOpen) {
        return;
      }
      const target = event.target as Node | null;
      if (target && desktopNavRef.current?.contains(target)) {
        return;
      }
      setDesktopNavOpen(false);
    };

    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [desktopNavOpen]);

  useEffect(() => {
    setDesktopNavOpen(false);
  }, [location.pathname]);

  const solid = isScrolled || location.pathname !== '/';

  return (
    <motion.header
      className={joinClasses('site-header', solid && 'site-header--solid')}
      initial={false}
      animate={{ y: 0 }}
      transition={{ duration: reduceMotion ? 0 : motionTokens.durationFast }}
    >
      <div className="container site-header__inner">
        <BrandMark />
        <div
          className="site-header__desktop-nav"
          ref={desktopNavRef}
          onMouseEnter={() => setDesktopNavOpen(true)}
          onMouseLeave={() => setDesktopNavOpen(false)}
        >
          <button
            className="button button-secondary site-header__desktop-nav-trigger"
            type="button"
            aria-expanded={desktopNavOpen}
            aria-controls="desktop-nav-menu"
            onFocus={() => setDesktopNavOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setDesktopNavOpen(false);
              }
            }}
          >
            Explore
            <ChevronDown size={16} />
          </button>
          <AnimatePresence>
            {desktopNavOpen ? (
              <motion.div
                id="desktop-nav-menu"
                className="site-header__desktop-nav-panel surface"
                role="menu"
                aria-label="Primary navigation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : motionTokens.durationFast }}
              >
                {primaryNavigation.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={() => setDesktopNavOpen(false)}
                    className={({ isActive }) => joinClasses('site-header__desktop-nav-link', isActive && 'site-header__desktop-nav-link--active')}
                    role="menuitem"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
        <div className="site-header__actions">
          <Link className="button button-secondary site-header__desktop-cta" to="/menu">
            {buttonLabel}
          </Link>
          <Link className="button button-primary site-header__desktop-cta" to="/reservations">
            Book a Table
          </Link>
          <button className="icon-button" type="button" onClick={openCartDrawer} aria-label={`Open cart with ${cartCount} items`}>
            <ShoppingBag size={18} />
            <span className="icon-button__count" aria-hidden="true">
              {cartCount}
            </span>
          </button>
          {currentUser ? (
            <>
              <Link className="button button-secondary site-header__desktop-cta" to="/account">
                {currentUser.name.split(' ')[0] ?? 'Account'}
              </Link>
              <button className="button button-ghost site-header__desktop-cta" type="button" onClick={signOut}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="button button-secondary site-header__desktop-cta" to="/login">
                Sign in
              </Link>
              <Link className="button button-primary site-header__desktop-cta" to="/signup">
                Create account
              </Link>
            </>
          )}
          <button
            ref={triggerRef}
            className="icon-button site-header__mobile-trigger"
            type="button"
            onClick={() => {
              toggleMobileMenu();
              if (!mobileMenuOpen) {
                openMobileMenu();
              }
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="mobile-menu__panel surface"
              initial={reduceMotion ? { y: 0 } : { y: -18 }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { y: 0 } : { y: -18 }}
              transition={{ duration: reduceMotion ? 0 : motionTokens.durationBase, ease: motionTokens.easeOut }}
            >
              <div className="mobile-menu__top">
                <BrandMark compact />
                <button className="icon-button" type="button" onClick={closeMobileMenu} aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>
              <nav className="mobile-menu__nav" aria-label="Mobile primary">
                {primaryNavigation.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={closeMobileMenu}
                    className={({ isActive }) => joinClasses('mobile-menu__link', isActive && 'mobile-menu__link--active')}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mobile-menu__actions">
                <Link className="button button-secondary" to="/menu" onClick={closeMobileMenu}>
                  {buttonLabel}
                </Link>
                <Link className="button button-primary" to="/reservations" onClick={closeMobileMenu}>
                  Book a Table
                </Link>
                {currentUser ? (
                  <>
                    <Link className="button button-secondary" to="/account" onClick={closeMobileMenu}>
                      Account
                    </Link>
                    <button className="button button-ghost" type="button" onClick={() => { signOut(); closeMobileMenu(); }}>
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link className="button button-secondary" to="/login" onClick={closeMobileMenu}>
                      Sign in
                    </Link>
                    <Link className="button button-primary" to="/signup" onClick={closeMobileMenu}>
                      Create account
                    </Link>
                  </>
                )}
              </div>
              <p className="mobile-menu__note muted">{restaurantConfig.tagline}</p>
            </motion.div>
            <button className="mobile-menu__backdrop" type="button" aria-label="Close menu backdrop" onClick={closeMobileMenu} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
