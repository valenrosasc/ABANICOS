import { Encabezado } from "@/components/encabezado";
import { PieDePagina } from "@/components/pie-de-pagina";
import { Portada } from "@/features/abanico/portada";
import { Proceso } from "@/features/proceso/proceso";

export default function Inicio() {
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <Proceso />
      </main>
      <PieDePagina />
    </>
  );
}
