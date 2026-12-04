import { m } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: '0px 0px -10% 0px' };

/** Fade + subtle upward movement when scrolled into view. Transform/opacity only → no layout shift. */
export function Reveal({ as = 'div', delay = 0, y = 24, className, children, ...rest }) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

const groupVariants = (stagger, delayChildren) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Parent that staggers the <RevealItem> children inside it. */
export function RevealGroup({ as = 'div', stagger = 0.1, delay = 0, className, children, ...rest }) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      variants={groupVariants(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({ as = 'div', className, children, ...rest }) {
  const Comp = m[as];
  return (
    <Comp className={className} variants={itemVariants} {...rest}>
      {children}
    </Comp>
  );
}

/** Image frame that fades and settles from a slight zoom. Frame keeps its own aspect ratio. */
export function ImageReveal({ className, children, delay = 0 }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

export { EASE };
