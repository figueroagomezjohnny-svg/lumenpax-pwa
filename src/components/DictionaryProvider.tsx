"use client";

import React, { createContext, useContext } from "react";
import { useParams } from "next/navigation";
import { isSupportedLocale, type SupportedLocale } from "@/i18n";

export type SharedLocaleDict = Record<string, Record<string, string>>;

interface DictionaryContextValue {
  locale: SupportedLocale;
  dict: SharedLocaleDict;
}

const DictionaryContext = createContext<DictionaryContextValue>({
  locale: "es",
  dict: {},
});

export function DictionaryProvider({
  locale,
  dict,
  children,
}: {
  locale: SupportedLocale;
  dict: SharedLocaleDict;
  children: React.ReactNode;
}) {
  return (
    <DictionaryContext.Provider value={{ locale, dict }}>
      {children}
    </DictionaryContext.Provider>
  );
}

export function useLocaleDict(): DictionaryContextValue {
  const ctx = useContext(DictionaryContext);
  const params = useParams();
  const paramLocale = typeof params?.locale === "string" ? params.locale : "";
  const resolvedLocale = isSupportedLocale(paramLocale)
    ? (paramLocale as SupportedLocale)
    : ctx.locale;
  return {
    locale: resolvedLocale,
    dict: ctx.dict,
  };
}
