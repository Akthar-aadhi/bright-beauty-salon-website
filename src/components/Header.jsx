import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import Icon from './Icon';
import { BUSINESS, NAV_LINKS } from '../data/site';
import logoSm from '../assets/images/logo-sm.webp';
import { EASE } from './Reveal';

/** Highlights the nav link of the section currently in view. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || !els.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const NAV_IDS = NAV_LINKS.map((l) => l.id);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const active = useActiveSection(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open, close on Escape / when resized to desktop.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 1200px)');
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    <m.header
      className={`header${scrolled ? ' header--scrolled' : ''}`}
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="container header__bar">
        <a href="#home" className="brand" aria-label={`${BUSINESS.name} – home`} onClick={close}>
          <m.img
            src={logoSm}
            alt=""
            width="160"
            height="95"
            className="brand__logo"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          />
          <span className="brand__text">
            <span className="brand__name">Bright &amp; Beauty</span>
            <span className="brand__tag">Bespoke Salon &amp; Grooming</span>
          </span>
        </a>

        <m.nav
          className="nav"
          aria-label="Primary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`nav__link${active === l.id ? ' is-active' : ''}`}
              aria-current={active === l.id ? 'true' : undefined}
            >
              {l.label}
            </a>
          ))}
        </m.nav>

        <div className="header__actions">
          <a href="#booking" className="btn btn--outline header__book">
            Book Appointment
          </a>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="header__call"
            aria-label={`Call ${BUSINESS.name} on ${BUSINESS.phoneDisplay}`}
          >
            <Icon name="phone" size={16} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </m.header>

      {/* Rendered outside <header> so the fixed-position menu isn't affected by the header's transform. */}
      <AnimatePresence>
        {open && (
          <>
            <m.div
              className="menu-backdrop"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <m.div
              id="mobile-menu"
              className="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <nav aria-label="Mobile">
                <ul>
                  {NAV_LINKS.map((l, i) => (
                    <m.li
                      key={l.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.05 + i * 0.045, ease: EASE }}
                    >
                      <a
                        href={`#${l.id}`}
                        onClick={close}
                        className={active === l.id ? 'is-active' : undefined}
                        aria-current={active === l.id ? 'true' : undefined}
                      >
                        {l.label}
                      </a>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <m.div
                className="mobile-menu__cta"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35, ease: EASE }}
              >
                <a href="#booking" className="btn btn--dark btn--block" onClick={close}>
                  Book Appointment
                </a>
                <a href={`tel:${BUSINESS.phoneTel}`} className="mobile-menu__phone">
                  <Icon name="phone" size={16} /> {BUSINESS.phoneDisplay}
                </a>
              </m.div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
