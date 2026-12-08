"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { useOrder } from "./OrderContext";

const NAV = [
  { href: "#minta", label: "Minta" },
  { href: "#igy-mukodik", label: "Így működik" },
  { href: "#szereplok", label: "Kitől kérheted" },
  { href: "#csomagok", label: "Csomagok" },
  { href: "#kerdesek", label: "Kérdések" },
];

export default function Header() {
  const { goToOrder } = useOrder();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-gold/15 bg-night/85 shadow-[0_10px_30px_-15px_rgb(0_0_0/0.6)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5">
        <a href="#" aria-label="Csodaüzenetek – kezdőlap">
          <Logo />
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-[0.95rem] font-semibold text-white/80 transition-colors hover:text-gold-light">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => goToOrder()} className="btn btn-gold hidden px-6 py-3 text-[0.95rem] sm:inline-flex">
            Meglepem a gyermekem
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white lg:hidden"
            aria-label="Menü"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-5">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 font-serif text-xl text-white/90 hover:bg-white/5"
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
                className="btn btn-gold mt-3"
              >
                Meglepem a gyermekem
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
