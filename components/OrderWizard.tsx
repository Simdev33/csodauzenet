"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { IconCheck, IconSparkle } from "./Icons";
import { displayName, useOrder } from "./OrderContext";
import Photo from "./Photo";
import ResultModal, { type ResultKind } from "./ResultModal";
import Reveal, { SectionHead } from "./Reveal";
import { EMAIL_RE, type ChildInfo, type OrderPayload } from "@/lib/order-types";
import {
  CHARACTERS,
  characterById,
  EXPRESS_PRICE,
  formatHuf,
  IMPROVE_CHIPS,
  LOVE_CHIPS,
  PACKAGES,
  packageById,
  PRAISE_CHIPS,
  PROUD_CHIPS,
  SITE,
  type PackageId,
} from "@/lib/site";

const STEP_LABELS = ["Kitől?", "Kinek?", "Csomag", "Fizetés"];

const SLOTS = 3;

const OCCASION_OPTIONS = [
  "Karácsony",
  "Szenteste",
  "Mikulás",
  "Születésnap",
  "Névnap",
  "Első kihullott fog",
  "Első iskolanap",
  "Húsvét",
  "Csak úgy, szeretetből",
  "Egyéb",
];

const emptyChild = (): ChildInfo => ({ name: "", nickname: "", age: "", praise: [], proud: [], love: [], improve: [] });

