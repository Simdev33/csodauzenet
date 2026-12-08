import { CHARACTERS, PACKAGES, type CharacterId, type PackageId } from "./site";

export type ChildInfo = {
  name: string;
  nickname: string;
  age: string;
  praise: string[];
  proud: string[];
  love: string[];
  improve: string[];
  /** átméretezett JPEG data URL, opcionális */
  photo?: string;
};

export type OrderPayload = {
  character: CharacterId;
  occasion: string;
  customWish: string;
  children: ChildInfo[];
  story: string;
  /** a szülő által kért, szó szerint elmondandó szöveg */
  customMessage: string;
  pkg: PackageId;
  express: boolean;
  delivery: "asap" | "date";
  deliveryDate: string;
  buyer: { name: string; email: string; phone: string };
  newsletter: boolean;
  acceptTerms: boolean;
  acceptWaiver: boolean;
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MAX_PHOTO = 1_500_000; // data URL hossz, kb. 1,1 MB kép

/** Szerveroldali ellenőrzés — hibánál magyar hibaüzenetet ad vissza */
export function validateOrder(p: OrderPayload): string | null {
  if (!p || typeof p !== "object") return "Hibás kérés.";
  if (!CHARACTERS.some((c) => c.id === p.character)) return "Ismeretlen szereplő.";
  const pkg = PACKAGES.find((x) => x.id === p.pkg);
  if (!pkg) return "Ismeretlen csomag.";
  if (!Array.isArray(p.children) || p.children.length < 1) return "Add meg legalább egy gyermek nevét.";
  if (p.children.length > pkg.maxChildren) return "Több gyermekhez a Testvér csomagot válaszd.";
  for (const c of p.children) {
    if (!c.name?.trim()) return "Minden gyermeknek adj meg nevet.";
    if (c.name.length > 60) return "A név túl hosszú.";
    if (c.photo && (typeof c.photo !== "string" || !c.photo.startsWith("data:image/") || c.photo.length > MAX_PHOTO))
      return "A feltöltött kép túl nagy vagy hibás.";
  }
  if ((p.story ?? "").length > 5000) return "A történet legfeljebb 5000 karakter lehet.";
  if ((p.customMessage ?? "").length > 1500) return "Az egyedi üzenet legfeljebb 1500 karakter lehet.";
  if (!p.buyer?.name?.trim()) return "Add meg a neved.";
  if (!EMAIL_RE.test(p.buyer?.email ?? "")) return "Adj meg egy érvényes e-mail-címet.";
  if (!p.acceptTerms || !p.acceptWaiver) return "Kérjük, fogadd el a feltételeket.";
  if (p.delivery === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(p.deliveryDate)) return "Válassz kézbesítési napot.";
  return null;
}
