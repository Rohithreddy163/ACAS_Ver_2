import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Img from './Img.jsx';
import { EASE } from '../lib/motion.jsx';

// Entrance: 5 items × 50ms stagger + 250ms fade ≈ 450ms total.
const container = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } };
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

export default function Hero({ onQuote }) {
  return (
    <section id="top" className="relative isolate flex min-h-[min(calc(100svh-4rem),52rem)] items-end overflow-hidden border-b border-line">
      {/* background visual — not animated (it's the LCP element) */}
      <Img
        name="hero-home"
        alt=""
        priority
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      {/* flat matte tint + bottom fade into the page; no blur */}
      <div className="absolute inset-0 -z-10 bg-paper/70" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-paper via-paper/40 to-transparent" aria-hidden="true" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-site pb-16 pt-32 sm:pb-24 sm:pt-40"
      >
        <motion.p variants={item} className="eyebrow">
          Hallam · Victoria-wide · REC: 15747
        </motion.p>
        <motion.h1 variants={item} className="display mt-6 max-w-5xl">
          Power Victoria cleanly.
        </motion.h1>
        <motion.p variants={item} className="lead mt-6 max-w-2xl text-ink/80">
          Over 50 years of licensed electrical work, now delivering government-subsidised solar,
          batteries and heat pumps across Victoria.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" onClick={() => onQuote()} className="btn-primary">
            Get a Free Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a href="#rebates" className="link-arrow">
            Check rebate eligibility
          </a>
        </motion.div>
        <motion.ul
          variants={item}
          className="meta mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 sm:mt-24"
        >
          <li>Electrical since 1971</li>
          <li>Renewables since 2018</li>
          <li>Residential & commercial</li>
        </motion.ul>
      </motion.div>
    </section>
  );
}
