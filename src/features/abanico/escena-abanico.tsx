"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import {
  CanvasTexture,
  DoubleSide,
  type Group,
  MathUtils,
  SRGBColorSpace,
  TextureLoader,
} from "three";
import { crearAro, crearCanto, crearCara } from "./geometria";

const TEXTURA = "/imagenes/abanicos/laberinto-tejido.webp";

/** Mismo corte que `md:` en Tailwind, donde la frase pasa al costado. */
const ANCHO_MD = 768;

/** Posturas del abanico a lo largo del recorrido (0 = arriba, 1 = final). */
const POSTURAS = [
  { en: 0, giro: -0.16, inclina: 0.04, ladea: 0, zoom: 1, lado: 0 },
  { en: 0.34, giro: 0.95, inclina: 0.22, ladea: 0.08, zoom: 1.12, lado: 0.2 },
  { en: 0.62, giro: 3.5, inclina: -0.12, ladea: -0.05, zoom: 1.08, lado: 0 },
  { en: 1, giro: Math.PI * 2, inclina: 0, ladea: 0, zoom: 0.92, lado: 0.2 },
];

function posturaEn(p: number) {
  const i = Math.max(1, POSTURAS.findIndex((x) => x.en >= p));
  const a = POSTURAS[i - 1];
  const b = POSTURAS[i];
  const t = MathUtils.smoothstep(p, a.en, b.en);
  const mezcla = (k: Exclude<keyof typeof a, "en">) => MathUtils.lerp(a[k], b[k], t);
  return {
    giro: mezcla("giro"),
    inclina: mezcla("inclina"),
    ladea: mezcla("ladea"),
    zoom: mezcla("zoom"),
    lado: mezcla("lado"),
  };
}

function crearMadera() {
  const lienzo = document.createElement("canvas");
  lienzo.width = lienzo.height = 512;
  const c = lienzo.getContext("2d");
  if (c) {
    c.fillStyle = "#b9824f";
    c.fillRect(0, 0, 512, 512);
    // Semilla fija: la veta es la misma en cada visita.
    let s = 7;
    const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 900; i++) {
      const x = azar() * 512;
      const y = azar() * 512;
      c.fillStyle = azar() > 0.45 ? "rgba(92,52,24,.13)" : "rgba(236,184,128,.13)";
      c.fillRect(x, y, 1 + azar() * 2, 30 + azar() * 130);
    }
  }
  const t = new CanvasTexture(lienzo);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Abanico({ progreso, alEstarListo }: PropsEscena) {
  const grupo = useRef<Group>(null);
  const suave = useRef(0);
  const { viewport, size, gl } = useThree();
  const cargada = useLoader(TextureLoader, TEXTURA);
  const piezas = useMemo(() => {
    const tejido = cargada.clone();
    tejido.colorSpace = SRGBColorSpace;
    tejido.anisotropy = gl.capabilities.getMaxAnisotropy();
    return {
      tejido,
      madera: crearMadera(),
      frente: crearCara(1),
      dorso: crearCara(-1),
      canto: crearCanto(),
      aro: crearAro(),
    };
  }, [cargada, gl]);

  useEffect(() => () => Object.values(piezas).forEach((x) => x.dispose()), [piezas]);
  useEffect(() => alEstarListo(), [alEstarListo]);

  useFrame(({ clock, pointer }, dt) => {
    const g = grupo.current;
    if (!g) return;
    suave.current = MathUtils.damp(suave.current, progreso.current, 7, Math.min(dt, 0.1));
    const p = posturaEn(suave.current);
    const t = clock.elapsedTime;
    // Vaivén, como cuando alguien se abanica sin prisa.
    g.rotation.set(
      p.inclina - pointer.y * 0.06,
      p.giro + Math.sin(t * 0.9) * 0.09 + pointer.x * 0.1,
      p.ladea + Math.sin(t * 0.9) * 0.012,
    );
    const base = Math.min(viewport.width / 3.2, viewport.height / 2.95, 1.45);
    g.scale.setScalar(base * p.zoom);
    // En pantallas anchas baja un poco para que se lea el nombre, y se corre a
    // la derecha para dejarle sitio a la frase.
    const ancha = size.width >= ANCHO_MD;
    g.position.y = base * (ancha ? 0.3 : 0.48);
    g.position.x = ancha ? p.lado * viewport.width : 0;
  });

  const cara = {
    map: piezas.tejido,
    bumpMap: piezas.tejido,
    bumpScale: 1.3,
    alphaTest: 0.5,
    // Suaviza el borde recortado; sin esto se ve dentado.
    alphaToCoverage: true,
    side: DoubleSide,
  };
  return (
    <group ref={grupo}>
      <mesh geometry={piezas.frente}>
        {/* Mate a propósito: el brillo agrisaba las hebras oscuras. */}
        <meshLambertMaterial {...cara} />
      </mesh>
      <mesh geometry={piezas.dorso}>
        <meshLambertMaterial {...cara} />
      </mesh>
      <mesh geometry={piezas.canto}>
        <meshStandardMaterial color="#8f6c34" roughness={0.9} side={DoubleSide} />
      </mesh>
      <mesh geometry={piezas.aro}>
        <meshStandardMaterial map={piezas.madera} roughness={0.42} />
      </mesh>
    </group>
  );
}

type PropsEscena = {
  /** Avance del scroll dentro de la portada, de 0 a 1. */
  progreso: RefObject<number>;
  alEstarListo: () => void;
  activa?: boolean;
};

export default function EscenaAbanico({ activa = true, ...props }: PropsEscena) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 2]}
      flat
      camera={{ position: [0, 0, 7], fov: 28 }}
      frameloop={activa ? "always" : "never"}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: "pan-y" }}
    >
      {/* Luz de estudio: cálida desde arriba, relleno suave al otro lado y dos
          contraluces que dibujan el borde cuando el abanico gira. */}
      <hemisphereLight args={["#fff4e2", "#a8604c", 1.9]} />
      <directionalLight position={[-2.5, 4.5, 5]} intensity={2.9} color="#fff0d8" />
      <directionalLight position={[4, 1.5, 5]} intensity={0.8} color="#ffe3cf" />
      <directionalLight position={[4, 2, -5]} intensity={2.4} color="#ffe0b8" />
      <directionalLight position={[-4, 2, -5]} intensity={1.6} color="#ffe0b8" />
      <Abanico {...props} />
    </Canvas>
  );
}
