import { marca } from "@/lib/marca";

export function PieDePagina() {
  return (
    <footer className="flex flex-wrap items-end justify-between gap-4 bg-mostaza px-5 py-10 sm:px-8">
      <p className="font-titulo text-3xl">{marca.nombre}</p>
      <p>Hecho a mano en Sandoná, Nariño, Colombia</p>
    </footer>
  );
}
