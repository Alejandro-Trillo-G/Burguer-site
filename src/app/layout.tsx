import type { Metadata, Viewport } from "next";
import { Manrope, Oswald } from "next/font/google";

import { STORE } from "@/config/store";

import "./globals.css";

const display = Oswald({ subsets: ["latin"], variable: "--font-oswald" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const title = `${STORE.fullName} em ${STORE.city}`;
const description = `Peça online na ${STORE.fullName}: monte seu hambúrguer e envie o pedido pelo WhatsApp.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#3b0c19" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
