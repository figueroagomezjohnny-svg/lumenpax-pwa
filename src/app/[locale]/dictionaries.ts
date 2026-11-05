import 'server-only'

import type { SupportedLocale } from '@/i18n'

// Idiomas de interfaz soportados (15 idiomas vivos). El latín (`la`) NO es idioma de interfaz:
// solo es un conmutador litúrgico dentro de las oraciones (Rosario / Novenas).
const dictionaries: Record<SupportedLocale, () => Promise<unknown>> = {
  es: () => import('../../../locales/es.json').then((module) => module.default),
  en: () => import('../../../locales/en.json').then((module) => module.default),
  pt: () => import('../../../locales/pt.json').then((module) => module.default),
  it: () => import('../../../locales/it.json').then((module) => module.default),
  fr: () => import('../../../locales/fr.json').then((module) => module.default),
  pl: () => import('../../../locales/pl.json').then((module) => module.default),
  de: () => import('../../../locales/de.json').then((module) => module.default),
  tl: () => import('../../../locales/tl.json').then((module) => module.default),
  ml: () => import('../../../locales/ml.json').then((module) => module.default),
  id: () => import('../../../locales/id.json').then((module) => module.default),
  vi: () => import('../../../locales/vi.json').then((module) => module.default),
  ko: () => import('../../../locales/ko.json').then((module) => module.default),
  sw: () => import('../../../locales/sw.json').then((module) => module.default),
  hr: () => import('../../../locales/hr.json').then((module) => module.default),
  ht: () => import('../../../locales/ht.json').then((module) => module.default),
}

type Dict = Record<string, Record<string, string>>

// Fusión por sección: cualquier clave ausente en el idioma activo cae al inglés
const mergeSections = (base: Dict, over: Dict): Dict => {
  const out: Dict = { ...base }
  for (const section of Object.keys(over)) {
    out[section] = { ...(base[section] || {}), ...(over[section] || {}) }
  }
  return out
}

export const getDictionary = async (locale: string) => {
  // Fallback automático a inglés
  const baseDict = (await dictionaries.en()) as unknown as Dict
  if (locale !== 'en' && dictionaries[locale as keyof typeof dictionaries]) {
    try {
      const locDict = (await dictionaries[locale as keyof typeof dictionaries]()) as unknown as Dict
      return mergeSections(baseDict, locDict)
    } catch {
      return baseDict
    }
  }
  return baseDict
}
