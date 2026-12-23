import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { EASE, RevealGroup, RevealItem } from '../lib/motion.jsx';

// General guidance only — scheme details change; keep in step with RebateChecker.
const FAQS = [
  {
    q: 'Am I eligible for a solar rebate in Victoria?',
    a: 'Solar Victoria’s Solar Homes Program offers rebates to eligible owner-occupiers of existing homes, subject to household income and property value caps. Separately, federal Small-scale Technology Certificates (STCs) reduce the up-front cost of most systems. We check what applies to you and include it in your quote.',
  },
  {
    q: 'Is there a discount for replacing my hot water system with a heat pump?',
    a: 'Usually, yes. Replacing an existing gas or electric storage system with an efficient heat pump can attract a Victorian Energy Upgrades (VEU) discount, and most models also earn STCs. We apply both directly to the price.',
  },
  {
    q: 'Can I get a rebate on a home battery?',
    a: 'The Australian Government’s Cheaper Home Batteries Program provides an up-front discount on eligible batteries installed with new or existing solar, for homes and small businesses. We’ll confirm the current discount for the battery size you choose.',
  },
  {
    q: 'Do I need a switchboard upgrade before installing solar or a battery?',
    a: 'Not always. Older boards with ceramic fuses, no safety switches or no spare space often do need upgrading first. We inspect your switchboard during the assessment and only recommend an upgrade if it’s needed for safety or compliance.',
  },
  {
    q: 'Will I receive a compliance certificate?',
    a: 'Yes. In Victoria, licensed electricians must issue a Certificate of Electrical Safety for prescribed electrical work. As a registered electrical contractor (REC: 15747), we provide yours when the job is complete.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section border-t border-line">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <SectionHeader
          eyebrow="FAQ"
          title="Questions, answered."
          lead="Quick answers on Victorian rebates, solar and electrical work. Anything else — just ask."
        />

        <RevealGroup as="ul" className="border-t border-line">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <RevealItem as="li" key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left text-base font-semibold tracking-[-0.01em] transition-colors duration-150 hover:text-brand-500 sm:text-lg"
                  >
                    {f.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className={`mt-0.5 shrink-0 ${isOpen ? 'text-brand-500' : 'text-muted'}`}
                      aria-hidden="true"
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
