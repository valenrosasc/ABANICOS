import {
  BufferGeometry,
  Float32BufferAttribute,
  LatheGeometry,
  PlaneGeometry,
  Vector2,
} from "three";

/**
 * Medidas sacadas de la foto del abanico, ya enderezada. El centro del aro es
 * el origen de la escena. Si cambia el abanico, cambian RECORTE y CONTORNO.
 */
const RECORTE = { x: -1.3588, y: 0.2155, ancho: 2.8699, alto: 1.8041 };
const GROSOR_ARO = 0.075;

/** Contorno del tejido, de la punta izquierda a la derecha. */
const CONTORNO: [number, number][] = [
  [-0.489, 0.07], [-0.625, 0.131], [-0.791, 0.179], [-0.993, 0.192], [-1.169, 0.184],
  [-1.31, 0.164], [-1.333, 0.022], [-1.328, -0.154], [-1.29, -0.364], [-1.252, -0.574],
  [-1.196, -0.758], [-1.109, -0.933], [-0.972, -1.072], [-0.849, -1.209], [-0.696, -1.337],
  [-0.537, -1.436], [-0.346, -1.512], [-0.15, -1.559], [0.053, -1.564], [0.258, -1.555],
  [0.44, -1.513], [0.627, -1.442], [0.785, -1.366], [0.948, -1.263], [1.085, -1.14],
  [1.208, -1.015], [1.321, -0.859], [1.411, -0.67], [1.472, -0.447], [1.487, -0.217],
  [1.483, -0.012], [1.478, 0.163], [1.365, 0.182], [1.185, 0.154], [1.003, 0.112],
  [0.822, 0.075], [0.668, 0.022], [0.537, 0.024],
];

/** Leve comba del tejido: plano junto al aro y curvo hacia las puntas. */
const comba = (x: number, y: number) => 0.085 * x * x - 0.03 * y * y;

/** Media separación entre las dos caras; se cierra al alejarse del aro. */
const separacion = (x: number, y: number) => {
  const r = Math.hypot(x, y);
  const t = Math.min(1, Math.max(0, (r - 0.47) / 0.35));
  return GROSOR_ARO + 0.008 - (GROSOR_ARO - 0.008) * t * t * (3 - 2 * t);
};

export function crearCara(lado: 1 | -1) {
  const { ancho, alto } = RECORTE;
  const g = new PlaneGeometry(ancho, alto, 90, 50);
  g.translate(RECORTE.x + ancho / 2, RECORTE.y - alto / 2, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const peso = Math.min(1, Math.max(0, Math.hypot(x, y) - 0.47));
    p.setZ(i, comba(x, y) * peso + lado * separacion(x, y));
  }
  g.computeVertexNormals();
  return g;
}

/** Tira que une las dos caras para que el canto no se vea hueco. */
export function crearCanto() {
  const posiciones: number[] = [];
  const indices: number[] = [];
  CONTORNO.forEach(([px, py], i) => {
    const x = px * 0.994;
    const y = py * 0.994;
    const peso = Math.min(1, Math.max(0, Math.hypot(x, y) - 0.47));
    const z = comba(x, y) * peso;
    const s = separacion(x, y);
    posiciones.push(x, y, z + s, x, y, z - s);
    if (i > 0) {
      const a = (i - 1) * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(posiciones, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/** Aro de madera con cantos suaves. */
export function crearAro() {
  const dentro = 0.292;
  const fuera = 0.474;
  const h = GROSOR_ARO;
  const c = 0.018;
  const perfil = [
    [dentro, -h + c], [dentro + c, -h], [fuera - c, -h], [fuera, -h + c],
    [fuera, h - c], [fuera - c, h], [dentro + c, h], [dentro, h - c],
    [dentro, -h + c],
  ].map(([x, y]) => new Vector2(x, y));
  const g = new LatheGeometry(perfil, 96);
  g.rotateX(Math.PI / 2);
  // Veta recta: la textura se proyecta de frente en lugar de girar con el aro.
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + 0.5, p.getY(i) + 0.5);
  return g;
}
