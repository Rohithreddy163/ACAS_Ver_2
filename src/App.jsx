import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Values from './components/Values.jsx';
import Process from './components/Process.jsx';
import Services from './components/Services.jsx';
import RebateChecker from './components/RebateChecker.jsx';
import Reviews from './components/Reviews.jsx';
import Inquiry from './components/Inquiry.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [prefill, setPrefill] = useState(null);

  // Every quote entry point funnels through here: optionally pre-select
  // service chips / a message, then scroll to the inquiry form and focus it.
  const requestQuote = useCallback((values = {}) => {
    if (values.services?.length || values.message !== undefined) {
      setPrefill({ ...values, nonce: Date.now() });
    }
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('q-name')?.focus({ preventScroll: true });
  }, []);

  return (
    // reducedMotion="user": respects prefers-reduced-motion (no movement, fades only)
    <MotionConfig reducedMotion="user">
      <a
        href="#quote"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to inquiry form
      </a>
      <ScrollProgress />
      <Navbar onQuote={requestQuote} />
      <main>
        <Hero onQuote={requestQuote} />
        <Values />
        <Process />
        <Services onQuote={requestQuote} />
        <RebateChecker onQuote={requestQuote} />
        <Reviews />
        <Inquiry prefill={prefill} />
        <FAQ />
      </main>
      <Footer />
    </MotionConfig>
  );
}
