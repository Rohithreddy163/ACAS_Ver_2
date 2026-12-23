import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Building2,
  CircleCheck,
  CircleHelp,
  CircleMinus,
  Droplets,
  Hammer,
  Home,
  House,
  KeyRound,
  RotateCcw,
  Snowflake,
  Sun,
  UserX,
} from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { EASE, Reveal } from '../lib/motion.jsx';

/*
 * Indicative eligibility only. Scheme rules, caps and income tests are set by
 * Solar Victoria, the Victorian Energy Upgrades (VEU) program and the Australian
 * Government and change often — review this table whenever they do.
 * status: 'likely' | 'check' | 'no'
 */
const UPGRADES = [
  { id: 'solar', label: 'Solar panels', icon: Sun, service: 'Solar & Battery' },
  { id: 'battery', label: 'Home battery', icon: BatteryCharging, service: 'Solar & Battery' },
  { id: 'hotwater', label: 'Heat pump hot water', icon: Droplets, service: 'Hot Water Heat Pumps' },
  { id: 'aircon', label: 'Reverse-cycle air con', icon: Snowflake, service: 'Air Conditioning' },
  { id: 'insulation', label: 'Insulation & sealing', icon: Home, service: 'Insulation' },
];

// Property type and ownership in one question (keeps the checker to 3 steps).
const PROPERTIES = [
  { id: 'own-home', label: 'My home — I own it', hint: 'House, townhouse or unit', icon: House, property: 'home', owner: 'yes' },
  { id: 'rent-home', label: 'My home — I rent it', hint: 'Needs owner consent', icon: UserX, property: 'home', owner: 'no' },
  { id: 'landlord', label: 'A rental I own', hint: 'I’m the landlord', icon: KeyRound, property: 'rental', owner: 'yes' },
  { id: 'business', label: 'Business premises', hint: 'Commercial or industrial', icon: Building2, property: 'business', owner: 'yes' },
  { id: 'newbuild', label: 'New build', hint: 'Under construction', icon: Hammer, property: 'newbuild', owner: 'yes' },
];

function assess(upgrade, property, owner) {
  const renter = owner === 'no';
  const consent = renter ? ' Needs the owner’s written consent.' : '';
  const s = [];

  switch (upgrade) {
    case 'solar':
      s.push({
        name: 'Solar Homes Program — solar PV rebate',
        by: 'Solar Victoria',
        status: property === 'home' && !renter ? 'likely' : property === 'rental' && !renter ? 'check' : 'no',
        note:
          property === 'home' && !renter
            ? 'For owner-occupiers of existing homes, subject to household income and property value tests.'
            : property === 'rental' && !renter
              ? 'A rental stream has been offered to landlords — availability changes, we’ll check current rounds.'
              : 'Generally limited to existing, owner-occupied homes (or landlords via the rental stream).',
      });
      s.push({
        name: 'Small-scale Technology Certificates (STCs)',
        by: 'Australian Government',
        status: renter ? 'check' : 'likely',
        note: 'Up-front discount on eligible systems, applied at point of sale by us.' + consent,
      });
      break;
    case 'battery':
      s.push({
        name: 'Cheaper Home Batteries Program',
        by: 'Australian Government',
        status: renter ? 'check' : 'likely',
        note: 'Discount on eligible batteries installed with new or existing solar, for homes and small businesses.' + consent,
      });
      break;
    case 'hotwater':
      s.push({
        name: 'Victorian Energy Upgrades (VEU) discount',
        by: 'Victorian Government',
        status: property === 'newbuild' ? 'no' : renter ? 'check' : 'likely',
        note:
          property === 'newbuild'
            ? 'VEU applies to replacing an existing system, not new builds.'
            : 'Discount when replacing an existing gas or electric water heater.' + consent,
      });
      s.push({
        name: 'Solar Homes — hot water rebate',
        by: 'Solar Victoria',
        status: property === 'home' && !renter ? 'check' : 'no',
        note:
          property === 'home' && !renter
            ? 'Available to eligible owner-occupiers when funding rounds are open — income tests apply.'
            : 'Aimed at owner-occupied existing homes.',
      });
      s.push({
        name: 'Small-scale Technology Certificates (STCs)',
        by: 'Australian Government',
        status: renter ? 'check' : 'likely',
        note: 'Most heat pump models attract STCs as an up-front discount.' + consent,
      });
      break;
    case 'aircon':
      s.push({
        name: 'Victorian Energy Upgrades (VEU) discount',
        by: 'Victorian Government',
        status: property === 'newbuild' ? 'no' : renter ? 'check' : 'likely',
        note:
          property === 'newbuild'
            ? 'VEU applies to upgrading existing heating/cooling, not new builds.'
            : 'Discount on high-efficiency reverse-cycle units replacing existing heating.' + consent,
      });
      break;
    case 'insulation':
      s.push({
        name: 'Victorian Energy Upgrades (VEU) — weather sealing',
        by: 'Victorian Government',
        status: property === 'newbuild' ? 'no' : 'check',
        note:
          property === 'newbuild'
            ? 'New builds must already meet energy-rating requirements.'
            : 'Selected draught-sealing and insulation activities can attract discounts — offers vary.' + consent,
      });
      break;
    default:
  }
  return s;
}

