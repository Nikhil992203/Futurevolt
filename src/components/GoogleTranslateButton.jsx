import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Languages } from 'lucide-react'

const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'mr', short: 'म', label: 'मराठी (Marathi)' },
  { code: 'hi', short: 'हि', label: 'हिन्दी (Hindi)' },
  { code: 'gu', short: 'ગુ', label: 'ગુજરાતી (Gujarati)' },
  { code: 'ta', short: 'த', label: 'தமிழ் (Tamil)' },
  { code: 'te', short: 'తె', label: 'తెలుగు (Telugu)' },
  { code: 'kn', short: 'ಕ', label: 'ಕನ್ನಡ (Kannada)' },
]

function getCookieLang() {
  if (typeof document === 'undefined') return 'en'
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z-]+)/i)
  return match?.[1] || 'en'
}

function setGoogTransCookie(lang) {
  const val = lang === 'en' ? '' : `/en/${lang}`
  const expires = lang === 'en' ? 'Thu, 01 Jan 1970 00:00:00 GMT' : ''
  document.cookie = `googtrans=${val}; path=/;${expires ? ` expires=${expires};` : ''}`
  if (window.location.hostname && window.location.hostname !== 'localhost') {
    document.cookie = `googtrans=${val}; path=/; domain=.${window.location.hostname};${
      expires ? ` expires=${expires};` : ''
    }`
  }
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
          includedLanguages: 'en,mr,hi,gu,ta,te,kn',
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
  const [open, setOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState(getCookieLang)
  const wrapRef = useRef(null)

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const applyLanguage = (code) => {
    setCurrentLang(code)
    setOpen(false)
    setGoogTransCookie(code)

    const combo = document.querySelector('.goog-te-combo')
    if (combo) {
      combo.value = code
      combo.dispatchEvent(new Event('change', { bubbles: true }))
      if (code === 'en') {
        // Restore original English cleanly if Google Translate cached banner/iframe state
        const iframe = document.querySelector('.goog-te-banner-frame')
        const restoreBtn = iframe?.contentDocument?.querySelector('button[id*="restore"]')
        if (restoreBtn) restoreBtn.click()
      }
      return
    }

    // Retry briefly if Google script is still finishing initialization
    let attempts = 0
    const timer = setInterval(() => {
      attempts += 1
      const el = document.querySelector('.goog-te-combo')
      if (el) {
        el.value = code
        el.dispatchEvent(new Event('change', { bubbles: true }))
        clearInterval(timer)
      } else if (attempts > 16) {
        clearInterval(timer)
      }
    }, 200)
  }

  const activeMeta = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0]

  return (
    <div ref={wrapRef} className="translate-dropdown-wrap notranslate">
      <button
        type="button"
        className="translate-trigger-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Translate website language"
        onClick={() => setOpen((prev) => !prev)}
      >
        <Languages size={14} color="#fbbf24" />
        <span>{activeMeta.short}</span>
        <ChevronDown size={13} className={open ? 'rotated' : ''} />
      </button>

      {open && (
        <div className="translate-menu" role="listbox" aria-label="Choose language">
          <div className="translate-menu-header">Google Translate</div>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              role="option"
              aria-selected={currentLang === lang.code}
              className={`translate-option ${currentLang === lang.code ? 'active' : ''}`}
              onClick={() => applyLanguage(lang.code)}
            >
              <span>{lang.label}</span>
              {currentLang === lang.code && <Check size={14} color="#34d399" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
