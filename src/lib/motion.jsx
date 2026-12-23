import { motion } from 'framer-motion';

/*
 * Shared Framer Motion presets. Everything animates transform + opacity only.
 * Reduced motion: App wraps the tree in <MotionConfig reducedMotion="user">,
 * which drops the y-movement and keeps a plain fade for those users.
 */

export const EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT = { once: true, amount: 0.15 };
export const STAGGER = 0.05; // 50ms

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export const group = (stagger = STAGGER, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** A single element that fades up once when 15% of it is in view. */
export function Reveal({ as = 'div', children, ...rest }) {
  const C = motion[as];
  return (
    <C variants={fadeUp} initial="hidden" whileInView="show" viewport={VIEWPORT} {...rest}>
      {children}
    </C>
  );
}

/** A container whose <RevealItem> children fade up in sequence (50ms apart). */
export function RevealGroup({ as = 'div', stagger = STAGGER, delay = 0, children, ...rest }) {
  const C = motion[as];
  return (
    <C variants={group(stagger, delay)} initial="hidden" whileInView="show" viewport={VIEWPORT} {...rest}>
      {children}
    </C>
  );
}

/** Child of <RevealGroup>; inherits its trigger. */
export function RevealItem({ as = 'div', children, ...rest }) {
  const C = motion[as];
  return (
    <C variants={fadeUp} {...rest}>
      {children}
    </C>
  );
}
