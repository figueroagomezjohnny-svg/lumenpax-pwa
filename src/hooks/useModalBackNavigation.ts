"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Hook para blindar el gesto "Atrás" (swipe back o botón hardware) en modales y sub-vistas PWA.
 * Sincroniza la apertura de la sub-vista con el History Stack (`pushState` + `popstate`).
 *
 * - Si el usuario hace swipe back o pulsa el botón físico Atrás, se cierra la sub-vista
 *   sin abandonar la página actual ni saltar a otra pestaña del historial.
 * - Si el usuario navega a otra página o pulsa un enlace, NO ejecuta history.back()
 *   evitando que el navegador retroceda a un módulo anterior no deseado.
 */
export function useModalBackNavigation(
  isOpen: boolean,
  onClose: () => void,
  modalId: string
) {
  const isPushedRef = useRef(false);
  const initialPathRef = useRef<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    initialPathRef.current = window.location.pathname;

    if (isOpen) {
      if (!isPushedRef.current) {
        window.history.pushState({ modalId, timestamp: Date.now() }, "");
        isPushedRef.current = true;
      }

      // Interceptar popstate (gesto atrás o botón atrás físico)
      const handlePopState = () => {
        if (isPushedRef.current) {
          isPushedRef.current = false;
          onClose();
        }
      };

      window.addEventListener("popstate", handlePopState);

      return () => {
        window.removeEventListener("popstate", handlePopState);
        // Solo retrocedemos en el historial si seguimos en la misma ruta y el estado superior es exactamente nuestro modalId
        if (isPushedRef.current) {
          isPushedRef.current = false;
          if (
            window.location.pathname === initialPathRef.current &&
            window.history.state?.modalId === modalId
          ) {
            try {
              window.history.back();
            } catch {}
          }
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
      if (
        typeof window !== "undefined" &&
        window.location.pathname === initialPathRef.current &&
        window.history.state?.modalId === modalId
      ) {
        try {
          window.history.back();
        } catch {}
      }
    }
    onClose();
  }, [modalId, onClose]);

  return { handleClose };
}


