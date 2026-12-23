import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Img from './Img.jsx';
import SectionHeader from './SectionHeader.jsx';
import { SERVICES } from '../config.js';
import { EASE, Reveal } from '../lib/motion.jsx';

export default function Services({ onQuote }) {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];

  return (
    <section id="services" className="section border-t border-line">
      <div className="container-site">
        <SectionHeader
          eyebrow="Services"
          title="8 Services. One Team."
          lead="Green energy upgrades and complete electrical work, delivered by the same licensed team from quote to certificate."
        />

        <Reveal className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-[20rem_1fr] lg:gap-10">
          {/* selector: horizontal scroller on mobile, vertical list on desktop */}
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0">
            <ul className="flex w-max gap-1 lg:w-auto lg:flex-col" aria-label="Choose a service">
              {SERVICES.map((svc, i) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className={`relative flex min-h-[44px] w-full items-center gap-4 whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors duration-150 lg:text-base ${
                      active === i ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {active === i && (
                      <motion.span
                        layoutId="service-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                        className="absolute inset-0 -z-0 rounded-xl border border-line bg-card"
                        aria-hidden="true"
                      />
                    )}
                    <span className="meta relative tabular-nums">0{i + 1}</span>
                    <span className="relative">{svc.id}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="card overflow-hidden" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="grid md:grid-cols-2"
              >
                <div className="overflow-hidden border-b border-line bg-paper md:border-b-0 md:border-r">
                  <Img
                    name={s.image}
                    alt={`${s.id} by ACAS Green Energy Technology`}
                    className="aspect-[4/3] h-full w-full object-cover md:aspect-auto md:min-h-[26rem]"
                  />
                </div>
                <div className="flex flex-col p-6 sm:p-10">
                  <p className="eyebrow">{s.label}</p>
                  <h3 className="h3 mt-3">{s.id}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.blurb}</p>
                  <p className="meta mt-6">{s.specs.join(' · ')}</p>
                  <div className="mt-auto pt-10">
                    <button
                      type="button"
                      onClick={() => onQuote({ services: [s.id] })}
                      className="btn-primary"
                    >
                      Get a quote for {s.id}
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
