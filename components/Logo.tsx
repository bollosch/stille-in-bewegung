type LogoProps = {
  className?: string;
};

/*
  Platzhalter. Wird später durch das echte Logo ersetzt.
  Kreis mit angedeutetem Halbmond, davor ein Kolibri.
  Schnabel zeigt nach rechts oben. Farbe kommt über currentColor.
*/
export function Logo({ className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="36"
        cy="34"
        r="20"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M32 16.8a17.2 17.2 0 0 0 0 34.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M16 44c8-1.2 14.5-7 20-16.2 1.6-2.6 2.8-4.6 3.6-5.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M39.6 22c3.2-4.2 7.4-6.6 12.4-8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M34.5 29.5c6.2 1.6 10.2 6.2 12 11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M27 40.5c-4.6 2.6-7.4 6.4-7.2 10.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
