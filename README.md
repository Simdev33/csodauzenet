# Csodaüzenetek.hu

Személyre szóló videóüzenetek gyerekeknek — a Mikulástól, a Jézuskától, az Angyalkától vagy bárkitől.
Egyoldalas Next.js oldal, rendelő varázslóval és Viva-fizetéssel.

## Indítás

```bash
npm install
npm run dev   # http://localhost:3254
```

## Fontos fájlok

- `lib/site.ts` — minden szöveg, ár, szereplő, GYIK és a fotók azonosítói
- `components/OrderWizard.tsx` — a 4 lépéses rendelés
- `app/api/checkout/route.ts` — rendelés fogadása, árszámítás, Viva fizetési rendelés
- `app/api/viva/webhook/route.ts` — Viva fizetési értesítések
- `lib/viva.ts` — Viva Smart Checkout API

## Viva-fizetés

Másold a `.env.example` fájlt `.env.local` néven, és töltsd ki a Viva-kulcsokat.
Kulcsok nélkül az oldal **demó módban** fut: a rendelés a `data/orders/` mappába mentődik, fizetés nélkül.

A Viva felületén a visszatérési címek:

- sikeres fizetés: `https://csodaüzenetek.hu/?fizetes=siker`
- sikertelen fizetés: `https://csodaüzenetek.hu/?fizetes=hiba`

## Képek

A fotók az Unsplash-ről jönnek (ingyenes Unsplash-licenc), az azonosítójuk a `lib/site.ts` → `PHOTOS` alatt van.
