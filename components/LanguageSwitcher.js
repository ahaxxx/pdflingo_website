import { useRouter } from 'next/router';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'ru', label: 'Русский' },
  { code: 'pt', label: 'Português' }
];

export default function LanguageSwitcher() {
  const router = useRouter();
  const { locale, asPath } = router;

  const handleChange = (e) => {
    const newLocale = e.target.value;
    router.push(asPath, asPath, { locale: newLocale });
  };

    return (
    <div style={{ position: 'absolute', top: 24, right: 36, zIndex: 10 }}>
      <div style={{
        display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 24, boxShadow: '0 2px 8px #0002', padding: '0.15rem 0.75rem',
        border: '1px solid #e0e7ef', minWidth: 110
      }}>
        <span style={{ fontSize: 20, marginRight: 8, color: '#2563eb' }}>🌐</span>
        <select
          value={locale}
          onChange={handleChange}
          style={{
            border: 'none', outline: 'none', background: 'transparent', fontSize: 15, color: '#222', cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none', padding: '0.25rem 1.5rem 0.25rem 0.25rem', fontWeight: 500
          }}
          onMouseOver={e => e.target.style.background = '#f1f5f9'}
          onMouseOut={e => e.target.style.background = 'transparent'}
        >
          {LANGUAGES.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.label}</option>
          ))}
        </select>
        <span style={{ pointerEvents: 'none', marginLeft: -24, fontSize: 14, color: '#888' }}>▼</span>
      </div>
    </div>
  );
}
