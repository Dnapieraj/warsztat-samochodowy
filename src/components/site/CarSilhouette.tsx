/** Decorative blueprint-style car outline, hand-drawn as a simple SVG path — no stock art, no AI image. */
export function CarSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 620 240"
      className={className}
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M40 168c-14 0-24-10-24-23 0-9 5-16 13-20l24-11 34-52c8-12 21-19 35-19h176c15 0 29 8 37 21l32 51 46 8c16 3 27 17 27 33v11c0 8-7 15-15 15h-18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M138 168H70M410 168H198"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M128 91h206M158 91l14-38h130l30 38"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="163" cy="171" r="30" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="163" cy="171" r="10" stroke="currentColor" strokeWidth="2" />
      <circle cx="416" cy="171" r="30" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="416" cy="171" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="M462 130h30M472 118v24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
