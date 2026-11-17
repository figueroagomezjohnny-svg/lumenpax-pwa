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
let pendingRestoreRaf = 0;

/**
 * Devuelve la posición vertical actual real incluso cuando `document.body` está fijado
 * por `lockScroll()`, evitando leer `window.scrollY === 0` durante transiciones entre modales.
 */
export function getCurrentScrollY(): number {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 0;
  if (lockCount > 0) {
    return preservedScrollY;
  }
  if (document.body.style.position === 'fixed') {
    const topVal = parseInt(document.body.style.top || '0', 10);
    if (!Number.isNaN(topVal) && topVal <= 0) {
      return Math.abs(topVal);
    }
  }
  return window.scrollY || document.documentElement.scrollTop || 0;
}

export function lockScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  if (pendingRestoreRaf) {
    window.cancelAnimationFrame(pendingRestoreRaf);
    pendingRestoreRaf = 0;
  }

  if (lockCount === 0) {
    preservedScrollY = getCurrentScrollY();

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
      const applyInstantScroll = () => {
        if (lockCount > 0 || document.body.style.position === 'fixed') return;
        window.scrollTo({
          top: targetY,
          behavior: 'instant' as ScrollBehavior,
        });
      };
      applyInstantScroll();
      pendingRestoreRaf = window.requestAnimationFrame(() => {
        pendingRestoreRaf = window.requestAnimationFrame(() => {
          pendingRestoreRaf = 0;
          applyInstantScroll();
        });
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
