"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { IconCard, IconClock, IconEye, IconGift, IconPlay, IconStar, IconTree } from "./Icons";
import { displayName, useOrder } from "./OrderContext";
import Photo from "./Photo";
import Snow from "./Snow";
import { PACKAGES, PHOTOS, SITE, formatHuf } from "@/lib/site";

function daysToChristmas() {
  const now = new Date();
  const xmas = new Date(now.getFullYear(), 11, 24);
  return Math.ceil((xmas.getTime() - now.getTime()) / 86_400_000);
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const { childName, setChildName, goToOrder } = useOrder();
  const [days, setDays] = useState<number | null>(null);
  const nev = displayName(childName);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- csak kliensen számolható, hidratálási eltérés nélkül
    setDays(daysToChristmas());
  }, []);

  return (
    <section id="top" className="relative isolate overflow-hidden bg-night text-white">
      {/* háttérfotó + sötétítés */}
      <div className="absolute inset-0 -z-20">
        <Photo id={PHOTOS.heroBg} alt="" priority className="object-cover object-center opacity-70" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(20_6_10/0.96)_0%,rgb(44_9_16/0.88)_40%,rgb(44_9_16/0.55)_70%,rgb(20_6_10/0.7)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-night to-transparent" />
      <Snow count={80} className="-z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:pb-32 lg:pt-40">
        <div>
          <motion.div {...fade(0.05)} className="flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/25 px-4 py-2 text-sm font-semibold text-gold-light backdrop-blur">
              <IconTree className="h-4 w-4" />
              {days !== null && days > 0 && days < 40 ? (
                <>
                  Még {days} nap karácsonyig · rendelj {SITE.christmasDeadlineIg}
                </>
              ) : (
                <>Karácsonyra {SITE.christmasDeadlineIg} rendelhetsz</>
              )}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur">
              <IconClock className="h-4 w-4 text-gold" />
              24 órán belül kész
            </span>
          </motion.div>

          <motion.h1 {...fade(0.15)} className="heading mt-7 text-[2.7rem] leading-[1.06] sm:text-6xl lg:text-[4.1rem]">
            Egy üzenet a Mikulástól, amiben{" "}
            <em className="bg-gradient-to-b from-gold-light to-gold bg-clip-text font-medium text-transparent">a saját nevét</em>{" "}
            hallja.
          </motion.h1>

          <motion.p {...fade(0.28)} className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Személyre szóló karácsonyi videó a gyermekednek. A Mikulás elmondja, mire lehet büszke idén, mit szeret a
            legjobban — és a fényképe is ott van a nagy varázskönyvben.
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-8 max-w-xl">
            <label htmlFor="hero-name" className="mb-2 block text-sm font-semibold text-white/70">
              Próbáld ki: hogy hívják a gyermeked?
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="hero-name"
                className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-4 text-lg font-semibold text-white outline-none backdrop-blur transition placeholder:text-white/45 focus:border-gold focus:bg-white/15"
                placeholder="Például: Lili"
                maxLength={30}
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                autoComplete="off"
              />
              <button type="button" onClick={() => goToOrder()} className="btn btn-gold px-8 py-4 text-lg">
                <IconGift className="h-5 w-5" />
                Meglepem
              </button>
            </div>
            <p className="mt-3 text-sm text-white/55">Csomagok {formatHuf(PACKAGES[0].price)}-tól · biztonságos fizetés</p>
          </motion.div>

          <motion.a {...fade(0.5)} href="#minta" className="mt-8 inline-flex items-center gap-3 font-semibold text-white/90 hover:text-gold-light">
            <span className="grid h-11 w-11 animate-glow place-items-center rounded-full border border-gold/60 text-gold">
              <IconPlay className="ml-0.5 h-4 w-4" />
            </span>
            Nézd meg, milyen lesz
          </motion.a>
        </div>

        {/* fotó + élő felirat */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="absolute -inset-3 rounded-[2.2rem] border border-gold/30" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
            <Photo
              id={PHOTOS.heroGirl}
              alt="Kislány a feldíszített karácsonyfa előtt"
              sizes="(min-width: 1024px) 520px, 90vw"
              priority
              className="animate-kenburns object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/90 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
              Üzenet a Mikulástól
            </div>
            <div className="absolute inset-x-5 bottom-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={nev}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-black/55 px-5 py-3.5 text-center font-serif text-xl italic leading-snug text-white backdrop-blur-md sm:text-2xl"
                >
                  „Ho-ho-hó! Szia, <span className="not-italic text-gold-light">{nev}</span>! Idén nagyon büszke vagyok rád.”
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* lebegő kártya */}
          <div className="absolute -bottom-7 -left-4 hidden items-center gap-3 rounded-2xl border border-gold/30 bg-night/90 px-4 py-3 shadow-2xl backdrop-blur sm:flex lg:-left-10">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold">
              <IconStar className="h-5 w-5" />
            </span>
            <span className="text-sm leading-tight">
              <b className="block text-white">Minden videó egyedi</b>
              <span className="text-white/60">és ember nézi át küldés előtt</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* bizalmi sáv */}
      <div className="border-t border-white/10 bg-black/30 backdrop-blur">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-4 px-5 py-6 text-sm font-semibold text-white/80 md:grid-cols-4">
          {[
            [IconClock, "24 órán belül e-mailben"],
            [IconEye, "Kézzel ellenőrzött videó"],
            [IconCard, "Biztonságos Viva fizetés"],
            [IconGift, "Szenteste is megnézhető"],
          ].map(([Icon, t], i) => {
            const I = Icon as typeof IconClock;
            return (
              <li key={i} className="flex items-center gap-3">
                <I className="h-5 w-5 shrink-0 text-gold" />
                {t as string}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
