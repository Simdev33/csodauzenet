"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { IconSparkle } from "./Icons";
import Logo from "./Logo";
import { useOrder } from "./OrderContext";
import { SITE } from "@/lib/site";

const NAV_LEFT = [
  { href: "#minta", label: "Minta" },
  { href: "#igy-mukodik", label: "Így működik" },
  { href: "#szereplok", label: "Szereplők" },
];
const NAV_RIGHT = [
  { href: "#csomagok", label: "Árak" },
  { href: "#kerdesek", label: "GYIK" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group relative py-2 text-[0.74rem] font-bold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-gold-light"
    >
      {label}
      <span className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
    </a>
  );
}

function daysToChristmas() {
  const now = new Date();
  const xmas = new Date(now.getFullYear(), 11, 24);
  return Math.ceil((xmas.getTime() - now.getTime()) / 86_400_000);
}

export default function Header() {
  const { goToOrder } = useOrder();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- csak kliensen számolható, hidratálási eltérés nélkül
    setDays(daysToChristmas());
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const xmas = days !== null && days > 0 && days < 40;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* hírsáv */}
      <div
        className={`overflow-hidden bg-[linear-gradient(90deg,#3d0b16,#6b1526_50%,#3d0b16)] text-center transition-[height] duration-300 ${
          scrolled ? "h-0" : "h-9"
        }`}
      >
        <p className="flex h-9 items-center justify-center gap-2.5 px-4 text-[0.78rem] font-semibold text-gold-light sm:text-[0.82rem]">
          <IconSparkle className="h-3 w-3 shrink-0 text-gold" />
          <span className="truncate">
            {xmas ? (
              <>
                Karácsonyig még <b className="text-white">{days} nap</b>
                <span className="sm:hidden"> · rendelj dec. 22-ig</span>
                <span className="hidden sm:inline">
                  {" "}
                  · karácsonyi rendelés {SITE.christmasDeadlineIg} · minden videó 24 órán belül kész
                </span>
              </>
            ) : (
              <>Minden videó 24 órán belül kész</>
            )}
          </span>
          <IconSparkle className="h-3 w-3 shrink-0 text-gold" />
        </p>
      </div>

      {/* főmenü */}
      <div
        className={`relative transition-colors duration-300 ${
          scrolled || open ? "bg-night/92 shadow-[0_14px_30px_-18px_rgb(0_0_0/0.8)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto grid h-[76px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5">
          <div className="flex items-center">
            <button
              type="button"
              className="flex items-center gap-2 text-[0.74rem] font-bold uppercase tracking-[0.18em] text-white/85 lg:hidden"
              aria-label="Menü"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h11" />}
              </svg>
              <span className="hidden sm:inline">Menü</span>
            </button>
            <nav className="hidden items-center gap-8 lg:flex">
              {NAV_LEFT.map((n) => (
                <NavLink key={n.href} {...n} />
              ))}
            </nav>
          </div>

          <a href="#" aria-label="Csodaüzenetek – kezdőlap" className="justify-self-center">
            <Logo tagline />
          </a>

          <div className="flex items-center justify-end gap-8">
            <nav className="hidden items-center gap-8 lg:flex">
              {NAV_RIGHT.map((n) => (
                <NavLink key={n.href} {...n} />
              ))}
            </nav>
            <button type="button" onClick={() => goToOrder()} className="btn btn-primary hidden px-5 py-3 text-[0.78rem] sm:inline-flex">
              Videót kérek
            </button>
            <button
              type="button"
              onClick={() => goToOrder()}
              className="text-[0.74rem] font-bold uppercase tracking-[0.18em] text-gold-light sm:hidden"
            >
              Rendelés
            </button>
          </div>
        </div>
        {/* arany díszvonal */}
        <div className="h-px bg-[linear-gradient(90deg,transparent,rgb(214_174_98/0.55)_30%,rgb(214_174_98/0.55)_70%,transparent)]" />

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="flex flex-col items-center gap-1 px-5 pb-7 pt-3">
                {[...NAV_LEFT, ...NAV_RIGHT].map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="w-full py-3 text-center font-serif text-2xl text-white/90 hover:text-gold-light"
                  >
                    {n.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    goToOrder();
                  }}
                  className="btn btn-primary mt-4"
                >
                  Videót kérek
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
