"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!mounted) {
    return (
      <div 
        className="w-9 h-9 rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 opacity-50"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-9 h-9 rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-[#D4AF37] dark:hover:text-[#D4AF37] transition-all active:scale-95 shadow-sm cursor-pointer"
      title={isDark ? "Luz Alabastro (Modo Claro)" : "Noche Basalto (Modo Oscuro)"}
      aria-label={isDark ? "Cambiar a Luz Alabastro" : "Cambiar a Noche Basalto"}
    >
      {isDark ? (
        <Sun size={18} className="text-[#D4AF37] transition-transform hover:rotate-45" />
      ) : (
        <Moon size={18} className="text-zinc-700 hover:text-[#D4AF37] transition-transform -rotate-12" />
      )}
    </button>
  );
}
