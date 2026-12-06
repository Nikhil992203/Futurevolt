import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Languages } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English', native: true },
  { code: 'mr', short: 'म', label: 'मराठी (Marathi)', native: true },
  { code: 'hi', short: 'हि', label: 'हिन्दी (Hindi)', native: true },
  { code: 'gu', short: 'ગુ', label: 'ગુજરાતી (Gujarati)', native: false },
  { code: 'ta', short: 'த', label: 'தமிழ் (Tamil)', native: false },
  { code: 'te', short: 'తె', label: 'తెలుగు (Telugu)', native: false },
]

function setGoogTransCookie(lang) {
  const val = lang === 'en' ? '' : `/en/${lang}`
  const expires = lang === 'en' ? 'Thu, 01 Jan 1970 00:00:00 GMT' : ''
  document.cookie = `googtrans=${val}; path=/;${expires ? ` expires=${expires};` : ''}`
}

export function GoogleTranslateMount() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return
      const mount = document.getElementById('google_translate_element')
      if (!mount || mount.childElementCount > 0) return

      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,mr,hi,gu,ta,te',
          autoDisplay: false,
        },
        'google_translate_element'
      )
    }

    const existingScript = document.getElementById('google-translate-script')
    if (!existingScript) {
      const script = document.createElement('script')
      script.id = 'google-translate-script'
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      script.async = true
      document.body.appendChild(script)
    } else if (window.google?.translate?.TranslateElement) {
      window.googleTranslateElementInit()
    }
  }, [])

  return <div id="google_translate_element" className="gt-hidden-widget" aria-hidden="true" />
}

export default function GoogleTranslateButton() {
  const { lang, selectLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const [extraLang, setExtraLang] = useState(null)
  const wrapRef = useRef(null)

  const activeCode = extraLang || lang

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const resetGoogleTranslate = () => {
    setGoogTransCookie('en')
    const combo = document.querySelector('.goog-te-combo')
    if (combo && combo.value && combo.value !== 'en') {
      combo.value = 'en'
      combo.dispatchEvent(new Event('change', { bubbles: true }))
    }
  }

  const handleSelect = (option) => {
    setOpen(false)

    if (option.native) {
      setExtraLang(null)
      resetGoogleTranslate()
      selectLanguage(option.code)
      return
    }

    // Extra regional languages via Google Translate fallback
    selectLanguage('en')
    setExtraLang(option.code)
    setGoogTransCookie(option.code)

    const combo = document.querySelector('.goog-te-combo')
    if (combo) {
      combo.value = option.code
      combo.dispatchEvent(new Event('change', { bubbles: true }))
    } else {
      let tries = 0
      const timer = setInterval(() => {
        tries += 1
        const el = document.querySelector('.goog-te-combo')
        if (el) {
          el.value = option.code
          el.dispatchEvent(new Event('change', { bubbles: true }))
          clearInterval(timer)
        } else if (tries > 16) {
          clearInterval(timer)
        }
      }, 200)
    }
  }

  const activeMeta = LANGUAGES.find((l) => l.code === activeCode) || LANGUAGES[0]

  return (
    <div ref={wrapRef} className="translate-dropdown-wrap notranslate">
      <button
        type="button"
        className="translate-trigger-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch language"
        onClick={() => setOpen((prev) => !prev)}
      >
        <Languages size={14} color="#fbbf24" />
        <span>{activeMeta.short}</span>
        <ChevronDown size={13} className={open ? 'rotated' : ''} />
      </button>

      {open && (
        <div className="translate-menu" role="listbox" aria-label="Choose language">
          <div className="translate-menu-header">Language / भाषा</div>
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              role="option"
              aria-selected={activeCode === item.code}
              className={`translate-option ${activeCode === item.code ? 'active' : ''}`}
              onClick={() => handleSelect(item)}
            >
              <span>{item.label}</span>
              {activeCode === item.code && <Check size={14} color="#34d399" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
