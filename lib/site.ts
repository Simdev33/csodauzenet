// Az oldal teljes tartalma egy helyen. Árakat, szövegeket itt érdemes módosítani.

export const SITE = {
  name: "Csodaüzenetek",
  domain: "csodaüzenetek.hu",
  email: "hello@csodauzenetek.hu", // TODO: valós kapcsolattartási cím
  christmasDeadline: "december 22.",
  christmasDeadlineIg: "december 22-ig",
};

/** Unsplash-fotók (ingyenes Unsplash-licenc). Később érdemes saját, egyedi képekre cserélni. */
export const PHOTOS = {
  heroBg: "photo-1765896938903-3c2acddfeb0d", // sötét, meleg fényű karácsonyfa
  heroGirl: "photo-1703155579778-c654b966f198", // kislány a feldíszített fa előtt
  santaSmile: "photo-1765769168786-32dafa6d0970", // mosolygó Mikulás közelről
  santaTree: "photo-1511600173735-a896042389cf", // Mikulás a kivilágított fa mellett
  santaLetter: "photo-1794208138378-65f3634246eb", // Mikulás levelet olvas az írógépnél
  santaGift: "photo-1794208248235-24aa79dcd64a", // Mikulás ajándékot tesz le
  kidWriting: "photo-1794208248764-5ac28faf4c5b", // kisfiú levelet ír
  kidsFireplace: "photo-1606916693216-69bd7e1cf2fa", // testvérek a kandalló előtt
  familyReading: "photo-1794208248706-b7c6e613d473", // család a fa alatt
  livingRoom: "photo-1640101128550-cfb12d3d1f43", // kandallós nappali, fa, zoknik
  candles: "photo-1763290808558-921cf9257bf2", // adventi gyertyák
  goldStar: "photo-1766046940281-5515bdf766a8", // arany csillag a fán
  angel: "photo-1734511480900-cf76886516a4", // üvegangyal a fán
  birthday: "photo-1516668557604-c8e814fdb184", // kislány elfújja a szülinapi gyertyákat
  easter: "photo-1680703216910-76c6331b235f", // húsvéti kosár nyuszival
  bokeh: "photo-1766734205359-80f011ba6c80", // elmosott, aranyló fények
} as const;

export const photoUrl = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type CharacterId = "mikulas" | "jezuska" | "angyalka" | "szulinap" | "nyuszi" | "egyedi";

export type Character = {
  id: CharacterId;
  name: string;
  /** a kártyán: kinek / mikor */
  occasion: string;
  blurb: string;
  photo: string;
  /** a minta-lejátszó háttérképe, ha más, mint a kártyáé */
  poster?: string;
  /** a minta első mondata; {nev} helyére kerül a gyermek neve */
  greeting: string;
  lines: string[];
  signature: string;
};

