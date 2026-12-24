import {
  BufferGeometry,
  Float32BufferAttribute,
  LatheGeometry,
  PlaneGeometry,
  Vector2,
} from "three";

/**
 * Medidas tomadas de la foto original, en píxeles. El centro del aro es el
 * origen de la escena y cada unidad equivale a `ESCALA` píxeles.
 */
const ESCALA = 300;
const CENTRO = { x: 566, y: 187 };
const RECORTE = { x: 68, y: 180, ancho: 980, alto: 520 };
const GROSOR_ARO = 0.075;

/** Contorno del tejido, de la punta izquierda a la derecha. */
const CONTORNO: [number, number][] = [
  [395, 203], [300, 203], [200, 210], [150, 222], [80, 241], [78, 260],
  [88, 330], [98, 385], [120, 435], [150, 490], [190, 535], [240, 580],
  [300, 622], [360, 650], [420, 670], [480, 683], [540, 689], [600, 686],
  [660, 675], [720, 655], [780, 627], [840, 590], [890, 555], [930, 515],
  [965, 470], [985, 440], [1000, 400], [1012, 350], [1016, 320], [1035, 245],
  [1036, 232], [1000, 218], [940, 200], [890, 190], [800, 188], [735, 190],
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
  const ancho = RECORTE.ancho / ESCALA;
  const alto = RECORTE.alto / ESCALA;
  const g = new PlaneGeometry(ancho, alto, 90, 50);
  g.translate(
    (RECORTE.x - CENTRO.x) / ESCALA + ancho / 2,
    (CENTRO.y - RECORTE.y) / ESCALA - alto / 2,
    0,
  );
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
    const x = ((px - CENTRO.x) / ESCALA) * 0.997;
    const y = ((CENTRO.y - py) / ESCALA) * 0.997;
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