async function resizeImage(file: File, max = 900): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((res, rej) => {
      img.onload = () => res();
      img.onerror = () => rej(new Error("A képet nem sikerült beolvasni."));
      img.src = url;
    });
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("A képet nem sikerült feldolgozni.");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function tomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function ChipGroup({
  title,
  hint,
  options,
  value,
  onChange,
}: {
  title: string;
  hint?: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <fieldset>
      <legend className="label">
        {title} {hint ? <span className="font-medium text-ink-soft">— {hint}</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              className="chip"
              onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Optional() {
  return <span className="font-medium text-ink-soft">— nem kötelező</span>;
}

export default function OrderWizard() {
  const { character, setCharacter, childName, setChildName, pkg, setPkg } = useOrder();
  const ch = characterById(character);
  const pack = packageById(pkg);

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [occasion, setOccasion] = useState("Karácsony");
  const [customWish, setCustomWish] = useState("");
  const [kids, setKids] = useState<ChildInfo[]>(() => Array.from({ length: SLOTS }, emptyChild));
  const [openDetails, setOpenDetails] = useState<number | null>(null);
  const [story, setStory] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  // ha több név miatt automatikusan Testvérre váltottunk, ide jegyezzük, mi volt előtte
  const [pkgBeforeAuto, setPkgBeforeAuto] = useState<PackageId | null>(null);
  const [express, setExpress] = useState(false);
  const [delivery, setDelivery] = useState<"asap" | "date">("asap");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [newsletter, setNewsletter] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptWaiver, setAcceptWaiver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [photoBusy, setPhotoBusy] = useState<number | null>(null);
  const [result, setResult] = useState<{ kind: ResultKind; orderId?: string } | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Az első névhely közös a hero „próbáld ki” mezőjével.
  const slots = useMemo(() => kids.map((k, i) => (i === 0 ? { ...k, name: childName } : k)), [kids, childName]);
  // Csak a kitöltött névhelyekből lesz gyermek a videóban.
  const children = useMemo(() => slots.filter((c) => c.name.trim()), [slots]);
  const filled = children.length;

  const updateKid = (idx: number, patch: Partial<ChildInfo>) => {
    if (idx === 0 && patch.name !== undefined) setChildName(patch.name);
    setKids((all) => all.map((k, i) => (i === idx ? { ...k, ...patch } : k)));
    if (patch.name === undefined) return;
    if (patch.name.trim()) setError(null);
    const count = slots.map((c, i) => (i === idx ? patch.name! : c.name)).filter((n) => n.trim()).length;
    if (count >= 2 && pkg !== "testver") {
      setPkgBeforeAuto(pkg);
      setPkg("testver");
    } else if (count <= 1 && pkg === "testver" && pkgBeforeAuto) {
      setPkg(pkgBeforeAuto);
      setPkgBeforeAuto(null);
    }
  };

  const total = pack.price + (express ? EXPRESS_PRICE : 0);

  const validate = useCallback(
    (s: number): string | null => {
      if (s === 0 && character === "egyedi" && !customWish.trim())
        return "Írd meg, kitől érkezzen az üzenet, és miről szóljon.";
      if (s === 1 && filled === 0) return "Add meg legalább egy gyermek nevét.";
      if (s === 2 && filled > pack.maxChildren)
        return `A(z) ${pack.name} csomagban 1 gyermek szerepel — ${filled} névhez válaszd a Testvér csomagot.`;
      if (s === 2 && delivery === "date" && !deliveryDate) return "Válaszd ki, melyik napon érkezzen a videó.";
      if (s === 3) {
        if (!buyer.name.trim()) return "Add meg a neved.";
        if (!EMAIL_RE.test(buyer.email.trim())) return "Adj meg egy érvényes e-mail-címet — ide küldjük a videót.";
        if (!acceptTerms || !acceptWaiver) return "Kérjük, pipáld be a két kötelező jelölőnégyzetet.";
      }
      return null;
    },
    [character, customWish, filled, pack, delivery, deliveryDate, buyer, acceptTerms, acceptWaiver],
  );

  const firstError = (upTo: number) => {
    for (let i = 0; i < upTo; i++) {
      const e = validate(i);
      if (e) return { i, e };
    }
    return null;
  };

  const goTo = (s: number) => {
    if (s > step) {
      const bad = firstError(s);
      if (bad) {
        setError(bad.e);
        if (bad.i !== step) {
          setDir(-1);
          setStep(bad.i);
        }
        return;
      }
    }
    setError(null);
    setDir(s > step ? 1 : -1);
    setStep(s);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = async () => {
    const bad = firstError(4);
    if (bad) {
      setError(bad.e);
      if (bad.i !== step) {
        setDir(-1);
        setStep(bad.i);
      }
      return;
    }
    setError(null);
    setSending(true);
    const payload: OrderPayload = {
      character,
      occasion,
      customWish,
      children: children.map((c) => ({ ...c, name: c.name.trim() })),
      story,
      customMessage,
      pkg,
      express,
      delivery,
      deliveryDate,
      buyer: { name: buyer.name.trim(), email: buyer.email.trim(), phone: buyer.phone.trim() },
      newsletter,
      acceptTerms,
      acceptWaiver,
    };
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        mode?: "viva" | "demo";
        url?: string;
        orderId?: string;
      };
      if (!res.ok || json.error) throw new Error(json.error || "Valami hiba történt. Kérjük, próbáld újra.");
      if (json.mode === "viva" && json.url) {
        window.location.href = json.url;
        return;
      }
      setResult({ kind: "demo", orderId: json.orderId });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSending(false);
    }
  };

  const onPhoto = async (idx: number, file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Kérjük, képfájlt (JPG vagy PNG) tölts fel.");
      return;
    }
    setPhotoBusy(idx);
    try {
      updateKid(idx, { photo: await resizeImage(file) });
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setPhotoBusy(null);
    }
  };

  const nameForTitle = children
    .map((c) => c.name.trim().split(/\s+/).pop() ?? "")
    .filter(Boolean)
    .join(" és ");

  const choice = (on: boolean) =>
    `rounded-2xl border p-4 text-left transition-all ${
      on ? "border-wine bg-wine/[0.06] ring-2 ring-wine/30" : "border-ink/15 bg-white hover:border-gold-deep"
    }`;

  return (
    <section id="rendeles" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Rendelés"
          title={
            <>
              Meséld el, <em className="text-wine">kinek szól</em> a csoda
            </>
          }
          text="Négy rövid lépés. Minél többet mesélsz, annál személyesebb lesz a videó — de a gyermek nevén kívül semmi sem kötelező."
        />

        <div ref={topRef} className="mt-14 grid scroll-mt-24 gap-8 lg:grid-cols-[1fr_350px]">
          <Reveal>
            <div className="card p-5 sm:p-9">
              {/* lépésjelző */}
              <ol className="flex items-center gap-2">
                {STEP_LABELS.map((label, i) => {
                  const done = i < step;
                  const active = i === step;
                  return (
                    <li key={label} className="flex flex-1 items-center gap-2">
                      <button type="button" onClick={() => goTo(i)} className="flex items-center gap-2.5 text-left">
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border font-serif text-base font-semibold transition-colors ${
                            active
                              ? "border-wine bg-wine text-white"
                              : done
                                ? "border-gold-deep bg-gold/25 text-ink"
                                : "border-ink/20 text-ink-soft"
                          }`}
                        >
                          {done ? <IconCheck className="h-4 w-4" /> : i + 1}
                        </span>
                        <span className={`hidden text-sm font-bold sm:block ${active ? "text-ink" : "text-ink-soft"}`}>{label}</span>
                      </button>
                      {i < STEP_LABELS.length - 1 && <span className="h-px flex-1 bg-ink/15" />}
                    </li>
                  );
                })}
              </ol>

              <div className="relative mt-9 min-h-[420px]">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: dir * 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -32 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    {step === 0 && (
                      <div className="space-y-9">
                        <div>
                          <h3 className="heading text-2xl">Kitől érkezzen az üzenet?</h3>
                          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {CHARACTERS.map((c) => {
                              const on = c.id === character;
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => setCharacter(c.id)}
                                  aria-pressed={on}
                                  className={`group relative aspect-[4/3] overflow-hidden rounded-2xl text-left transition-all ${
                                    on ? "ring-[3px] ring-wine ring-offset-2 ring-offset-paper" : "opacity-85 hover:opacity-100"
                                  }`}
                                >
                                  <Photo id={c.photo} alt="" sizes="220px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                  <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                  <span className="absolute bottom-2.5 left-3 right-3 font-serif text-lg font-semibold leading-tight text-white">
                                    {c.name}
                                  </span>
                                  {on && (
                                    <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-wine text-white">
                                      <IconCheck className="h-4 w-4" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <div>
                          <p className="label">Milyen alkalomra?</p>
                          <div className="flex flex-wrap gap-2">
                            {OCCASION_OPTIONS.map((o) => (
                              <button key={o} type="button" className="chip" aria-pressed={occasion === o} onClick={() => setOccasion(o)}>
                                {o}
                              </button>
                            ))}
                          </div>
                        </div>
                        {character === "egyedi" && (
                          <div>
                            <label htmlFor="wish" className="label">
                              Kitől és miről szóljon az üzenet? *
                            </label>
                            <textarea
                              id="wish"
                              rows={3}
                              maxLength={1000}
                              className="field resize-none"
                              placeholder="Például: a nagypapa üzenjen, hogy nagyon várja a nyári horgászást."
                              value={customWish}
                              onChange={(e) => setCustomWish(e.target.value)}
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {step === 1 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="heading text-2xl">Kinek szól a videó?</h3>
                          <p className="mt-2 text-ink-soft">
                            Akár három gyermek neve is beírható. Annyi gyermeknek készítjük el, ahány nevet megadsz — az üresen
                            hagyott helyekkel nincs teendőd. Két vagy három névnél a <b className="text-ink">Testvér</b> csomag
                            érvényes ({formatHuf(PACKAGES[2].price)}).
                          </p>
                        </div>

                        {slots.map((c, i) => {
                          const has = !!c.name.trim();
                          const busy = photoBusy === i;
                          return (
                            <div
                              key={i}
                              className={`rounded-2xl border p-4 transition-colors sm:p-5 ${
                                has ? "border-gold-deep/40 bg-white" : "border-ink/12 bg-white/60"
                              }`}
                            >
                              <p className="mb-3 flex items-center gap-2.5 text-sm font-bold">
                                <span
                                  className={`grid h-7 w-7 place-items-center rounded-full font-serif text-sm ${
                                    has ? "bg-wine text-white" : "border border-ink/20 text-ink-soft"
                                  }`}
                                >
                                  {i + 1}
                                </span>
                                {i === 0 ? "Gyermek neve *" : `${i + 1}. gyermek`}
                                {i > 0 && <span className="font-medium text-ink-soft">— ha van testvér</span>}
                              </p>
                              <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr_112px_auto]">
                                <input
                                  aria-label={`${i + 1}. gyermek neve`}
                                  className="field"
                                  placeholder={["Például: Kovács Lili", "Például: Kovács Bence", "Például: Kovács Panni"][i]}
                                  maxLength={60}
                                  value={c.name}
                                  onChange={(e) => updateKid(i, { name: e.target.value })}
                                />
                                <input
                                  aria-label={`${i + 1}. gyermek beceneve`}
                                  className="field"
                                  placeholder="Becenév"
                                  maxLength={40}
                                  value={c.nickname}
                                  onChange={(e) => updateKid(i, { nickname: e.target.value })}
                                />
                                <select
                                  aria-label={`${i + 1}. gyermek kora`}
                                  className="field"
                                  value={c.age}
                                  onChange={(e) => updateKid(i, { age: e.target.value })}
                                >
                                  <option value="">Kora</option>
                                  {Array.from({ length: 14 }, (_, a) => a + 1).map((a) => (
                                    <option key={a} value={String(a)}>
                                      {a} éves
                                    </option>
                                  ))}
                                  <option value="14+">14+</option>
                                </select>
                                <div className="flex items-center gap-2">
                                  <label
                                    title="Fénykép a varázskönyvbe (nem kötelező)"
                                    className="relative grid h-[50px] w-[50px] shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-dashed border-ink/30 bg-cream text-ink-soft transition hover:border-gold-deep"
                                  >
                                    {c.photo ? (
                                      // eslint-disable-next-line @next/next/no-img-element -- helyi data URL előnézet
                                      <img src={c.photo} alt="Feltöltött fénykép" className="h-full w-full object-cover" />
                                    ) : busy ? (
                                      <span className="text-xs">…</span>
                                    ) : (
                                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
                                        <rect x="3" y="6" width="18" height="14" rx="2" />
                                        <circle cx="12" cy="13" r="3.5" />
                                        <path d="M8 6l1.5-2h5L16 6" />
                                      </svg>
                                    )}
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="sr-only"
                                      onChange={(e) => {
                                        void onPhoto(i, e.target.files?.[0]);
                                        e.target.value = "";
                                      }}
                                    />
                                  </label>
                                  {c.photo ? (
                                    <button
                                      type="button"
                                      onClick={() => updateKid(i, { photo: undefined })}
                                      className="text-xs font-bold text-ink-soft underline hover:text-wine sm:hidden"
                                    >
                                      Fotó törlése
                                    </button>
                                  ) : (
                                    <span className="text-xs font-semibold text-ink-soft sm:hidden">Fénykép (nem kötelező)</span>
                                  )}
                                </div>
                              </div>

                              {has && (
                                <div className="mt-3">
                                  <button
                                    type="button"
                                    onClick={() => setOpenDetails(openDetails === i ? null : i)}
                                    className="text-sm font-bold text-wine hover:underline"
                                  >
                                    {openDetails === i ? "− Bezárás" : "+ Mesélj róla bővebben"}{" "}
                                    <span className="font-medium text-ink-soft">(dicséretek, kedvencek — nem kötelező)</span>
                                  </button>
                                  {openDetails === i && (
                                    <div className="mt-5 space-y-6 border-t border-ink/10 pt-5">
                                      <ChipGroup title="Milyen volt idén?" options={PRAISE_CHIPS} value={c.praise} onChange={(v) => updateKid(i, { praise: v })} />
                                      <ChipGroup title="Mire lehet büszke?" options={PROUD_CHIPS} value={c.proud} onChange={(v) => updateKid(i, { proud: v })} />
                                      <ChipGroup title="Mit szeret a legjobban?" options={LOVE_CHIPS} value={c.love} onChange={(v) => updateKid(i, { love: v })} />
                                      <ChipGroup
                                        title="Miben fejlődhetne?"
                                        hint="kedvesen, finoman"
                                        options={IMPROVE_CHIPS}
                                        value={c.improve}
                                        onChange={(v) => updateKid(i, { improve: v })}
                                      />
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}

                        <div className="rounded-2xl border border-gold-deep/40 bg-[linear-gradient(160deg,#fff8ea,#fbefd9)] p-5">
                          <label htmlFor="custom-message" className="label flex items-center gap-2">
                            <IconSparkle className="h-4 w-4 text-gold-deep" />
                            Egyedi üzenet a videóba <Optional />
                          </label>
                          <p className="mb-3 text-sm text-ink-soft">
                            Írd le, mit mondjon a {ch.id === "egyedi" ? "szereplő" : ch.name} a videóban — szinte szó szerint
                            beletesszük.
                          </p>
                          <textarea
                            id="custom-message"
                            rows={4}
                            maxLength={1500}
                            className="field resize-none"
                            placeholder="Például: „Lili, anya és apa nagyon büszke rád, mert idén megtanultál biciklizni. És tudod mit? A kistesód is nagyon szeret!”"
                            value={customMessage}
                            onChange={(e) => setCustomMessage(e.target.value)}
                          />
                        </div>

                        <div>
                          <label htmlFor="story" className="label">
                            Amit még jó, ha tudunk <Optional />
                          </label>
                          <textarea
                            id="story"
                            rows={3}
                            maxLength={5000}
                            className="field resize-none"
                            placeholder="Kedvenc plüss, a kutya neve, egy vicces családi szokás… Ezektől lesz igazán az övé a videó."
                            value={story}
                            onChange={(e) => setStory(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-9">
                        <div>
                          <h3 className="heading text-2xl">Melyik csomag legyen?</h3>
                          <div className="mt-5 grid gap-3 sm:grid-cols-3">
                            {PACKAGES.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  setPkg(p.id);
                                  setPkgBeforeAuto(null);
                                }}
                                disabled={filled > p.maxChildren}
                                aria-pressed={p.id === pkg}
                                className={`${choice(p.id === pkg)} disabled:cursor-not-allowed disabled:opacity-45`}
                              >
                                <span className="flex items-center justify-between">
                                  <span className="font-serif text-xl font-semibold">{p.name}</span>
                                  {p.popular && (
                                    <span className="rounded-full bg-gold/30 px-2 py-0.5 text-[0.7rem] font-extrabold uppercase tracking-wide">
                                      kedvenc
                                    </span>
                                  )}
                                </span>
                                <span className="mt-1 block text-sm text-ink-soft">
                                  {p.length} · {p.maxChildren > 1 ? `max. ${p.maxChildren} gyermek` : "1 gyermek"}
                                </span>
                                <span className="mt-3 block font-serif text-2xl font-semibold">{formatHuf(p.price)}</span>
                              </button>
                            ))}
                          </div>
                          {filled > 1 && (
                            <p className="mt-3 text-sm font-semibold text-ink-soft">
                              {filled} gyermek nevét adtad meg, ezért a Testvér csomag érvényes. Ha csak egy gyermeknek kéred,
                              töröld a többi nevet az előző lépésben.
                            </p>
                          )}
                        </div>

                        <label className={`flex cursor-pointer items-center gap-4 ${choice(express)}`}>
                          <input
                            type="checkbox"
                            className="h-5 w-5 accent-[#5a1220]"
                            checked={express}
                            onChange={(e) => setExpress(e.target.checked)}
                          />
                          <span className="flex-1">
                            <span className="block font-bold">Expressz — 6 órán belül</span>
                            <span className="block text-sm text-ink-soft">Ha nagyon sietős a csoda.</span>
                          </span>
                          <span className="font-serif text-lg font-semibold">+{formatHuf(EXPRESS_PRICE)}</span>
                        </label>

                        <div>
                          <p className="label">Mikor érkezzen?</p>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(
                              [
                                ["asap", "Amint elkészül", express ? "6 órán belül e-mailben" : "24 órán belül e-mailben"],
                                ["date", "Egy adott napon", "Például szenteste reggelén"],
                              ] as const
                            ).map(([v, t, d]) => (
                              <button key={v} type="button" aria-pressed={delivery === v} onClick={() => setDelivery(v)} className={choice(delivery === v)}>
                                <span className="block font-bold">{t}</span>
                                <span className="block text-sm text-ink-soft">{d}</span>
                              </button>
                            ))}
                          </div>
                          {delivery === "date" && (
                            <input
                              type="date"
                              className="field mt-3 max-w-xs"
                              min={tomorrowISO()}
                              value={deliveryDate}
                              onChange={(e) => setDeliveryDate(e.target.value)}
                              aria-label="Kézbesítés napja"
                            />
                          )}
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-7">
                        <h3 className="heading text-2xl">Hová küldjük a videót?</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <label htmlFor="b-name" className="label">
                              A te neved *
                            </label>
                            <input
                              id="b-name"
                              className="field"
                              autoComplete="name"
                              placeholder="Számlázási név"
                              value={buyer.name}
                              onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
                            />
                          </div>
                          <div>
                            <label htmlFor="b-email" className="label">
                              E-mail-cím *
                            </label>
                            <input
                              id="b-email"
                              type="email"
                              className="field"
                              autoComplete="email"
                              placeholder="ide küldjük a videót"
                              value={buyer.email}
                              onChange={(e) => setBuyer({ ...buyer, email: e.target.value })}
                            />
                          </div>
                          <div>
                            <label htmlFor="b-phone" className="label">
                              Telefonszám <Optional />
                            </label>
                            <input
                              id="b-phone"
                              type="tel"
                              className="field"
                              autoComplete="tel"
                              placeholder="+36 30 123 4567"
                              value={buyer.phone}
                              onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="space-y-3.5 rounded-2xl bg-cream p-5">
                          <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
                            <input
                              type="checkbox"
                              className="mt-0.5 h-5 w-5 shrink-0 accent-[#5a1220]"
                              checked={acceptTerms}
                              onChange={(e) => setAcceptTerms(e.target.checked)}
                            />
                            <span>
                              Elolvastam és elfogadom az{" "}
                              <a href="#aszf" className="font-semibold text-wine underline">
                                ÁSZF-et
                              </a>{" "}
                              és az{" "}
                              <a href="#adatkezeles" className="font-semibold text-wine underline">
                                Adatkezelési tájékoztatót
                              </a>
                              . *
                            </span>
                          </label>
                          <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
                            <input
                              type="checkbox"
                              className="mt-0.5 h-5 w-5 shrink-0 accent-[#5a1220]"
                              checked={acceptWaiver}
                              onChange={(e) => setAcceptWaiver(e.target.checked)}
                            />
                            <span>
                              Kérem, hogy a videó készítése azonnal elkezdődjön. Tudomásul veszem, hogy a digitális tartalom
                              teljesítésének megkezdésével elveszítem a 14 napos elállási jogomat. *
                            </span>
                          </label>
                          <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] text-ink-soft">
                            <input
                              type="checkbox"
                              className="mt-0.5 h-5 w-5 shrink-0 accent-[#5a1220]"
                              checked={newsletter}
                              onChange={(e) => setNewsletter(e.target.checked)}
                            />
                            <span>Szólhattok, ha új szereplő vagy alkalmi kedvezmény érkezik.</span>
                          </label>
                        </div>

                        <p className="text-sm text-ink-soft">
                          Bankkártya, Apple Pay vagy Google Pay — a fizetés a Viva biztonságos oldalán történik, a kártyaadataidat mi
                          nem látjuk.
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mt-6 rounded-xl border border-berry/40 bg-berry/[0.07] px-4 py-3 font-semibold text-berry"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="mt-9 flex items-center justify-between gap-3 border-t border-ink/10 pt-7">
                {step > 0 ? (
                  <button type="button" className="btn btn-outline" onClick={() => goTo(step - 1)}>
                    ← Vissza
                  </button>
                ) : (
                  <span />
                )}
                {step < 3 ? (
                  <button type="button" className="btn btn-wine" onClick={() => goTo(step + 1)}>
                    Tovább →
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary on-light px-7" onClick={submit} disabled={sending}>
                    {sending ? "Pillanat…" : `Fizetés · ${formatHuf(total)}`}
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          {/* összegzés */}
          <Reveal delay={0.1}>
            <aside className="sticky top-24">
              <div className="overflow-hidden rounded-[1.5rem] bg-[linear-gradient(170deg,#5a1220,#2c0910)] text-white shadow-[0_40px_80px_-40px_rgb(60_10_20/0.9)]">
                <div className="relative h-44">
                  <AnimatePresence mode="sync">
                    <motion.div key={ch.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                      <Photo id={ch.photo} alt="" sizes="350px" className="object-cover" />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4a0f1b] to-transparent" />
                  <p className="absolute inset-x-6 bottom-4 font-serif text-2xl font-semibold leading-tight">
                    {displayName(nameForTitle)} csodaüzenete
                  </p>
                </div>
                <dl className="space-y-3 p-6 text-[0.95rem]">
                  {[
                    ["Szereplő", ch.name],
                    [filled > 1 ? "Gyermekek" : "Gyermek", filled ? children.map((c) => c.name.trim().split(" ").pop()).join(", ") : "–"],
                    ["Alkalom", occasion],
                    ["Csomag", `${pack.name} · ${pack.length}`],
                    [
                      "Kézbesítés",
                      delivery === "date" && deliveryDate
                        ? deliveryDate.replaceAll("-", ". ") + "."
                        : express
                          ? "6 órán belül"
                          : "24 órán belül",
                    ],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-white/60">{k}</dt>
                      <dd className="text-right font-semibold">{v}</dd>
                    </div>
                  ))}
                  {express && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/60">Expressz</dt>
                      <dd className="font-semibold">+{formatHuf(EXPRESS_PRICE)}</dd>
                    </div>
                  )}
                  <div className="mt-2 flex items-end justify-between border-t border-white/15 pt-4">
                    <dt className="font-semibold">Összesen</dt>
                    <dd className="font-serif text-3xl font-semibold text-gold-light">{formatHuf(total)}</dd>
                  </div>
                </dl>
              </div>
              <p className="mt-5 px-2 text-center text-sm text-ink-soft">
                Kérdésed van? Írj nekünk:{" "}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-wine underline">
                  {SITE.email}
                </a>
              </p>
            </aside>
          </Reveal>
        </div>
      </div>

      <ResultModal kind={result?.kind ?? null} orderId={result?.orderId} onClose={() => setResult(null)} />
    </section>
  );
}
