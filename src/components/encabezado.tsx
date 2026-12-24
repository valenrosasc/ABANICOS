import { marca } from "@/lib/marca";

export function Encabezado() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8">
      <a href="#inicio" aria-label={`${marca.nombre}, inicio`} className="grid size-11 place-items-center">
        <svg viewBox="0 0 40 28" className="w-10" aria-hidden="true">
          <path d="M1 9h11a8 8 0 0 0 16 0h11C38 20 30 27 20 27S2 20 1 9Z" fill="currentColor" />
          <circle cx="20" cy="8.5" r="5.7" fill="none" stroke="var(--color-coral)" strokeWidth="3" />
        </svg>
      </a>
      <nav aria-label="Principal">
        <a href="#proceso" className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
          De la palma a tu mano
        </a>
      </nav>
    </header>
  );
}
