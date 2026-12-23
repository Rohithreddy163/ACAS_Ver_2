/** Animated success tick (circle draws, then the check). */
export default function SuccessCheck({ className = 'h-14 w-14' }) {
  return (
    <svg viewBox="0 0 52 52" className={`text-brand-500 ${className}`} aria-hidden="true">
      <circle
        className="check-circle"
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        className="check-tick"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 27l7 7 15-15"
      />
    </svg>
  );
}
