import { NextResponse } from "next/server";
import { validateOrder, type OrderPayload } from "@/lib/order-types";
import { newOrderId, saveOrder } from "@/lib/orders";
import { characterById, EXPRESS_PRICE, packageById } from "@/lib/site";
import { createVivaOrder, vivaConfig } from "@/lib/viva";

export async function POST(req: Request) {
  let payload: OrderPayload;
  try {
    payload = (await req.json()) as OrderPayload;
  } catch {
    return NextResponse.json({ error: "Hibás kérés." }, { status: 400 });
  }

  const err = validateOrder(payload);
  if (err) return NextResponse.json({ error: err }, { status: 400 });

  // Az árat mindig a szerver számolja, a kliens által küldött összeget nem fogadjuk el.
  const pkg = packageById(payload.pkg);
  const total = pkg.price + (payload.express ? EXPRESS_PRICE : 0);
  const ch = characterById(payload.character);
  const names = payload.children.map((c) => c.name.trim()).join(", ");
  const orderId = newOrderId();

  const record = {
    id: orderId,
    createdAt: new Date().toISOString(),
    status: "pending",
    total,
    packageName: pkg.name,
    characterName: ch.name,
    ...payload,
  };
  await saveOrder(orderId, record);

  const cfg = vivaConfig();
  if (!cfg) {
    console.info(`[rendelés] DEMÓ mód (nincs Viva-kulcs): ${orderId} — ${pkg.name}, ${ch.name}, ${names}, ${total} Ft`);
    return NextResponse.json({ mode: "demo", orderId, total });
  }

  try {
    const { checkoutUrl, orderCode } = await createVivaOrder(cfg, {
      amountHuf: total,
      orderId,
      customerTrns: `Csodaüzenet: ${ch.name} videóüzenete (${pkg.name}) – ${names}`,
      merchantTrns: orderId,
      email: payload.buyer.email.trim(),
      fullName: payload.buyer.name.trim(),
      phone: payload.buyer.phone.trim(),
      tags: ["csodauzenet", pkg.id, ch.id],
    });
    await saveOrder(orderId, { ...record, vivaOrderCode: orderCode });
    return NextResponse.json({ mode: "viva", orderId, url: checkoutUrl });
  } catch (e) {
    console.error("[viva]", e);
    return NextResponse.json(
      { error: "A fizetési oldal most nem érhető el. Kérjük, próbáld újra pár perc múlva." },
      { status: 502 },
    );
  }
}
