"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { marca } from "@/lib/marca";
import { useMovimientoReducido } from "@/lib/use-media-query";
import { LimiteDeError } from "./limite-de-error";

const EscenaAbanico = dynamic(() => import("./escena-abanico"), { ssr: false });

const MOMENTOS = [
  { desde: 0.24, hasta: 0.5, texto: "Hebra por hebra, a mano." },
  { desde: 0.76, hasta: 1.01, texto: "Hay parecidos. Iguales, no." },
];

export function Portada() {
  const seccion = useRef<HTMLElement>(null);
  const progreso = useRef(0);
  const [momento, setMomento] = useState(-1);
  const [visible, setVisible] = useState(true);
  const [lista, setLista] = useState(false);
  const quieto = useMovimientoReducido();
  const alEstarListo = useCallback(() => setLista(true), []);

  useEffect(() => {
    const el = seccion.current;
    if (!el) return;
    const medir = () => {
      const recorrido = el.offsetHeight - window.innerHeight;
      const p = recorrido > 0 ? -el.getBoundingClientRect().top / recorrido : 0;
      progreso.current = Math.min(1, Math.max(0, p));
      setMomento(
        MOMENTOS.findIndex((m) => progreso.current >= m.desde && progreso.current < m.hasta),
      );
    };
    const observador = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    observador.observe(el);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => {
      observador.disconnect();
      window.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={seccion}
      className="relative h-[230vh] bg-vino motion-reduce:h-auto"
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-[radial-gradient(ellipse_60%_65%_at_50%_52%,#8a2a3a,var(--color-vino))]">
        <h1
          className={`absolute inset-x-0 top-[10svh] text-center font-titulo text-[25vw] leading-[0.92] sm:top-[13svh] sm:text-[14.4vw] sm:leading-none sm:whitespace-nowrap text-paja transition-opacity duration-500 ${momento >= 0 && !quieto ? "opacity-20" : ""}`}
        >
          {marca.nombre}
        </h1>

        <div className="absolute inset-x-0 top-[16svh] bottom-[14svh]">
          <Image
            src="/imagenes/abanicos/laberinto-recorte.webp"
            alt="Abanico de paja toquilla color paja con dibujos café oscuro y aro de madera"
            fill
            preload
            sizes="100vw"
            className={`object-contain transition-opacity duration-300 ${lista && !quieto ? "opacity-0" : ""}`}
          />
        </div>
        {!quieto && (
          <LimiteDeError>
            <div className="absolute inset-0">
              <EscenaAbanico progreso={progreso} alEstarListo={alEstarListo} activa={visible} />
            </div>
          </LimiteDeError>
        )}

        <p
          className={`absolute bottom-6 left-5 max-w-72 text-base leading-snug font-medium transition-opacity duration-300 sm:bottom-8 sm:left-8 sm:text-lg ${momento >= 0 && !quieto ? "opacity-0" : ""}`}
        >
          Abanicos de paja toquilla tejidos a mano en Sandoná, Nariño.
        </p>

        {!quieto &&
          MOMENTOS.map((m, i) => (
            <p
              key={m.texto}
              className={`absolute inset-x-5 bottom-10 text-center font-titulo text-[clamp(2.1rem,4.4vw,4.2rem)] leading-[1.08] text-balance md:inset-x-auto md:bottom-[18svh] md:left-[4vw] md:w-[27vw] md:text-left transition duration-500 ${momento === i ? "" : "translate-y-4 opacity-0"}`}
            >
              {m.texto}
            </p>
          ))}
      </div>
    </section>
  );
}
