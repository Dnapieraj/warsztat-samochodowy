export function WrenchMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
      <circle cx="20" cy="20" r="19" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
      <path
        d="M26.5 10.5a5 5 0 0 0-6.8 6.8l-9.2 9.2a2 2 0 0 0 2.8 2.8l9.2-9.2a5 5 0 0 0 6.8-6.8l-3.3 3.3-2.5-2.5 3-3Z"
        fill="currentColor"
      />
    </svg>
  );
}
