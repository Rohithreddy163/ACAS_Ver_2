import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import SuccessCheck from './SuccessCheck.jsx';
import { BUSINESS, SERVICE_IDS, tel } from '../config.js';
import { submitToWeb3Forms } from '../lib/web3forms.js';
import { EASE, Reveal, RevealGroup, RevealItem } from '../lib/motion.jsx';

const ASSURANCES = [
  'Free, no-obligation quote',
  'Rebate eligibility checked and applied for you',
  'Licensed electricians — REC: 15747',
  'Certificate of Electrical Safety where required',
];

export default function Inquiry({ prefill }) {
  const [services, setServices] = useState([]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const formRef = useRef(null);

  // Pre-select chips / message from the service showcase and the rebate checker.
  useEffect(() => {
    if (!prefill) return;
    if (prefill.services?.length) setServices((cur) => [...new Set([...cur, ...prefill.services])]);
    if (prefill.message !== undefined) setMessage(prefill.message);
    setStatus((s) => (s === 'sent' ? 'idle' : s));
  }, [prefill]);

  const toggle = (id) => setServices((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('botcheck')) return;
    setStatus('sending');
    setError('');
    try {
      await submitToWeb3Forms({
        subject: `New project inquiry — ${services.join(', ') || 'General'} — ${fd.get('suburb')}`,
        from_name: 'ACAS website — project inquiry',
        Name: fd.get('name'),
        Phone: fd.get('phone'),
        email: fd.get('email'),
        Suburb: fd.get('suburb'),
        Services: services.join(', ') || 'Not specified',
        Message: message,
      });
      setStatus('sent');
      formRef.current?.reset();
      setServices([]);
      setMessage('');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <section id="quote" className="section border-t border-line">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <SectionHeader
            eyebrow="Project inquiry"
            title="Let’s talk about your project."
            lead="Tell us what you need and we’ll come back with advice, rebate eligibility and a free quote."
          />

          <RevealGroup as="ul" className="mt-10 space-y-3">
            {ASSURANCES.map((a) => (
              <RevealItem as="li" key={a} className="flex items-center gap-3 text-sm">
                <Check className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                {a}
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal as="address" className="mt-10 space-y-4 border-t border-line pt-8 text-sm not-italic">
            <p className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
              <span className="flex flex-col tabular-nums">
                <a href={tel(BUSINESS.phonePrimary)} className="font-semibold transition-colors duration-150 hover:text-brand-500">
                  {BUSINESS.phonePrimary}
                </a>
                <a href={tel(BUSINESS.phoneSecondary)} className="text-muted transition-colors duration-150 hover:text-ink">
                  {BUSINESS.phoneSecondary}
                </a>
              </span>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
              <a href={`mailto:${BUSINESS.email}`} className="break-all transition-colors duration-150 hover:text-brand-500">
                {BUSINESS.email}
              </a>
            </p>
            <p className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors duration-150 hover:text-ink">
                {BUSINESS.street}, {BUSINESS.suburb}
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal className="card self-start p-5 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {status === 'sent' ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="py-12 text-center"
                role="status"
              >
                <SuccessCheck className="mx-auto h-16 w-16" />
                <p className="mt-5 text-xl font-semibold">Thanks — inquiry received.</p>
                <p className="mt-1.5 text-sm text-muted">We’ll be in touch shortly to talk through your project.</p>
                <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-7">
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
                <div>
                  <label htmlFor="q-name" className="field-label">Name</label>
                  <input id="q-name" name="name" required autoComplete="name" className="field" />
                </div>
                <div>
                  <label htmlFor="q-phone" className="field-label">Phone</label>
                  <input id="q-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" className="field" />
                </div>
                <div>
                  <label htmlFor="q-email" className="field-label">Email</label>
                  <input id="q-email" name="email" type="email" required autoComplete="email" className="field" />
                </div>
                <div>
                  <label htmlFor="q-suburb" className="field-label">Suburb</label>
                  <input id="q-suburb" name="suburb" required autoComplete="address-level2" className="field" />
                </div>

                <fieldset className="sm:col-span-2">
                  <legend className="field-label">What do you need?</legend>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {SERVICE_IDS.map((id) => {
                      const on = services.includes(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(id)}
                          className={`chip ${on ? 'chip-on' : 'chip-off'}`}
                        >
                          {on && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          {id}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="sm:col-span-2">
                  <label htmlFor="q-message" className="field-label">Message</label>
                  <textarea
                    id="q-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the property and what you’d like done."
                    className="field resize-y"
                  />
                </div>

                {status === 'error' && (
                  <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-3.5 py-2.5 text-sm text-red-300 sm:col-span-2" role="alert">
                    {error}
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Send inquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
