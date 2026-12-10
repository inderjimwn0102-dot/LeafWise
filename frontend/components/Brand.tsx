/**
 * Shared Leafwise logo — the rounded-square leaf mark plus wordmark.
 * The mark artwork is identical to `app/icon.svg` (the favicon), so the
 * logo is the same everywhere: nav, footer, auth pages and the app shell
 * all render this component. The wordmark inherits text colour; the badge
 * always carries the forest/green brand colours.
 */
export default function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.28em] ${className}`}>
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="h-[1.12em] w-[1.12em] shrink-0"
      >
        <rect width="64" height="64" rx="15" fill="#10343b" />
        <path d="M32 52c0-15-7-26-21-32 .5 15 8 27 21 32Z" fill="#ffffff" />
        <path d="M32 52c0-17 8-29 22-35 .8 17-8 30-22 35Z" fill="#25c65a" />
        <path
          d="M32 54V27"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <span>leafwise</span>
    </span>
  );
}
