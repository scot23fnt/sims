import { useState, useRef, useEffect } from 'react';
import { useLang } from '../context/LangContext';

const langs = [
  { code: 'rw', label: 'Kinyarwanda', flag: '🇷🇼' },
  { code: 'en', label: 'English',     flag: '🇬🇧' },
  { code: 'sw', label: 'Kiswahili',   flag: '🇹🇿' },
  { code: 'fr', label: 'Français',    flag: '🇫🇷' },
];

const GlobeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const ChevronIcon = ({ open }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.2s' }}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const LangSwitcher = () => {
  const { lang, switchLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef();

  const current = langs.find((l) => l.code === lang);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="lang-dropdown-wrap" ref={ref}>
      <button
        className="lang-dropdown-btn"
        onClick={() => setOpen((v) => !v)}
        aria-label="Change language"
      >
        <GlobeIcon />
        <span className="lang-current-flag">{current?.flag}</span>
        <span className="lang-current-label">{current?.code.toUpperCase()}</span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div className="lang-dropdown-menu">
          {langs.map((l) => (
            <button
              key={l.code}
              className={`lang-option ${lang === l.code ? 'lang-option-active' : ''}`}
              onClick={() => { switchLang(l.code); setOpen(false); }}
            >
              <span className="lang-option-flag">{l.flag}</span>
              <span className="lang-option-label">{l.label}</span>
              {lang === l.code && <span className="lang-check">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LangSwitcher;
