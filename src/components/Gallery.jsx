import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { RevealGroup, RevealItem, EASE } from './Reveal';
import shave from '../assets/images/shave.webp';
import child from '../assets/images/child.webp';
import beard from '../assets/images/beard-crop.webp';
import color from '../assets/images/color.webp';
import curly from '../assets/images/curly.webp';

const ITEMS = [
  {
    key: 'executive',
    cls: 'gal--wide',
    src: shave,
    w: 626,
    h: 417,
    alt: 'Hot lather beard shave with a straight razor in progress',
    kicker: 'Transformation Focus',
    title: 'Bespoke Executive Cut & Beard Contour',
    tag: 'Bright & Beauty',
    large: true,
  },
  {
    key: 'junior',
    cls: 'gal--tall',
    src: child,
    w: 800,
    h: 1200,
    alt: 'Young boy with a neat, modern spiky-top fade haircut',
    kicker: 'Young Gentlemen',
    title: 'Junior Gent Care',
    large: true,
    position: 'top',
  },
  {
    key: 'beard',
    cls: 'gal--square',
    src: beard,
    w: 600,
    h: 600,
    alt: 'Close view of a beard being shaped and lined with a razor',
    kicker: 'Precision',
    title: 'Beard Architecture',
  },
  {
    key: 'color',
    cls: 'gal--square',
    src: color,
    w: 640,
    h: 640,
    alt: 'Modern men\'s hair color with blonde highlights',
    kicker: 'Custom Pigment',
    title: 'Color Crafting',
  },
  {
    key: 'curly',
    cls: 'gal--square',
    src: curly,
    w: 474,
    h: 474,
    alt: 'Curly hair volume with a faded side and defined edge',
    kicker: 'Texture Art',
    title: 'Wave & Curl Definition',
  },
];

function Lightbox({ index, onClose, onStep }) {
  const closeRef = useRef(null);
  const item = ITEMS[index];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose, onStep]);

  return (
    <m.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} – enlarged photo`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close photo">
        <Icon name="close" size={24} />
      </button>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
        aria-label="Previous photo"
      >
        <Icon name="arrowRight" size={22} style={{ transform: 'rotate(180deg)' }} />
      </button>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
        aria-label="Next photo"
      >
        <Icon name="arrowRight" size={22} />
      </button>
      <m.figure
        key={item.key}
        className="lightbox__figure"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <img src={item.src} alt={item.alt} />
        <figcaption>
          <span>{item.kicker}</span> {item.title}
        </figcaption>
      </m.figure>
    </m.div>
  );
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);
  const lastTrigger = useRef(null);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d) => setOpenIndex((i) => (i === null ? i : (i + d + ITEMS.length) % ITEMS.length)), []);

  return (
    <section className="section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="gallery-head">
          <SectionHeading eyebrow="Visual Chronicle" title="The Art of Grooming" align="left" lines="left" id="gallery-title" />
          <p className="gallery-head__lead">
            A glimpse into our craft, precision cuts, and refined men's transformations in Arakkonam.
          </p>
        </div>

        <RevealGroup className="gallery" stagger={0.1}>
          {ITEMS.map((it, i) => (
            <RevealItem className={`gal ${it.cls} img-shadow`} key={it.key}>
              <button
                type="button"
                className="gal__btn"
                aria-label={`View larger: ${it.title}`}
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setOpenIndex(i);
                }}
              >
                <img
                  src={it.src}
                  alt={it.alt}
                  width={it.w}
                  height={it.h}
                  loading="lazy"
                  decoding="async"
                  style={it.position ? { objectPosition: `center ${it.position}` } : undefined}
                />
                <span className="gal__shade" aria-hidden="true" />
                <span className="gal__caption">
                  <span className="gal__kicker">{it.kicker}</span>
                  <span className={it.large ? 'gal__title gal__title--lg' : 'gal__title'}>{it.title}</span>
                </span>
                {it.tag && <span className="gal__tag">{it.tag}</span>}
              </button>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <AnimatePresence>{openIndex !== null && <Lightbox index={openIndex} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  );
}
