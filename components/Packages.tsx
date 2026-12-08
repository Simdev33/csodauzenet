"use client";

import { IconCheck } from "./Icons";
import { useOrder } from "./OrderContext";
import Reveal, { SectionHead } from "./Reveal";
import { EXPRESS_PRICE, formatHuf, PACKAGES } from "@/lib/site";

export default function Packages() {
  const { pkg, goToOrder } = useOrder();

  return (
    <section id="csomagok" className="paper relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Csomagok"
          title={
            <>
              Válaszd ki, <em className="text-wine">mekkora csoda</em> legyen
            </>
          }
          text="Minden csomagban egyedi, a gyermekedről szóló videó van. A különbség a hosszban és a részletekben rejlik."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {PACKAGES.map((p, i) => {
            const dark = !!p.popular;
            return (
              <Reveal key={p.id} delay={i * 0.1}>
                <div
                  className={`relative flex h-full flex-col rounded-[1.75rem] p-8 ${
                    dark
                      ? "bg-[linear-gradient(170deg,#5a1220,#2c0910)] text-white shadow-[0_40px_80px_-35px_rgb(90_18_32/0.9)] ring-1 ring-gold/40 lg:-my-4 lg:py-12"
                      : "card"
                  }`}
                >
                  {dark && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-b from-gold-light to-gold px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-night">
                      A legkedveltebb
                    </span>
                  )}
                  <h3 className={`heading text-3xl ${dark ? "text-gold-light" : "text-ink"}`}>{p.name}</h3>
                  <p className={`mt-1 font-semibold ${dark ? "text-white/70" : "text-ink-soft"}`}>{p.tagline}</p>
                  <p className="mt-7 font-serif text-5xl font-semibold tracking-tight">{formatHuf(p.price)}</p>
                  <p className={`mt-2 text-sm font-semibold ${dark ? "text-white/60" : "text-ink-soft"}`}>
                    {p.length} · {p.maxChildren > 1 ? `max. ${p.maxChildren} gyermek` : "1 gyermek"}
                  </p>
                  <div className={`my-7 h-px ${dark ? "bg-white/15" : "bg-ink/10"}`} />
                  <ul className="flex-1 space-y-3.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 font-medium">
                        <IconCheck className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-gold" : "text-gold-deep"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => goToOrder({ pkg: p.id })}
                    className={`btn mt-9 w-full ${dark ? "btn-primary" : "btn-outline"}`}
                  >
                    {pkg === p.id ? "Kiválasztva ✓" : `${p.name} csomagot kérem`}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center text-ink-soft">
          <p>
            <b className="text-ink">Sietős?</b> Expressz kiegészítővel (+{formatHuf(EXPRESS_PRICE)}) 6 órán belül megérkezik. Pontos
            napot is kérhetsz, például szenteste reggelét.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
