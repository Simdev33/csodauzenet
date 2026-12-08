"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { CharacterId, PackageId } from "@/lib/site";

type OrderState = {
  character: CharacterId;
  setCharacter: (c: CharacterId) => void;
  childName: string;
  setChildName: (n: string) => void;
  pkg: PackageId;
  setPkg: (p: PackageId) => void;
  /** a rendelő űrlaphoz görget, opcionálisan szereplőt / csomagot választva */
  goToOrder: (opts?: { character?: CharacterId; pkg?: PackageId }) => void;
};

const Ctx = createContext<OrderState | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [character, setCharacter] = useState<CharacterId>("mikulas");
  const [childName, setChildName] = useState("");
  const [pkg, setPkg] = useState<PackageId>("nagy");

  const goToOrder = useCallback((opts?: { character?: CharacterId; pkg?: PackageId }) => {
    if (opts?.character) setCharacter(opts.character);
    if (opts?.pkg) setPkg(opts.pkg);
    document.getElementById("rendeles")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const value = useMemo(
    () => ({ character, setCharacter, childName, setChildName, pkg, setPkg, goToOrder }),
    [character, childName, pkg, goToOrder],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useOrder() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useOrder az OrderProvider-en kívül");
  return v;
}

/** A minta-videóban használt név: üresen „Lili”, egyébként nagy kezdőbetűvel */
export function displayName(name: string) {
  const t = name.trim();
  if (!t) return "Lili";
  return t.charAt(0).toLocaleUpperCase("hu-HU") + t.slice(1);
}
