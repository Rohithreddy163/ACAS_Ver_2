import { RevealGroup, RevealItem } from '../lib/motion.jsx';

/** Eyebrow → display title → lead, fading up 50ms apart. */
export default function SectionHeader({ eyebrow, title, lead, className = '' }) {
  return (
    <RevealGroup className={className}>
      <RevealItem as="p" className="eyebrow">
        {eyebrow}
      </RevealItem>
      <RevealItem as="h2" className="h2 mt-4 max-w-3xl">
        {title}
      </RevealItem>
      {lead && (
        <RevealItem as="p" className="lead mt-5">
          {lead}
        </RevealItem>
      )}
    </RevealGroup>
  );
}