const STATUS = {
  likely: { label: 'Likely eligible', icon: CircleCheck, cls: 'border-brand-500/30 bg-brand-500/10 text-brand-500' },
  check: { label: 'May be eligible', icon: CircleHelp, cls: 'border-amber-400/30 bg-amber-400/10 text-amber-300' },
  no: { label: 'Unlikely', icon: CircleMinus, cls: 'border-line bg-card text-muted' },
};

const STEP_NAMES = ['Upgrade type', 'Property type', 'Result'];

// direction-aware slide: forward enters from the right, back from the left
const slide = {
  enter: (d) => ({ opacity: 0, x: d * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (d) => ({ opacity: 0, x: d * -24 }),
};

function Option({ selected, onClick, icon: Icon, label, hint }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex min-h-[56px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-[border-color,background-color,transform] duration-150 ease-out active:scale-[0.99] ${
        selected ? 'border-brand-500 bg-brand-500/10' : 'border-line bg-paper hover:-translate-y-0.5 hover:border-brand-500/60'
      }`}
    >
      <Icon className={`h-5 w-5 shrink-0 ${selected ? 'text-brand-500' : 'text-muted'}`} aria-hidden="true" />
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
    </button>
  );
}

export default function RebateChecker({ onQuote }) {
  const [[step, dir], setStep] = useState([0, 1]);
  const [answers, setAnswers] = useState({ upgrade: null, property: null });

  const choose = (key, value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setStep([step + 1, 1]);
  };
  const back = () => setStep([step - 1, -1]);
  const reset = () => {
    setAnswers({ upgrade: null, property: null });
    setStep([0, -1]);
  };

  const questions = [
    { key: 'upgrade', title: 'What would you like to upgrade?', options: UPGRADES },
    { key: 'property', title: 'Which best describes the property?', options: PROPERTIES },
  ];

  const done = step === 2;
  const upgrade = UPGRADES.find((u) => u.id === answers.upgrade);
  const property = PROPERTIES.find((p) => p.id === answers.property);
  const schemes = done ? assess(answers.upgrade, property.property, property.owner) : [];
  const best = schemes.some((s) => s.status === 'likely')
    ? 'likely'
    : schemes.some((s) => s.status === 'check')
      ? 'check'
      : 'no';
  const headline = {
    likely: 'Good news — you’re likely eligible for a subsidy.',
    check: 'You may be eligible — let us confirm the details.',
    no: 'Subsidies look unlikely — but we can still keep costs down.',
  }[best];

  const sendToQuote = () => {
    const found = schemes
      .filter((s) => s.status !== 'no')
      .map((s) => `${s.name} (${STATUS[s.status].label.toLowerCase()})`);
    const message = [
      'Rebate check results:',
      `• Upgrade: ${upgrade.label}`,
      `• Property: ${property.label}`,
      found.length ? `• Possible schemes: ${found.join('; ')}` : '• No obvious schemes found',
      '',
      'Please confirm my eligibility and send a quote.',
    ].join('\n');
    onQuote({ services: [upgrade.service], message });
  };

  return (
    <section id="rebates" className="section border-t border-line">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <SectionHeader
          eyebrow="Victorian rebates"
          title="See what you could save."
          lead="Victoria and the Australian Government subsidise solar, batteries, heat pumps and more. Two quick questions show which schemes may apply — no personal details needed."
        />

        <Reveal className="card relative self-start overflow-hidden">
          {/* animated emerald progress bar along the top edge (scaleX) */}
          <div className="absolute inset-x-0 top-0 h-0.5 bg-line" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-brand-500"
              initial={false}
              animate={{ scaleX: (step + 1) / 3 }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>

          <div className="p-5 pt-7 sm:p-8">
            <p className="meta tabular-nums" aria-live="polite">
              Step 0{step + 1} / 03 · {STEP_NAMES[step]}
            </p>

            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div
                key={step}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: EASE }}
                className="mt-3"
              >
                {!done ? (
                  <fieldset>
                    <legend className="text-lg font-semibold tracking-[-0.015em]">{questions[step].title}</legend>
                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {questions[step].options.map((o) => (
                        <Option
                          key={o.id}
                          {...o}
                          selected={answers[questions[step].key] === o.id}
                          onClick={() => choose(questions[step].key, o.id)}
                        />
                      ))}
                    </div>
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={back}
                        className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
                      </button>
                    )}
                  </fieldset>
                ) : (
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em]">{headline}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {upgrade.label} · {property.label}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {schemes.map((s, i) => {
                        const st = STATUS[s.status];
                        const Icon = st.icon;
                        return (
                          <motion.li
                            key={s.name}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, ease: EASE, delay: 0.1 + i * 0.05 }}
                            className="rounded-xl border border-line bg-paper p-4"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-sm font-semibold">{s.name}</p>
                                <p className="text-xs text-muted">{s.by}</p>
                              </div>
                              <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${st.cls}`}>
                                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                {st.label}
                              </span>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-muted">{s.note}</p>
                          </motion.li>
                        );
                      })}
                    </ul>
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <button type="button" onClick={sendToQuote} className="btn-primary flex-1">
                        Get my free quote
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button type="button" onClick={reset} className="btn-outline">
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        Start again
                      </button>
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-muted">
                      Indicative only. Rebate rules, caps and income tests change regularly — we confirm your exact
                      eligibility when we quote.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
