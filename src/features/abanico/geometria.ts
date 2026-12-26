import {
  BufferGeometry,
  Float32BufferAttribute,
  LatheGeometry,
  PlaneGeometry,
  Vector2,
} from "three";

/**
 * Medidas sacadas de la foto del abanico, enderezada y con las dos puntas parejas. El centro del aro es
 * el origen de la escena. Si cambia el abanico, cambian RECORTE y CONTORNO.
 */
const RECORTE = { x: -1.4222, y: 0.1906, ancho: 2.8443, alto: 1.7681 };
const GROSOR_ARO = 0.075;

/** Contorno del tejido, de la punta izquierda a la derecha. */
const CONTORNO: [number, number][] = [
  [-0.513, 0.047], [-0.636, 0.077], [-0.761, 0.106], [-0.886, 0.132], [-1.012, 0.152],
  [-1.139, 0.164], [-1.259, 0.162], [-1.348, 0.134], [-1.390, 0.074], [-1.400, -0.005],
  [-1.401, -0.089], [-1.398, -0.173], [-1.391, -0.257], [-1.382, -0.341], [-1.368, -0.424],
  [-1.352, -0.506], [-1.331, -0.587], [-1.305, -0.667], [-1.274, -0.745], [-1.238, -0.820],
  [-1.196, -0.891], [-1.148, -0.960], [-1.096, -1.025], [-1.040, -1.088], [-0.981, -1.148],
  [-0.919, -1.205], [-0.855, -1.258], [-0.787, -1.308], [-0.717, -1.354], [-0.644, -1.395],
  [-0.569, -1.433], [-0.492, -1.465], [-0.413, -1.493], [-0.332, -1.516], [-0.250, -1.533],
  [-0.167, -1.546], [-0.084, -1.553], [0.000, -1.555], [0.084, -1.553], [0.167, -1.546],
  [0.250, -1.533], [0.332, -1.516], [0.413, -1.493], [0.492, -1.465], [0.569, -1.433],
  [0.644, -1.395], [0.717, -1.354], [0.787, -1.308], [0.855, -1.258], [0.919, -1.205],
  [0.981, -1.148], [1.040, -1.088], [1.096, -1.025], [1.148, -0.960], [1.196, -0.891],
  [1.238, -0.820], [1.274, -0.745], [1.305, -0.667], [1.331, -0.587], [1.352, -0.506],
  [1.368, -0.424], [1.382, -0.341], [1.391, -0.257], [1.398, -0.173], [1.401, -0.089],
  [1.400, -0.005], [1.390, 0.074], [1.348, 0.134], [1.259, 0.162], [1.139, 0.164],
  [1.012, 0.152], [0.886, 0.132], [0.761, 0.106], [0.636, 0.077], [0.513, 0.047],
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
