import { createContext, useContext, useState } from 'react'
import { NATIVE_TRANSLATIONS } from '../data/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return localStorage.getItem('fv_lang') || 'en'
  })

  const selectLanguage = (code) => {
    if (NATIVE_TRANSLATIONS[code]) {
      setLang(code)
      localStorage.setItem('fv_lang', code)
    }
  }

  const t = NATIVE_TRANSLATIONS[lang] || NATIVE_TRANSLATIONS.en

  return (
    <LanguageContext.Provider value={{ lang, selectLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    return { lang: 'en', selectLanguage: () => {}, t: NATIVE_TRANSLATIONS.en }
  }
  return ctx
}
