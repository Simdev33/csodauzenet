"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { IconSparkle } from "./Icons";
import Photo from "./Photo";
import { PHOTOS, SITE } from "@/lib/site";

export type ResultKind = "success" | "demo" | "fail";

export default function ResultModal({
  kind,
  orderId,
  onClose,
}: {
  kind: ResultKind | null;
  orderId?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!kind) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [kind, onClose]);

  return (
    <AnimatePresence>
      {kind && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-night/75 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ scale: 0.92, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-[1.75rem] bg-paper text-center shadow-2xl"
          >
            <div className="relative h-40">
              <Photo id={kind === "fail" ? PHOTOS.candles : PHOTOS.santaSmile} alt="" sizes="450px" className="object-cover object-[center_35%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/10 to-transparent" />
            </div>
            <div className="px-8 pb-8">
              {kind === "fail" ? (
                <>
                  <h3 className="heading text-3xl">Ez most nem sikerült</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">
                    A fizetés megszakadt, a kártyádat nem terheltük meg. Próbáld újra, vagy írj nekünk a{" "}
                    <a className="font-bold text-wine underline" href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </a>{" "}
                    címre, és segítünk.
                  </p>
                </>
              ) : (
                <>
                  <IconSparkle className="mx-auto h-7 w-7 text-gold" />
                  <h3 className="heading mt-2 text-3xl">Köszönjük, kezdődik a varázslat!</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">
                    Megkaptuk a rendelésedet. A kész videó linkjét e-mailben küldjük — ha nem találod, nézd meg a promóciók és a
                    spam mappát is.
                  </p>
                  {orderId && (
                    <p className="mt-4 inline-block rounded-full border border-ink/15 bg-cream px-4 py-1.5 font-mono text-sm font-bold">
                      {orderId}
                    </p>
                  )}
                  {kind === "demo" && (
                    <p className="mt-4 rounded-xl bg-gold/20 px-4 py-2 text-sm font-semibold">
                      Demó mód: a Viva-kulcsok még nincsenek beállítva, így fizetés nem történt.
                    </p>
                  )}
                </>
              )}
              <button type="button" onClick={onClose} className="btn btn-primary on-light mt-7">
                {kind === "fail" ? "Újrapróbálom" : "Rendben"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A Viva fizetési oldalról visszatérve (?fizetes=siker / ?fizetes=hiba, illetve t & s paraméterek) */
export function PaymentReturn() {
  const [kind, setKind] = useState<ResultKind | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("fizetes");
    let k: ResultKind | null = null;
    if (f === "hiba") k = "fail";
    else if (f === "siker" || (q.get("t") && q.get("s"))) k = "success";
    if (!k) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL-ből, csak kliensen olvasható
    setKind(k);
    window.history.replaceState(null, "", window.location.pathname + "#rendeles");
  }, []);

  return <ResultModal kind={kind} onClose={() => setKind(null)} />;
}
