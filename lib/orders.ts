import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Egyszerű, fájl alapú rendelésmentés fejlesztéshez.
// Élesben (pl. Vercelen) a fájlrendszer nem tartós — ott adatbázis vagy e-mail-értesítés kell (TODO).
const DIR = path.join(process.cwd(), "data", "orders");

export async function saveOrder(id: string, data: unknown) {
  try {
    await mkdir(DIR, { recursive: true });
    await writeFile(path.join(DIR, `${id}.json`), JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (e) {
    console.warn("[rendelés] nem sikerült fájlba menteni:", (e as Error).message);
    return false;
  }
}

export async function markOrderPaid(id: string, payment: unknown) {
  try {
    const file = path.join(DIR, `${id}.json`);
    const data = JSON.parse(await readFile(file, "utf8"));
    data.status = "paid";
    data.payment = payment;
    await writeFile(file, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {
    console.warn("[rendelés] fizetés rögzítése sikertelen:", id, (e as Error).message);
  }
}

export function newOrderId() {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CSU-${t}-${r}`;
}