export const CHARACTERS: Character[] = [
  {
    id: "mikulas",
    name: "Mikulás",
    occasion: "December 6. vagy szenteste",
    blurb: "Kinyitja a nagy könyvét, és felolvassa, mennyi mindenre lehet büszke idén a gyermeked.",
    photo: PHOTOS.santaSmile,
    poster: PHOTOS.santaTree,
    greeting: "Ho-ho-hó! Szia, {nev}!",
    lines: [
      "Itt ülök a műhelyemben, és éppen rólad olvasok a nagy könyvemben.",
      "Azt írják, idén nagyon ügyes és nagyon bátor voltál.",
      "A rénszarvasaim már alig várják, hogy meglátogassanak.",
      "Büszke vagyok rád, {nev}. Boldog karácsonyt!",
    ],
    signature: "a Mikulás",
  },
  {
    id: "jezuska",
    name: "Jézuska",
    occasion: "Szenteste",
    blurb: "Halk, meleg szavak szenteste előtt — arról, hogy a szeretet a legszebb ajándék a fa alatt.",
    photo: PHOTOS.candles,
    greeting: "Kedves {nev}, ma este rád gondolok.",
    lines: [
      "Láttam, milyen szeretettel vagy a családoddal.",
      "A csillagok elmesélték, mennyit nőttél idén.",
      "Ma este egy kis meglepetés vár rád a fa alatt.",
      "Áldott, békés karácsonyt kívánok neked, {nev}!",
    ],
    signature: "a Jézuska",
  },
  {
    id: "angyalka",
    name: "Angyalka",
    occasion: "Karácsony, keresztelő, bármikor",
    blurb: "Csillagporos szárnyakkal érkezik, és elsuttogja, hogy mindig vigyáz rá.",
    photo: PHOTOS.angel,
    greeting: "Szia, {nev}! Az angyalkád vagyok.",
    lines: [
      "Mindig ott repülök melletted, akkor is, ha nem látsz.",
      "Láttam, milyen kedves voltál a minap.",
      "Hoztam neked egy marék csillagport. Pszt, ez titok!",
      "Vigyázok rád, {nev}. Szép álmokat!",
    ],
    signature: "az Angyalkád",
  },
  {
    id: "szulinap",
    name: "Születésnapi köszöntő",
    occasion: "Születésnap, névnap",
    blurb: "Gyertyafény, torta és egy köszöntő, amiben minden a kis ünnepeltről szól.",
    photo: PHOTOS.birthday,
    greeting: "Boldog születésnapot, {nev}!",
    lines: [
      "Hallottam, hogy ma egy évvel nagyobb lettél!",
      "Mindenki tudja, milyen ügyes és vidám vagy.",
      "Fújd el a gyertyákat, és kívánj valami nagyon szépet.",
      "Isten éltessen sokáig, {nev}!",
    ],
    signature: "a születésnapi meglepetés",
  },
  {
    id: "nyuszi",
    name: "Húsvéti Nyuszi",
    occasion: "Húsvét",
    blurb: "Festett tojások, elrejtett ajándék és egy kis kincskeresés a kertben.",
    photo: PHOTOS.easter,
    greeting: "Hopp-hopp! Szia, {nev}!",
    lines: [
      "Egész éjjel tojásokat festettem, csupa szín a mancsom.",
      "Elrejtettem neked valamit a kertben…",
      "Kövesd a nyomokat, és megtalálod!",
      "Boldog húsvétot, {nev}!",
    ],
    signature: "a Húsvéti Nyuszi",
  },
  {
    id: "egyedi",
    name: "Te döntöd el",
    occasion: "Bármilyen alkalom",
    blurb: "Első iskolanap, kistestvér érkezése, gyógyulj meg hamar? Írd meg, kitől és miről szóljon.",
    photo: PHOTOS.bokeh,
    greeting: "Szia, {nev}! Ez az üzenet csak neked szól.",
    lines: [
      "Egy egészen különleges vendég érkezett hozzád.",
      "Tudja a nevedet, és tudja, mit szeretsz a legjobban.",
      "Készen állsz a csodára?",
    ],
    signature: "a titokzatos vendéged",
  },
];

export const characterById = (id: CharacterId) => CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];

export type PackageId = "kis" | "nagy" | "testver";

export type Package = {
  id: PackageId;
  name: string;
  price: number;
  tagline: string;
  length: string;
  features: string[];
  popular?: boolean;
  maxChildren: number;
};

// TODO: az árak kiindulási javaslatok — itt állíthatók.
export const PACKAGES: Package[] = [
  {
    id: "kis",
    name: "Alap",
    price: 4990,
    tagline: "Rövid, szívmelengető üdvözlet",
    length: "kb. 1 perc",
    maxChildren: 1,
    features: ["Nevén szólítja a gyermeket", "Egy dicséret és egy kívánság", "Fénykép a videóban", "Online megnézhető link"],
  },
  {
    id: "nagy",
    name: "Prémium",
    price: 7990,
    tagline: "Igazi kis karácsonyi mese",
    length: "kb. 2–3 perc",
    maxChildren: 1,
    popular: true,
    features: [
      "Többször a nevén szólítja",
      "Dicséretek, büszkeségek, kedvencek",
      "Fénykép a varázskönyvben (2×)",
      "Egy kedves tanács a jövő évre",
      "Letölthető Full HD videó",
    ],
  },
  {
    id: "testver",
    name: "Testvér",
    price: 11990,
    tagline: "Egy videó, több boldog gyermek",
    length: "kb. 3–4 perc",
    maxChildren: 3,
    features: [
      "Akár 3 gyermek egy videóban",
      "Mindenkit külön megszólít",
      "Mindenkinek saját dicséret",
      "Fényképek a videóban",
      "Letölthető Full HD videó",
    ],
  },
];

export const packageById = (id: PackageId) => PACKAGES.find((p) => p.id === id) ?? PACKAGES[1];

export const EXPRESS_PRICE = 1990;

export const PRAISE_CHIPS = ["kedves", "segítőkész", "bátor", "okos", "vicces", "szorgalmas", "türelmes", "jó testvér", "jó barát", "kreatív"];

export const PROUD_CHIPS = [
  "megtanult biciklizni",
  "megtanult úszni",
  "megtanult olvasni",
  "elkezdte az ovit",
  "elkezdte az iskolát",
  "segít otthon",
  "egyedül alszik",
  "szépen rajzol",
  "ügyes a sportban",
  "jól tanul",
];

