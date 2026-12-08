import { NextResponse } from "next/server";
import { markOrderPaid } from "@/lib/orders";

// Viva webhook. A Viva a beállításkor GET kéréssel ellenőrzi az URL-t, és a
// {"Key": "..."} választ várja. A kulcsot egyszer kell lekérni:
//   GET https://(demo.)vivapayments.com/api/messages/config/token
//   (Basic auth: Merchant ID : API Key)
// majd beírni a VIVA_WEBHOOK_KEY változóba.
export async function GET() {
  return NextResponse.json({ Key: process.env.VIVA_WEBHOOK_KEY ?? "" });
}

type VivaEvent = {
  EventTypeId?: number;
  EventData?: {
    MerchantTrns?: string;
    TransactionId?: string;
    OrderCode?: number | string;
    Amount?: number;
    StatusId?: string;
    Email?: string;
  };
};

// 1796 = Transaction Payment Created (sikeres fizetés)
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as VivaEvent | null;
  const d = body?.EventData;
  if (body?.EventTypeId === 1796 && d?.MerchantTrns && d.StatusId === "F") {
    // TODO: élesben a tranzakciót érdemes a Viva API-n is visszaellenőrizni
    // (GET /checkout/v2/transactions/{TransactionId}), és itt e-mailt küldeni.
    await markOrderPaid(d.MerchantTrns, {
      transactionId: d.TransactionId,
      orderCode: String(d.OrderCode ?? ""),
      amount: d.Amount,
      paidAt: new Date().toISOString(),
    });
    console.info("[viva] sikeres fizetés:", d.MerchantTrns, d.TransactionId);
  }
  return NextResponse.json({ ok: true });
}
