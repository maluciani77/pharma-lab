import type { Metadata } from "next";
import { Inter, Newsreader, Geist_Mono } from "next/font/google";
import "./globals.css";
import { empresa } from "@/lib/data/empresa";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

/**
 * Mientras el sitio sea una vista previa con datos de ejemplo, no se indexa.
 * Para la puesta en producción con los datos reales: NEXT_PUBLIC_INDEXABLE=true
 */
const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const metadata: Metadata = {
  title: {
    default: `${empresa.nombre} — ${empresa.claim}`,
    template: `%s · ${empresa.nombre}`,
  },
  description: empresa.descripcion,
  keywords: [
    "farmacia magistral",
    "laboratorio dermocosmético",
    "formulación magistral",
    "vademécum dermatológico",
    "materias primas cosméticas",
  ],
  robots: indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  openGraph: {
    title: `${empresa.nombre} — ${empresa.claim}`,
    description: empresa.descripcion,
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${newsreader.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