export const LOVE_CHIPS = ["dínók", "autók", "lovak", "foci", "rajzolás", "Lego", "mesék", "állatok", "tánc", "zene", "hercegnők", "űr és bolygók"];

export const IMPROVE_CHIPS = [
  "játékok elpakolása",
  "osztozkodás",
  "korai lefekvés",
  "zöldségevés",
  "fogmosás",
  "testvérrel békesség",
  "kevesebb tablet",
];

export const STEPS = [
  {
    title: "Elmeséled, kiről szól",
    text: "Pár kattintás: a neve, a kora, mire büszke idén és mit szeret. Nagyjából két perc az egész.",
    photo: PHOTOS.kidWriting,
  },
  {
    title: "Mi elkészítjük",
    text: "A Mikulás „megkapja a levelet”, mi pedig 24 órán belül elkészítjük, és kézzel átnézzük a videót.",
    photo: PHOTOS.santaLetter,
  },
  {
    title: "Együtt nézitek meg",
    text: "E-mailben érkezik a link. Tévén, telefonon vagy tableten — és ott leszel, amikor felragyog az arca.",
    photo: PHOTOS.kidsFireplace,
  },
];

export const FEATURES = [
  { title: "A nevén szólítja", text: "Nem „kedves gyermek”, hanem Bence, Lili vagy Bogyó — ahogy otthon hívjátok.", icon: "voice" },
  { title: "Ott a fényképe", text: "A gyermeked fotója megjelenik a Mikulás varázskönyvében.", icon: "photo" },
  { title: "Tudja, mire büszke", text: "Megdicséri a biciklizést, az első betűket, a jó testvérséget — amit megírsz.", icon: "star" },
  { title: "Kedvesen terel", text: "Ha szeretnéd, finoman biztat is: pakoljon el, egyen zöldséget, aludjon időben.", icon: "heart" },
  { title: "Ember nézi át", text: "Minden videót elküldés előtt végignézünk, hogy tényleg tökéletes legyen.", icon: "eye" },
  { title: "Biztonságban az adat", text: "A fotókat és adatokat csak a videóhoz használjuk, utána töröljük.", icon: "lock" },
] as const;

export const FAQ = [
  {
    q: "Mennyi idő alatt készül el a videó?",
    a: "Általában 24 órán belül megérkezik e-mailben. Ha sietős, válaszd az Expressz kiegészítőt, akkor 6 órán belül küldjük. Kérheted azt is, hogy egy adott napon érkezzen, például szenteste reggelén.",
  },
  {
    q: "Meddig rendelhetek karácsonyra?",
    a: `Karácsonyi videót ${SITE.christmasDeadline} éjfélig érdemes rendelni, hogy biztosan időben megérkezzen. Utána is igyekszünk, de a december végi rohamban nem tudjuk garantálni a határidőt.`,
  },
  {
    q: "Csak Mikulásos videót kérhetek?",
    a: "Dehogy! A Mikulás mellett nagyon kedvelt a Jézuska és az Angyalka, de készítünk születésnapi köszöntőt, húsvéti üzenetet, és bármit, amit kitalálsz — csak írd meg, kitől és miről szóljon.",
  },
  {
    q: "Kötelező fényképet feltölteni?",
    a: "Nem. Fotóval még varázslatosabb, de nélküle is teljes értékű, személyes videót kapsz.",
  },
  {
    q: "Mi történik a feltöltött adatokkal és fotókkal?",
    a: "Kizárólag a videó elkészítésére használjuk őket, harmadik félnek nem adjuk ki. A videó átadása után 30 nappal minden feltöltött anyagot törlünk.",
  },
  {
    q: "Mi van, ha valami nem stimmel a videóban?",
    a: "Írj nekünk! Ha mi hibáztunk (például rosszul ejtjük a nevet), ingyen újracsináljuk. A gyermeked mosolya a lényeg.",
  },
  {
    q: "Több gyermek is szerepelhet egy videóban?",
    a: "Igen, a Testvér csomagban akár három gyermeket is külön-külön megszólít a Mikulás, mindenkit a saját dicséretével.",
  },
  {
    q: "Hogyan fizethetek?",
    a: "Bankkártyával, Apple Pay-jel vagy Google Pay-jel, a Viva biztonságos fizetési oldalán. A kártyaadataidat mi nem látjuk és nem tároljuk.",
  },
  {
    q: "Meg tudom nézni tévén, vagy le tudom tölteni?",
    a: "Igen. A linket bármilyen eszközön megnyithatod, a Prémium és a Testvér csomagban pedig le is töltheted a videót, így évek múlva is elő tudjátok venni.",
  },
];

export const formatHuf = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft";
