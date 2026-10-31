"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Hook para blindar el gesto "Atrás" (swipe back o botón hardware) en modales y sub-vistas PWA.
 * Sincroniza la apertura de la sub-vista con el History Stack (`pushState` + `popstate`).
 *
 * - Si el usuario hace swipe back o pulsa el botón físico Atrás, se cierra la sub-vista
 *   sin abandonar la página actual ni saltar a otra pestaña del historial.
 * - Si el usuario pulsa el botón visual "< Volver", se consume la entrada del historial
 *   sin generar dobles saltos.
 */
export function useModalBackNavigation(
  isOpen: boolean,
  onClose: () => void,
  modalId: string
) {
  const isPushedRef = useRef(false);
  const closingProgrammaticallyRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isOpen) {
      // 1. Empujar estado al historial al abrir
      window.history.pushState({ modalId, timestamp: Date.now() }, "");
      isPushedRef.current = true;
      closingProgrammaticallyRef.current = false;

      // 2. Interceptar el evento 'popstate' (swipe back o botón atrás físico)
      const handlePopState = (event: PopStateEvent) => {
        if (isPushedRef.current) {
          isPushedRef.current = false;
          // El navegador ya retrocedió la entrada de historial por el gesto físico
          onClose();
        }
      };

      window.addEventListener("popstate", handlePopState);

      return () => {
        window.removeEventListener("popstate", handlePopState);
        // Si el componente se desmonta mientras la sub-vista sigue abierta y no fue por popstate
        if (isPushedRef.current && !closingProgrammaticallyRef.current) {
          isPushedRef.current = false;
          try {
            window.history.back();
          } catch {}
        }
      };
    } else {
      isPushedRef.current = false;
    }
  }, [isOpen, modalId, onClose]);

  // Manejador seguro para los botones visuales "< Volver" o "Cerrar"
  const handleClose = useCallback(() => {
    if (isPushedRef.current) {
      isPushedRef.current = false;
      closingProgrammaticallyRef.current = true;
      try {
        window.history.back();
      } catch {}
    }
    onClose();
  }, [onClose]);

  return { handleClose };
}

