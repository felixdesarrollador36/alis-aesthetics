import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import en from './en.json'
import es from './es.json'

type Locale = 'en' | 'es'
type Dict = typeof en

const dictionaries: Record<Locale, Dict> = { en, es }

const I18nContext = createContext<{
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: keyof Dict) => string
} | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(
    () => (localStorage.getItem('alis_locale') as Locale) || 'en',
  )

  const setLocale = (l: Locale) => {
    localStorage.setItem('alis_locale', l)
    setLocaleState(l)
    document.documentElement.lang = l
  }

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (key: keyof Dict) => dictionaries[locale][key] ?? String(key),
    }),
    [locale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}

export function pickLocalized<T extends Record<string, unknown>>(
  locale: Locale,
  enKey: string,
  esKey: string,
  row: T,
): string {
  const key = locale === 'es' ? esKey : enKey
  return String(row[key] ?? row[enKey] ?? '')
}