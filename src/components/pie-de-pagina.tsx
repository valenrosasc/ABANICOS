import { marca } from "@/lib/marca";
import { Logo } from "./logo";

export function PieDePagina() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-6 bg-paja px-5 py-12 text-vino sm:px-8">
      <div className="flex items-center gap-5">
        <Logo className="w-28 shrink-0 sm:w-36" />
        <p className="max-w-[4.6em] font-titulo text-4xl leading-[0.95] sm:text-5xl">{marca.nombre}</p>
      </div>
      <p className="text-cafe">Hecho a mano en Sandoná, Nariño, Colombia</p>
    </footer>
  );
}
