import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import Img from './Img.jsx';
import { BUSINESS, tel } from '../config.js';
import { EASE } from '../lib/motion.jsx';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#rebates', label: 'Rebates' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({ onQuote }) {
  const [open, setOpen] = useState(false);

  // Close on Escape, and when the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = (e) => e.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const quote = () => {
    setOpen(false);
    onQuote();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <nav className="container-site flex h-16 items-center justify-between gap-6" aria-label="Main">
        <a href="#top" className="-ml-1 shrink-0 p-1" aria-label={`${BUSINESS.name} — home`}>
          <Img name="logo-light" alt={BUSINESS.name} priority className="h-8 w-auto sm:h-9" />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-muted transition-colors duration-150 hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button type="button" onClick={quote} className="btn-primary hidden min-h-[40px] px-5 md:inline-flex">
            Get a Free Quote
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            // scrolls internally on short screens; never pushes the page sideways
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-line bg-paper md:hidden"
          >
            <ul className="container-site py-2">
              {LINKS.map((l) => (
                <li key={l.href} className="border-b border-line last:border-0">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[52px] items-center text-lg font-medium tracking-[-0.01em]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="container-site flex flex-col gap-3 pb-6">
              <button type="button" onClick={quote} className="btn-primary w-full">
                Get a Free Quote
              </button>
              <a href={tel(BUSINESS.phonePrimary)} className="btn-outline w-full">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.phonePrimary}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
