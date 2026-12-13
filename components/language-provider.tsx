"use client"

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react"
import {
  COPY,
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  isLocale,
  type Locale,
  type PortfolioCopy,
} from "@/lib/i18n"

interface LanguageContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  toggleLocale: () => void
  t: PortfolioCopy
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getTitleForPath(pathname: string, copy: PortfolioCopy): string {
  if (pathname.startsWith("/demos/nerve-systems")) return copy.meta.nerveSystemsTitle
  if (pathname.startsWith("/demos/channelflow")) return copy.meta.channelflowTitle
  if (pathname.startsWith("/demos/peopleos")) return copy.meta.peopleosTitle
  if (pathname.startsWith("/demos/unicorn-cms")) return copy.meta.unicornCmsTitle
  if (pathname.startsWith("/demos")) return copy.meta.demosTitle
  return copy.meta.homeTitle
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Always start with DEFAULT_LOCALE so SSR HTML and initial client render match
  // (no hydration mismatch and no LCP penalty on first visit).
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
      if (isLocale(stored) && stored !== DEFAULT_LOCALE) {
        setLocaleState(stored)
      }
    } catch {
      // Storage blocked (e.g. private browsing) — stay on default locale.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = getTitleForPath(window.location.pathname, COPY[locale])
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    } catch {
      // Ignore storage write errors.
    }
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
  }, [])

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "en" ? "id" : "en"))
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: COPY[locale],
    }),
    [locale, setLocale, toggleLocale]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    return {
      locale: DEFAULT_LOCALE,
      setLocale: () => {},
      toggleLocale: () => {},
      t: COPY[DEFAULT_LOCALE],
    }
  }
  return ctx
}
