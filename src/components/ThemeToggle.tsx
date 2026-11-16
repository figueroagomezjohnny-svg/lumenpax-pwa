"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useLocaleDict } from "@/components/DictionaryProvider";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { dict } = useLocaleDict();
  const aDict = dict.Accessibility || {};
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
  const label = isDark
    ? aDict.switch_to_light || "Switch to light mode"
    : aDict.switch_to_dark || "Switch to dark mode";
  const titleText = isDark
    ? aDict.theme_light_title || "Alabaster Light (Light Mode)"
    : aDict.theme_dark_title || "Basalt Night (Dark Mode)";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-pressed={isDark}
      className="w-9 h-9 rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all active:scale-95 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78530D] dark:focus-visible:ring-[#E5C158]"
      title={titleText}
      aria-label={label}
    >
      {isDark ? (
        <Sun size={18} aria-hidden="true" className="text-[#E5C158] transition-transform hover:rotate-45" />
      ) : (
        <Moon size={18} aria-hidden="true" className="text-zinc-700 hover:text-[#78530D] transition-transform -rotate-12" />
      )}
    </button>
  );
}
