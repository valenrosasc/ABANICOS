/** Fotos provisionales de terceros, en dominio público o con licencia que pide citar al autor. */
export type Foto = {
  archivo: string;
  /** Describe la foto para quien no puede verla. */
  pie: string;
  credito: { autor: string; licencia: string; enlace: string };
};

const BY = "CC BY 2.0";
const BY_SA = "CC BY-SA 2.0";

/** Tres fotos por fila. Arriba: la planta. */
export const materia: Foto[] = [
  {
    archivo: "hoja", pie: "La palma de iraca",
    credito: { autor: "Starr Environmental", licencia: BY, enlace: "https://www.flickr.com/photos/starr-environmental/25108597366/" },
  },
  {
    archivo: "espiga", pie: "La iraca en espiga",
    credito: { autor: "wlcutler", licencia: BY, enlace: "https://www.flickr.com/photos/wlcutler/12283160504/" },
  },
  {
    archivo: "tallos", pie: "Los tallos de la iraca",
    credito: { autor: "Starr Environmental", licencia: BY, enlace: "https://www.flickr.com/photos/starr-environmental/25108600576/" },
  },
];

/** Abajo: de la hoja al tejido. */
export const tejido: Foto[] = [
  {
    archivo: "abrir", pie: "Unas manos abren la hoja verde en hebras",
    credito: { autor: "Ministerio de Cultura y Patrimonio de Ecuador", licencia: "dominio público", enlace: "https://www.flickr.com/photos/culturaypatrimonioec/23121943514/" },
  },
  {
    archivo: "hebra", pie: "Las hebras secas, listas para tejer",
    credito: { autor: "Padmanaba01", licencia: BY_SA, enlace: "https://flic.kr/p/mT3Fvg" },
  },
  {
    archivo: "tejido", pie: "El tejido, a mano",
    credito: { autor: "Padmanaba01", licencia: BY_SA, enlace: "https://flic.kr/p/mT5n6C" },
  },
];
