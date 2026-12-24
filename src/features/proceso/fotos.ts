export type Foto = {
  archivo: string;
  ancho: number;
  alto: number;
  pie: string;
  /** Solo en fotos de terceros: son provisionales y su licencia pide citar al autor. */
  credito?: { autor: string; licencia: string; enlace: string };
};

const BY = "CC BY 2.0";
const BY_SA = "CC BY-SA 2.0";

/** Fila de arriba: de la planta a la hebra. */
export const materia: Foto[] = [
  {
    archivo: "hoja", ancho: 1024, alto: 768, pie: "La palma de iraca",
    credito: { autor: "Starr Environmental", licencia: BY, enlace: "https://www.flickr.com/photos/starr-environmental/25108597366/" },
  },
  {
    archivo: "hebra", ancho: 1024, alto: 683, pie: "La hoja, vuelta hebra",
    credito: { autor: "Padmanaba01", licencia: BY_SA, enlace: "https://flic.kr/p/mT3Fvg" },
  },
  {
    archivo: "tallos", ancho: 768, alto: 1024, pie: "Los tallos de la iraca",
    credito: { autor: "Starr Environmental", licencia: BY, enlace: "https://www.flickr.com/photos/starr-environmental/25108600576/" },
  },
  {
    archivo: "flor", ancho: 683, alto: 1024, pie: "La iraca en flor",
    credito: { autor: "Rob Stoeltje", licencia: BY, enlace: "https://flic.kr/p/dRHN6M" },
  },
];

/** Fila de abajo: de la hebra al abanico. */
export const tejido: Foto[] = [
  {
    archivo: "tejido", ancho: 1024, alto: 683, pie: "El tejido, a mano",
    credito: { autor: "Padmanaba01", licencia: BY_SA, enlace: "https://flic.kr/p/mT5n6C" },
  },
  { archivo: "detalle-azulejo", ancho: 760, alto: 560, pie: "Los colores se cruzan" },
  { archivo: "detalle-loro", ancho: 620, alto: 620, pie: "El tejido se cose al aro" },
  { archivo: "detalle-laberinto", ancho: 760, alto: 560, pie: "Cada dibujo sale distinto" },
  { archivo: "detalle-mandarina", ancho: 700, alto: 620, pie: "El abanico terminado" },
];
