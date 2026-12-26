export type Foto = {
  archivo: string;
  /** Describe la foto para quien no puede verla. */
  pie: string;
  /** Solo en fotos de terceros: son provisionales y su licencia pide citar al autor. */
  credito?: { autor: string; licencia: string; enlace: string };
};

const BY = "CC BY 2.0";
const BY_SA = "CC BY-SA 2.0";

/** Tres fotos por fila. Arriba: de la planta a la hebra. */
export const materia: Foto[] = [
  {
    archivo: "hoja", pie: "La palma de iraca",
    credito: { autor: "Starr Environmental", licencia: BY, enlace: "https://www.flickr.com/photos/starr-environmental/25108597366/" },
  },
  {
    archivo: "hebra", pie: "La hoja, vuelta hebra",
    credito: { autor: "Padmanaba01", licencia: BY_SA, enlace: "https://flic.kr/p/mT3Fvg" },
  },
  {
    archivo: "tallos", pie: "Los tallos de la iraca",
    credito: { autor: "Starr Environmental", licencia: BY, enlace: "https://www.flickr.com/photos/starr-environmental/25108600576/" },
  },
];

/** Abajo: de la hebra al abanico. */
export const tejido: Foto[] = [
  {
    archivo: "tejido", pie: "El tejido, a mano",
    credito: { autor: "Padmanaba01", licencia: BY_SA, enlace: "https://flic.kr/p/mT5n6C" },
  },
  { archivo: "detalle-azulejo", pie: "Los colores se cruzan" },
  { archivo: "detalle-laberinto", pie: "Cada dibujo sale distinto" },
];
