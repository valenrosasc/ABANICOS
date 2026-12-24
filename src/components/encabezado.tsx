import { marca } from "@/lib/marca";
import { Logo } from "./logo";

export function Encabezado() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8">
      <a href="#inicio" aria-label={`${marca.nombre}, inicio`} className="flex min-h-11 items-center text-paja">
        <Logo className="w-16 sm:w-20" />
      </a>
      <nav aria-label="Principal">
        <a href="#proceso" className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
          De la palma a tu mano
        </a>
      </nav>
    </header>
  );
}
