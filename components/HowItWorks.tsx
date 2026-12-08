import { FEATURE_ICONS } from "./Icons";
import Photo from "./Photo";
import Reveal, { SectionHead } from "./Reveal";
import { FEATURES, PHOTOS, STEPS } from "@/lib/site";

export function HowItWorks() {
  return (
    <section id="igy-mukodik" className="paper relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Így működik"
          title={
            <>
              Három lépés, és <em className="text-wine">kész a csoda</em>
            </>
          }
          text="Nem kell hozzá semmi különös. Pár perc tőled, a varázslást pedig bízd ránk."
        />

        <ol className="mt-16 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <li className="card group h-full overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Photo
                    id={s.photo}
                    alt={s.title}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="relative px-7 pb-8 pt-9">
                  <span className="absolute -top-7 left-7 grid h-14 w-14 place-items-center rounded-full border-4 border-paper bg-gradient-to-b from-gold-light to-gold-deep font-serif text-2xl font-semibold text-night">
                    {i + 1}
                  </span>
                  <h3 className="heading text-2xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="relative isolate overflow-hidden bg-wine-deep py-24 text-white sm:py-32">
      <div className="absolute inset-0 -z-20">
        <Photo id={PHOTOS.livingRoom} alt="" className="object-cover opacity-60" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(44_9_16/0.9),rgb(44_9_16/0.62)_50%,rgb(44_9_16/0.94))]" />

      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          light
          eyebrow="Miért különleges?"
          title={
            <>
              Nem sablon. <em className="text-gold-light">Az ő története.</em>
            </>
          }
          text="A legtöbb „személyre szóló” videó csak egy nevet illeszt be. Mi abból indulunk ki, amit te mesélsz el — így a gyermeked tényleg úgy érzi, hogy a Mikulás őt ismeri."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-gold/20 bg-gold/15 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = FEATURE_ICONS[f.icon];
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08} className="bg-wine-deep/90 p-8 backdrop-blur">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="heading mt-5 text-2xl">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{f.text}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mx-auto mt-14 max-w-2xl text-center">
          <p className="font-serif text-2xl italic leading-relaxed text-gold-light sm:text-3xl">
            „A legszebb pillanat, amikor felkiált: honnan tudja a nevemet?!”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
