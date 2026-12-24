"use client";

import { useState } from "react";
import { useMovimientoReducido } from "@/lib/use-media-query";
import { Fila } from "./fila";
import { materia, tejido } from "./fotos";

const conCredito = [...materia, ...tejido].filter((f) => f.credito);

export function Proceso() {
  const [pausada, setPausada] = useState(false);
  const quieta = useMovimientoReducido();

  return (
    <section id="proceso" className="bg-cafe pt-20 pb-10 text-crudo sm:pt-28">
      <div className="mx-auto max-w-3xl px-5 pb-14 text-center sm:pb-20">
        <h2 className="font-titulo text-[clamp(2.2rem,5.4vw,4rem)] leading-[1.05] text-balance">
          De la palma a tu mano
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          La paja toquilla nace de una palma: la iraca. Sus hojas se abren en hebras, se
          tiñen y se tejen a mano. En Sandoná lo hacen mujeres que llevan el oficio en los
          dedos, y por eso ningún abanico sale igual a otro.
        </p>
      </div>

      <div className="grid gap-3">
        <Fila fotos={materia} pausada={pausada} quieta={quieta} />
        <Fila fotos={tejido} haciaLaDerecha pausada={pausada} quieta={quieta} />
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-8 gap-y-2 px-5 sm:px-8">
        <details className="max-w-xl text-sm">
          <summary className="flex min-h-11 cursor-pointer items-center underline underline-offset-4">
            Créditos de las fotos
          </summary>
          <p className="pb-2">
            Algunas fotos son provisionales y no muestran nuestro taller. Se recortaron y
            comprimieron.
          </p>
          <ul className="grid gap-1">
            {conCredito.map(({ archivo, pie, credito }) => (
              <li key={archivo}>
                <a className="underline underline-offset-2" href={credito?.enlace}>{pie}</a>
                {`: ${credito?.autor}, ${credito?.licencia}`}
              </li>
            ))}
          </ul>
        </details>
        {!quieta && (
          <button
            type="button"
            onClick={() => setPausada((p) => !p)}
            className="min-h-11 cursor-pointer rounded-full border border-crudo/50 px-5 text-sm font-semibold hover:bg-crudo hover:text-cafe"
          >
            {pausada ? "Reanudar fotos" : "Pausar fotos"}
          </button>
        )}
      </div>
    </section>
  );
}
