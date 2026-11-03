/**
 * Utilidad de Bloqueo de Scroll No Destructivo (Anti-Desplazamientos Bruscos)
 * para PWA y Navegadores Móviles (iOS Safari / Android Chrome / Desktop).
 *
 * Preserva exactamente la posición `scrollY` del usuario durante la apertura
 * de modales, lectores inmersivos y hojas inferiores, y la restaura fielmente al cerrar,
 * eliminando por completo los saltos bruscos a la cabecera de la página (scrollY: 0).
 */
import { useEffect } from 'react';

let lockCount = 0;
let preservedScrollY = 0;

export function lockScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  if (lockCount === 0) {
    preservedScrollY = window.scrollY || document.documentElement.scrollTop || 0;

    // Fijar el cuerpo del documento en el offset visual exacto para prevenir rebotes
    document.body.style.position = 'fixed';
    document.body.style.top = `-${preservedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }
  lockCount++;
}

export function unlockScroll(restorePosition: boolean = true): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  lockCount = Math.max(0, lockCount - 1);

  if (lockCount === 0) {
    const targetY = preservedScrollY;

    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';

    if (restorePosition) {
      window.scrollTo({
        top: targetY,
        behavior: 'instant' as ScrollBehavior,
      });
    }
  }
}

/**
 * Hook de React para gestionar automáticamente el bloqueo seguro de scroll
 * mientras un modal, diálogo o lector inmersivo se encuentre abierto.
 */
export function useScrollLock(isActive: boolean, restorePosition: boolean = true): void {
  useEffect(() => {
    if (!isActive) return;
    lockScroll();
    return () => {
      unlockScroll(restorePosition);
    };
  }, [isActive, restorePosition]);
}
