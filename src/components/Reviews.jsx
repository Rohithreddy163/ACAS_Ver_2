import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, MessageSquarePlus, Star, X } from 'lucide-react';
import Img from './Img.jsx';
import SectionHeader from './SectionHeader.jsx';
import SuccessCheck from './SuccessCheck.jsx';
import { submitToWeb3Forms } from '../lib/web3forms.js';
import { EASE, Reveal, RevealGroup, RevealItem } from '../lib/motion.jsx';

const TEAM = [
  {
    name: 'Rodney Marrow',
    role: 'Director',
    image: 'team-rodney',
    text: 'Leads ACAS with five decades of hands-on electrical experience and a commitment to doing every job properly.',
  },
  {
    name: 'Vijay Basava',
    role: 'Electrical & Renewable Engineer',
    image: 'team-vijay',
    text: 'Designs and delivers our solar, battery and heat pump systems, and guides customers through rebate eligibility.',
  },
];

// Verified 5-star reviews from ACAS's ServiceSeeking profile.
const REVIEWS = [
  {
    name: 'Robert',
    suburb: 'Bentleigh East',
    text: 'Very good. Rodney and Vijay were friendly, arrived promptly, installed my new light with no fuss and charged me a good rate.',
  },
  {
    name: 'Cameron',
    suburb: 'Hoppers Crossing',
    text: 'Very nice guys. Most professional job and done in such a timely manner! Amazing!',
  },
  {
    name: 'Xiaotian',
    suburb: 'Surrey Hills',
    text: 'Paul did the job professionally with elec certificate provided. Highly recommended!',
  },
];

const Stars = () => (
  <span className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
    ))}
  </span>
);

function ReviewModal({ onClose }) {
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const dialog = useRef(null);
  const firstField = useRef(null);

  // focus, scroll lock, Escape, focus trap; restore focus on close
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    firstField.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll('button, input, textarea, [href]');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [onClose]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('botcheck')) return;
    setStatus('sending');
    setError('');
    try {
      await submitToWeb3Forms({
        subject: `New website review (${rating}★) — ACAS Green Energy`,
        from_name: 'ACAS website — review form',
        'First name': fd.get('firstName'),
        'Last name': fd.get('lastName'),
        Rating: `${rating} / 5`,
        Review: fd.get('review'),
      });
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
      <motion.div
        className="absolute inset-0 bg-black/75"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-title"
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.24, ease: EASE }}
        className="relative max-h-[92dvh] w-full overflow-y-auto overflow-x-hidden overscroll-contain rounded-t-3xl border border-line bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:max-w-lg sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="review-title" className="text-xl font-semibold tracking-[-0.02em]">
            Leave a review
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 -mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-paper hover:text-ink"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === 'sent' ? (
          <div className="py-8 text-center" role="status">
            <SuccessCheck className="mx-auto h-14 w-14" />
            <p className="mt-4 text-lg font-semibold">Thank you for your feedback!</p>
            <p className="mt-1 text-sm text-muted">We really appreciate you taking the time.</p>
            <button type="button" onClick={onClose} className="btn-primary mt-6">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="rv-first" className="field-label">First name</label>
                <input ref={firstField} id="rv-first" name="firstName" required autoComplete="given-name" className="field" />
              </div>
              <div>
                <label htmlFor="rv-last" className="field-label">Last name</label>
                <input id="rv-last" name="lastName" autoComplete="family-name" className="field" />
              </div>
            </div>
            <fieldset>
              <legend className="field-label">Star rating</legend>
              <div className="flex gap-1" role="radiogroup">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n} star${n > 1 ? 's' : ''}`}
                    onClick={() => setRating(n)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-95"
                  >
                    <Star className={`h-7 w-7 ${n <= rating ? 'fill-amber-400 text-amber-400' : 'text-muted/40'}`} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="rv-text" className="field-label">Your review</label>
              <textarea id="rv-text" name="review" required rows={4} placeholder="How did we do?" className="field resize-y" />
            </div>
            {status === 'error' && (
              <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-3.5 py-2.5 text-sm text-red-300" role="alert">
                {error}
              </p>
            )}
            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full">
              {status === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                </>
              ) : (
                'Submit review'
              )}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

export default function Reviews() {
  const [open, setOpen] = useState(false);
  const close = useRef(() => setOpen(false)).current;

  return (
    <section id="team" className="section border-t border-line">
      <div className="container-site">
        <SectionHeader
          eyebrow="Team & reviews"
          title="The people behind the work."
          lead="Experienced leadership with a hands-on approach — and customers who keep writing about it."
        />

        <RevealGroup as="ul" className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-2">
          {TEAM.map((m) => (
            <RevealItem as="li" key={m.name} className="flex">
              <article className="card card-hover flex w-full items-center gap-5 p-5 sm:gap-7 sm:p-8">
                <Img
                  name={m.image}
                  alt={`${m.name}, ${m.role}`}
                  className="h-20 w-20 shrink-0 rounded-2xl border border-line bg-paper object-cover sm:h-28 sm:w-28"
                />
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{m.name}</h3>
                  <p className="mt-0.5 text-sm text-brand-500">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{m.text}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-20 flex flex-col gap-6 border-t border-line pt-12 sm:mt-24 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="h3">What our customers say</h3>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <Stars />
              <span>
                <strong className="font-semibold text-ink">5.0</strong> from 127 reviews on ServiceSeeking
              </span>
            </div>
          </div>
          {/* award badges are JPEGs on white, so each sits on a small light tile */}
          <div className="flex items-center gap-3">
            {[
              ['award-2016', 'ServiceSeeking Customer Excellence Award 2016'],
              ['award-2019', 'ServiceSeeking Top Business 2019'],
            ].map(([name, alt]) => (
              <span key={name} className="rounded-xl border border-line bg-white p-1.5">
                <Img name={name} alt={alt} className="h-14 w-auto" />
              </span>
            ))}
          </div>
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <RevealItem as="li" key={r.name} className="flex">
              <figure className="card card-hover flex w-full flex-col p-6 sm:p-7">
                <Stars />
                <blockquote className="mt-5 flex-1 leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4 text-sm">
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-muted"> · {r.suburb}</span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-10">
          <button type="button" onClick={() => setOpen(true)} className="btn-outline">
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            Leave a review
          </button>
        </Reveal>
      </div>

      <AnimatePresence>{open && <ReviewModal onClose={close} />}</AnimatePresence>
    </section>
  );
}
