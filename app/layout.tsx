import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://csodaüzenetek.hu"),
  title: "Csodaüzenetek – személyre szóló videóüzenet a Mikulástól",
  description:
    "Személyre szóló karácsonyi videóüzenet a Mikulástól, a Jézuskától vagy az Angyalkától — a gyermeked nevével, fényképével és a saját kis történetével. 24 órán belül e-mailben.",
  openGraph: {
    title: "Csodaüzenetek – amikor a Mikulás a nevén szólítja",
    description: "Személyre szóló videóüzenet a gyermekednek, a nevével és a fényképével. 24 órán belül kész.",
    locale: "hu_HU",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2c0910",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hu" className={`${playfair.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen overflow-x-clip">{children}</body>
    </html>
  );
}
