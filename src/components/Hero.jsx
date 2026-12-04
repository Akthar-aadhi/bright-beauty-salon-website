import { m } from 'framer-motion';
import Icon, { Stars } from './Icon';
import { EASE } from './Reveal';
import shave from '../assets/images/shave.webp';
import curly from '../assets/images/curly.webp';
import color from '../assets/images/color.webp';

const rise = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

/** Headline line that slides up from behind a mask. */
function Line({ children, delay, className = '' }) {
  return (
    <span className="reveal-line">
      <m.span
        className={`reveal-line__inner ${className}`}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </m.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__inner">
          <m.div
            className="hero__media img-shadow"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.15, ease: EASE }}
          >
            <div className="hero__grid">
              <div className="hero__panel hero__panel--a">
                <img
                  src={shave}
                  alt="Barber shaping a beard with lather and a straight razor at Bright & Beauty Salon"
                  width="626"
                  height="417"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
              <div className="hero__panel hero__panel--b">
                <img
                  src={curly}
                  alt="Defined curls styled on top with a precision fade"
                  width="474"
                  height="474"
                  decoding="async"
                />
              </div>
              <div className="hero__panel hero__panel--c">
                <img
                  src={color}
                  alt="Men's hair with blonde highlights and modern styling"
                  width="640"
                  height="640"
                  decoding="async"
                />
              </div>
            </div>
            <div className="hero__chips">
              <p className="chip chip--gold">Atelier In Action • Arakkonam</p>
              <p className="chip chip--verified">
                <Icon name="checkCircle" size={16} />
                <span>Master Styling</span>
              </p>
            </div>
          </m.div>

          <div className="hero__copy">
            <m.div className="eyebrow" {...rise(0.35)}>
              <span className="eyebrow__line" aria-hidden="true" />
              <span>Men's Grooming &amp; Salon • Arakkonam</span>
              <span className="eyebrow__line" aria-hidden="true" />
            </m.div>

            <h1 className="display" id="hero-title">
              <Line delay={0.45}>Defined by Style.</Line>
              <Line delay={0.6} className="accent">
                Driven by Confidence.
              </Line>
            </h1>

            <m.p className="hero__lead" {...rise(0.8)}>
              Experience professional men's grooming, precision haircuts and modern styling tailored to your distinct
              persona at Bright &amp; Beauty Salon.
            </m.p>

            <div className="hero__buttons">
              <m.a href="#booking" className="btn btn--dark" {...rise(0.95)}>
                Book Your Appointment
              </m.a>
              <m.a href="#services" className="btn btn--ghost" {...rise(1.05)}>
                Explore Services
              </m.a>
            </div>

            <m.div className="hero__proof" {...rise(1.2)}>
              <Stars size={18} />
              <span>500+ Google Reviews&nbsp; | &nbsp;Trusted Local Reputation</span>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
