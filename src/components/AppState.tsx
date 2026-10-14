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
  }, [])
  return null
}
