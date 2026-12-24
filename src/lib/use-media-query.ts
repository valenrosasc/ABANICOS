import { useSyncExternalStore } from "react";

/** En el servidor responde `false` y se corrige al hidratar. */
export function useMediaQuery(consulta: string) {
  return useSyncExternalStore(
    (avisar) => {
      const mq = window.matchMedia(consulta);
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    () => window.matchMedia(consulta).matches,
    () => false,
  );
}

export const useMovimientoReducido = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");
