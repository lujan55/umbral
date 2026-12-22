import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Umbral — Light & sound festival", template: "%s · Umbral" },
  description: "Umbral is a fictional three-night festival of light and sound in a former sugar mill. A design and development showcase.",
  openGraph: { siteName: "Umbral", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
