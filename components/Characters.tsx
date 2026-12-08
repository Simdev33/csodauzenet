"use client";

import { useOrder } from "./OrderContext";
import Photo from "./Photo";
import Reveal, { SectionHead } from "./Reveal";
import { CHARACTERS } from "@/lib/site";

export default function Characters() {
  const { goToOrder } = useOrder();

  return (
    <section id="szereplok" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          eyebrow="Kitől kérheted"
          title={
            <>
              Nem csak a Mikulás. <em className="text-wine">Bármilyen alkalomra.</em>
            </>
          }
          text="Karácsonyra a Mikulás, a Jézuska vagy az Angyalka, születésnapra köszöntő, húsvétra a Nyuszi — vagy bárki, akit a gyermeked szeret. Te döntöd el."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHARACTERS.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 0.1}>
              <button
                type="button"
                onClick={() => goToOrder({ character: c.id })}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[1.6rem] text-left shadow-[0_30px_60px_-35px_rgb(40_10_10/0.8)] sm:aspect-[5/6]"
              >
                <Photo
                  id={c.photo}
                  alt={c.name}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold">{c.occasion}</p>
                  <h3 className="heading mt-2 text-3xl">{c.name}</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-white/75">{c.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-gold-light transition-all group-hover:gap-3">
                    Ezt kérem <span aria-hidden>→</span>
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
