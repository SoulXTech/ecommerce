import type { Metadata } from "next";
import { Gloock, Caveat, Karla } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FlyToCartLayer } from "@/components/motion/FlyToCartLayer";
import { LiquidWipe } from "@/components/motion/LiquidWipe";

const gloock = Gloock({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gloock",
  display: "swap",
});

const caveat = Caveat({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const karla = Karla({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-karla",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ember & Drift — Coffee & Hot Chocolate",
  description:
    "Beans, grounds, powders, pours and cans. Coffee and hot chocolate in every form, crafted for slow mornings and rainy evenings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${gloock.variable} ${caveat.variable} ${karla.variable}`}
    >
      <body className="bg-milk text-ink font-body overflow-x-clip min-h-screen">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] btn-morph bg-ink text-milk"
          >
            Skip to content
          </a>
          <LiquidWipe />
          <FlyToCartLayer />
          <SiteHeader />
          <main id="main-content" className="min-h-[60vh]">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
