"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Reveal, { SectionHead } from "./Reveal";
import { FAQ } from "@/lib/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="kerdesek" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead
          eyebrow="Kérdések"
          title={
            <>
              Amit a szülők <em className="text-wine">kérdezni szoktak</em>
            </>
          }
        />
        <Reveal className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="heading text-xl sm:text-[1.4rem]">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-xl leading-none transition-colors ${
                      isOpen ? "border-wine bg-wine text-white" : "border-ink/20 text-ink"
                    }`}
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-lg leading-relaxed text-ink-soft">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
