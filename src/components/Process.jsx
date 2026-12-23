import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { EASE, Reveal } from '../lib/motion.jsx';

const STEPS = [
  {
    id: 'assess',
    label: 'Assess',
    title: 'We look before we quote.',
    text: 'A licensed electrician reviews your switchboard, roof, energy use and existing systems, then talks you through the options that make sense.',
    points: ['Switchboard & wiring check', 'Energy-use review', 'Honest recommendations'],
  },
  {
    id: 'rebates',
    label: 'Rebate Check',
    title: 'Every discount, on paper.',
    text: 'We confirm which Solar Victoria, VEU and federal schemes apply to you and build them into a clear, itemised quote.',
    points: ['Solar Victoria', 'Victorian Energy Upgrades', 'STCs & battery discounts'],
  },
  {
    id: 'install',
    label: 'Install',
    title: 'Installed, tested, certified.',
    text: 'Our licensed team installs to Australian Standards, tests the full system and issues your Certificate of Electrical Safety.',
    points: ['Licensed installers', 'Full testing', 'Certificate of Electrical Safety'],
  },
  {
    id: 'support',
    label: 'Support',
    title: 'Still a local call away.',
    text: 'We handle grid-connection paperwork, set up monitoring and stay on hand for servicing and future upgrades.',
    points: ['Grid connection paperwork', 'Monitoring setup', 'Local service from Hallam'],
  },
];

export default function Process() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const step = STEPS[active];

  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const next = (active + d + STEPS.length) % STEPS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="process" className="section border-t border-line">
      <div className="container-site">
        <SectionHeader
          eyebrow="How we work"
          title="Four steps. No surprises."
          lead="From the first visit to after-sales support, you deal with one licensed team."
        />

        <Reveal className="mt-14 sm:mt-16">
          {/* contained horizontal scroll on very small screens; no page overflow */}
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
            <div role="tablist" aria-label="Our process" onKeyDown={onKey} className="grid min-w-[30rem] grid-cols-4 border-b border-line">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  ref={(el) => (tabs.current[i] = el)}
                  id={`step-tab-${s.id}`}
                  role="tab"
                  type="button"
                  aria-selected={active === i}
                  aria-controls="step-panel"
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative pb-4 pt-2 text-left transition-colors duration-150 ${
                    active === i ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span className="meta block tabular-nums">0{i + 1}</span>
                  <span className="mt-1 block text-sm font-semibold sm:text-base">{s.label}</span>
                  {active === i && (
                    <motion.span
                      layoutId="process-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-brand-500"
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${step.id}`} className="card mt-8 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[auto_1fr_1fr] lg:items-start lg:gap-16"
              >
                <span className="text-[4.5rem] font-semibold leading-none tracking-[-0.05em] text-brand-500 tabular-nums sm:text-[6rem]">
                  0{active + 1}
                </span>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
                </div>
                <ul className="space-y-3 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  {step.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
