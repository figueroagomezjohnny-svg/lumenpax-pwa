"use client"
import { useEffect } from 'react'

export default function AppState() {
  useEffect(() => {
    // Generate unique user_token the first time the app is opened
    if (typeof window !== 'undefined' && !localStorage.getItem('user_token')) {
      const token = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15)
      localStorage.setItem('user_token', token)
    }

    // Registrar Service Worker para soporte offline
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            console.log('[LumenPax PWA] Service Worker registrado:', reg.scope);
          })
          .catch((err) => {
            console.warn('[LumenPax PWA] Error registrando Service Worker:', err);
          });
      });
    }

    // Capturar evento de instalación nativo antes de que se pierda
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).__lumenpax_deferred_prompt = e;
      window.dispatchEvent(new CustomEvent('lumenpax_beforeinstallprompt_ready'));
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [])
  return null
}
