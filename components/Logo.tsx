function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5dea4" />
          <stop offset="1" stopColor="#c39745" />
        </linearGradient>
      </defs>
      <path
        d="M16 1.5c.9 7.4 4.2 10.6 11.5 11.5-7.3.9-10.6 4.2-11.5 11.5-.9-7.3-4.2-10.6-11.5-11.5C11.8 12.1 15.1 8.9 16 1.5Z"
        fill="url(#logo-gold)"
      />
    </svg>
  );
}

export default function Logo({ dark = false, tagline = false }: { dark?: boolean; tagline?: boolean }) {
  const name = (
    <span
      className={`font-serif text-[1.35rem] font-semibold italic leading-none tracking-tight sm:text-[1.6rem] ${
        dark ? "text-ink" : "text-white"
      }`}
    >
      Csodaüzenetek
    </span>
  );

  if (tagline) {
    return (
      <span className="flex flex-col items-center">
        <span className="flex items-center gap-2">
          <Star className="h-3.5 w-3.5" />
          {name}
          <Star className="h-3.5 w-3.5" />
        </span>
        <span className="mt-1 hidden text-[0.6rem] font-bold uppercase tracking-[0.34em] text-gold/85 sm:block">
          személyre szóló videóüzenetek
        </span>
      </span>
    );
  }

  return (
    <span className="flex items-center gap-2.5">
      <Star className="h-7 w-7 shrink-0" />
      <span className="flex items-baseline">
        {name}
        <span className="font-serif text-lg italic text-gold">.hu</span>
      </span>
    </span>
  );
}
