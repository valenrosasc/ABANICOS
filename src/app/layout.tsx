import type { Metadata } from "next";
import { Figtree, Yeseva_One } from "next/font/google";
import { marca } from "@/lib/marca";
import "./globals.css";

const titulo = Yeseva_One({
  weight: "400",
  variable: "--fuente-titulo",
  subsets: ["latin", "latin-ext"],
});
const texto = Figtree({ variable: "--fuente-texto", subsets: ["latin"] });

export const metadata: Metadata = {
  title: marca.nombre,
  description: marca.descripcion,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${titulo.variable} ${texto.variable}`}>
      <body className="font-texto antialiased">{children}</body>
    </html>
  );
}
