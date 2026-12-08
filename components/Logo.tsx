export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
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
        <circle cx="26" cy="25" r="2.2" fill="url(#logo-gold)" />
        <circle cx="7" cy="27" r="1.4" fill="url(#logo-gold)" />
      </svg>
      <span className={`font-serif text-[1.45rem] font-semibold leading-none tracking-tight ${dark ? "text-ink" : "text-white"}`}>
        Csodaüzenetek<span className="text-gold">.hu</span>
      </span>
    </span>
  );
}
