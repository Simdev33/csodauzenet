"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { IconPause, IconPlay, IconReplay } from "./Icons";
import { displayName, useOrder } from "./OrderContext";
import Photo from "./Photo";
import { SectionHead } from "./Reveal";
import Reveal from "./Reveal";
import { CHARACTERS, characterById, PHOTOS } from "@/lib/site";

const LINE_MS = 3200;

function Player() {
  const { character, childName } = useOrder();
  const ch = characterById(character);
  const nev = displayName(childName);
  const lines = useMemo(
    () => [ch.greeting, ...ch.lines].map((l) => l.replaceAll("{nev}", nev)),
    [ch, nev],
  );

  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (idx >= lines.length - 1) {
        setPlaying(false);
        setEnded(true);
      } else setIdx((i) => i + 1);
    }, LINE_MS);
    return () => clearTimeout(t);
  }, [playing, idx, lines.length]);

  const toggle = () => {
    if (ended) {
      setIdx(0);
      setEnded(false);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  };

  const started = playing || idx > 0 || ended;
  const progress = started ? (idx + 1) / lines.length : 0;

  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-[2rem] border border-gold/25" aria-hidden />
      <div className="relative aspect-video overflow-hidden rounded-[1.6rem] bg-black shadow-[0_50px_100px_-40px_rgb(0_0_0/0.95)]">
        <AnimatePresence mode="sync">
          <motion.div
            key={ch.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <Photo
              id={ch.poster ?? ch.photo}
              alt={ch.name}
              sizes="(min-width: 1024px) 900px, 95vw"
              className={`object-cover ${playing ? "animate-kenburns" : ""}`}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

        {/* fénykép a „varázskönyvben” */}
        <AnimatePresence>
          {started && idx >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-[5%] top-[9%] w-[19%] bg-[#fbf6ea] p-[1.2%] pb-0 shadow-2xl"
            >
              <div className="relative aspect-square overflow-hidden">
                <Photo id={PHOTOS.heroGirl} alt="A gyermek fényképe" sizes="200px" className="object-cover object-top" />
              </div>
              <p className="truncate py-[6%] text-center font-serif text-[clamp(0.55rem,1.3vw,0.95rem)] italic text-ink">{nev}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/90 backdrop-blur">
          {ch.name} · minta
        </div>

        {/* felirat */}
        <div className="absolute inset-x-[6%] bottom-[8%] text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${ch.id}-${idx}-${nev}-${started}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="mx-auto max-w-2xl font-serif text-[clamp(1.05rem,2.6vw,2rem)] italic leading-snug text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.8)]"
            >
              „{lines[idx]}”
            </motion.p>
          </AnimatePresence>
        </div>

        {/* lejátszás */}
        {!playing && (
          <button type="button" onClick={toggle} className="group absolute inset-0 grid place-items-center" aria-label="Minta lejátszása">
            <span className="grid h-14 w-14 animate-glow place-items-center rounded-full bg-gradient-to-b from-gold-light to-gold-deep text-night shadow-2xl transition-transform group-hover:scale-110 sm:h-24 sm:w-24">
              {ended ? <IconReplay className="h-6 w-6 sm:h-9 sm:w-9" /> : <IconPlay className="ml-1 h-6 w-6 sm:h-9 sm:w-9" />}
            </span>
          </button>
        )}
      </div>

      {/* vezérlősáv */}
      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-night"
          aria-label={playing ? "Szünet" : "Lejátszás"}
        >
          {playing ? <IconPause className="h-4 w-4" /> : <IconPlay className="ml-0.5 h-4 w-4" />}
        </button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-gold-deep to-gold-light"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: playing ? LINE_MS / 1000 : 0.3, ease: "linear" }}
          />
        </div>
        <span className="shrink-0 text-sm font-semibold text-white/60">
          {Math.min(idx + 1, lines.length)}/{lines.length}
        </span>
      </div>
    </div>
  );
}

export default function SamplePlayer() {
  const { character, setCharacter, childName, setChildName } = useOrder();

  return (
    <section id="minta" className="relative overflow-hidden bg-pine-deep py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(214_174_98/0.14),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHead
          light
          eyebrow="A pillanat"
          title={
            <>
              Nézd meg, milyen, amikor <em className="text-gold-light">a nevén szólítja</em>
            </>
          }
          text="Írd be a gyermeked nevét, válassz szereplőt, és indítsd el a mintát. A valódi videóban a szereplő beszél, mozog, és a te történetedet meséli el."
        />

        <Reveal className="mt-12">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <input
              aria-label="A gyermek neve"
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 font-semibold text-white outline-none placeholder:text-white/45 focus:border-gold sm:max-w-[240px]"
              placeholder="A gyermek neve"
              maxLength={30}
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
            />
            <div className="flex flex-wrap justify-center gap-2">
              {CHARACTERS.slice(0, 4).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCharacter(c.id)}
                  aria-pressed={character === c.id}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    character === c.id ? "bg-gold text-night" : "border border-white/20 text-white/80 hover:border-gold/60"
                  }`}
                >
                  {c.name === "Születésnapi köszöntő" ? "Születésnap" : c.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <Player key={character} />
        </Reveal>
      </div>
    </section>
  );
}
