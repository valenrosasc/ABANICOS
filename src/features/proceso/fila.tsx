import Image from "next/image";
import type { Foto } from "./fotos";

type Props = { fotos: Foto[]; haciaLaDerecha?: boolean; pausada: boolean; quieta: boolean };

/** Fila que se desliza sin fin: las fotos van dos veces y la pista avanza media vuelta. */
export function Fila({ fotos, haciaLaDerecha = false, pausada, quieta }: Props) {
  const vueltas = quieta ? [0] : [0, 1];
  return (
    <div
      className={quieta ? "overflow-x-auto" : "overflow-hidden"}
      {...(quieta && { tabIndex: 0, role: "region", "aria-label": "Fotos del proceso" })}
    >
      <div
        className="flex w-max"
        style={
          quieta
            ? undefined
            : {
                animation: `deslizar ${fotos.length * 14}s linear infinite ${haciaLaDerecha ? "reverse" : ""}`,
                animationPlayState: pausada ? "paused" : "running",
              }
        }
      >
        {vueltas.map((v) => (
          <ul key={v} aria-hidden={v === 1 || undefined} className="flex">
            {fotos.map((f) => (
              <li key={f.archivo} className="pr-3">
                <figure className="relative h-[clamp(210px,42svh,440px)] overflow-hidden" style={{ aspectRatio: Math.max(f.ancho / f.alto, 0.95) }}>
                  <Image
                    src={`/imagenes/proceso/${f.archivo}.webp`}
                    alt={v === 0 ? f.pie : ""}
                    fill
                    sizes="(max-width: 640px) 80vw, 45vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-monte/85 to-transparent px-4 pt-12 pb-3 text-base font-medium text-paja sm:text-lg">
                    {f.pie}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
