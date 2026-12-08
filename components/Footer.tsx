"use client";

import { IconGift } from "./Icons";
import Logo from "./Logo";
import { useOrder } from "./OrderContext";
import Photo from "./Photo";
import Snow from "./Snow";
import { PHOTOS, SITE } from "@/lib/site";

export function FinalCta() {
  const { goToOrder } = useOrder();
  return (
    <section className="relative isolate overflow-hidden py-28 text-center text-white sm:py-36">
      <div className="absolute inset-0 -z-20">
        <Photo id={PHOTOS.kidsFireplace} alt="" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(44_9_16/0.72),rgb(20_6_10/0.94))]" />
      <Snow count={50} className="-z-10" />
      <div className="mx-auto max-w-3xl px-5">
        <p className="eyebrow eyebrow-light">Idén karácsonykor</p>
        <h2 className="heading mt-6 text-4xl sm:text-6xl">
          Adj neki egy pillanatot, <em className="text-gold-light">amire évek múlva is emlékezni fog</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
          Pár perc tőled, egy életre szóló emlék neki. Karácsonyra {SITE.christmasDeadline} éjfélig rendelj!
        </p>
        <button type="button" onClick={() => goToOrder()} className="btn btn-gold mt-10 px-9 py-4 text-lg">
          <IconGift className="h-5 w-5" />
          Meglepem a gyermekem
        </button>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm leading-relaxed text-white/60">
            Személyre szóló videóüzenetek gyerekeknek — a Mikulástól, a Jézuskától, az Angyalkától, és mindenkitől, akit
            szeretnek. Minden videót kézzel átnézünk, mielőtt elküldjük.
          </p>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Oldal</p>
          <ul className="mt-4 space-y-2.5 font-medium text-white/70">
            {[
              ["#minta", "Minta"],
              ["#szereplok", "Kitől kérheted"],
              ["#csomagok", "Csomagok"],
              ["#rendeles", "Rendelés"],
              ["#kerdesek", "Gyakori kérdések"],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="hover:text-gold-light">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Kapcsolat</p>
          <ul className="mt-4 space-y-2.5 font-medium text-white/70">
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-gold-light">
                {SITE.email}
              </a>
            </li>
            {/* TODO: ÁSZF, adatkezelési tájékoztató és impresszum oldalak */}
            <li id="aszf">
              <a href="#aszf" className="hover:text-gold-light">
                ÁSZF
              </a>
            </li>
            <li id="adatkezeles">
              <a href="#adatkezeles" className="hover:text-gold-light">
                Adatkezelési tájékoztató
              </a>
            </li>
            <li>
              <a href="#impresszum" className="hover:text-gold-light">
                Impresszum
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-white/40">
          © {SITE.domain} · A videók mesterséges intelligencia segítségével, emberi ellenőrzéssel készülnek.
        </p>
      </div>
    </footer>
  );
}
