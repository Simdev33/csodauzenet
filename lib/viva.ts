// Viva (Viva Wallet) Smart Checkout — szerveroldali segédfüggvények.
// Leírás: https://developer.viva.com/smart-checkout/
//
// Szükséges környezeti változók (.env.local):
//   VIVA_ENV=demo | live
//   VIVA_CLIENT_ID=...          (Settings → API Access → Smart Checkout Credentials)
//   VIVA_CLIENT_SECRET=...
//   VIVA_SOURCE_CODE=...        (Sales → Online Payments → Websites/Apps — a forrás 4 jegyű kódja)
// Ha ezek hiányoznak, az oldal "demó módban" fut: a rendelés rögzül, de fizetés nélkül.

type VivaEnv = "demo" | "live";

const HOSTS: Record<VivaEnv, { accounts: string; api: string; checkout: string }> = {
  demo: {
    accounts: "https://demo-accounts.vivapayments.com",
    api: "https://demo-api.vivapayments.com",
    checkout: "https://demo.vivapayments.com",
  },
  live: {
    accounts: "https://accounts.vivapayments.com",
    api: "https://api.vivapayments.com",
    checkout: "https://www.vivapayments.com",
  },
};

export function vivaConfig() {
  const env: VivaEnv = process.env.VIVA_ENV === "live" ? "live" : "demo";
  const clientId = process.env.VIVA_CLIENT_ID;
  const clientSecret = process.env.VIVA_CLIENT_SECRET;
  const sourceCode = process.env.VIVA_SOURCE_CODE;
  if (!clientId || !clientSecret || !sourceCode) return null;
  return { env, clientId, clientSecret, sourceCode, hosts: HOSTS[env] };
}

type VivaConfig = NonNullable<ReturnType<typeof vivaConfig>>;

async function getToken(cfg: VivaConfig) {
  const res = await fetch(`${cfg.hosts.accounts}/connect/token`, {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${cfg.clientId}:${cfg.clientSecret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Viva token hiba: ${res.status} ${await res.text()}`);
  const json = (await res.json()) as { access_token: string };
  return json.access_token;
}

export async function createVivaOrder(
  cfg: VivaConfig,
  o: {
    amountHuf: number;
    orderId: string;
    customerTrns: string;
    merchantTrns: string;
    email: string;
    fullName: string;
    phone?: string;
    tags?: string[];
  },
) {
  const token = await getToken(cfg);
  const res = await fetch(`${cfg.hosts.api}/checkout/v2/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // A Viva az összeget a pénznem legkisebb egységében várja (HUF × 100).
      amount: Math.round(o.amountHuf * 100),
      customerTrns: o.customerTrns.slice(0, 2048),
      customer: {
        email: o.email,
        fullName: o.fullName,
        phone: o.phone || undefined,
        countryCode: "HU",
        requestLang: "hu-HU",
      },
      paymentTimeout: 1800,
      preauth: false,
      allowRecurring: false,
      maxInstallments: 0,
      paymentNotification: true,
      disableExactAmount: false,
      disableCash: true,
      disableWallet: false,
      sourceCode: cfg.sourceCode,
      merchantTrns: o.merchantTrns.slice(0, 2048),
      tags: o.tags,
    }),
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Viva rendelés hiba: ${res.status} ${text}`);
  // Az orderCode 16 jegyű szám — szövegként olvassuk ki, hogy ne veszítsen pontosságot.
  const m = text.match(/"orderCode"\s*:\s*"?(\d+)"?/);
  if (!m) throw new Error(`Viva válasz orderCode nélkül: ${text}`);
  const orderCode = m[1];
  return { orderCode, checkoutUrl: `${cfg.hosts.checkout}/web/checkout?ref=${orderCode}` };
}
