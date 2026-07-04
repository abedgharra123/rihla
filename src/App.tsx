import { useEffect, useMemo, useState } from 'react';
import { useHash, parseRoute } from './lib/router';
import { loadQuran, LANGUAGES, type Surah } from './lib/quran';
import { AppContext } from './lib/context';
import { STRINGS, type UiLang } from './i18n/strings';
import Home from './pages/Home';
import PathPage from './pages/PathPage';
import StepPage from './pages/StepPage';
import ReaderPage from './pages/ReaderPage';
import SurahPage from './pages/SurahPage';
import AboutPage from './pages/AboutPage';

function detectUiLang(): UiLang {
  const saved = localStorage.getItem('rihla.uiLang');
  if (saved === 'en' || saved === 'ar') return saved;
  return navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

export default function App() {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('rihla.lang');
    return saved && LANGUAGES.some((l) => l.code === saved) ? saved : 'en';
  });
  const [uiLang, setUiLangState] = useState<UiLang>(detectUiLang);
  const [quran, setQuran] = useState<Surah[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [showTranslit, setShowTranslitState] = useState(
    () => localStorage.getItem('rihla.translit') !== '0',
  );
  const [theme, setTheme] = useState(
    () =>
      localStorage.getItem('rihla.theme') ??
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  );

  const t = STRINGS[uiLang];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('rihla.theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = uiLang;
    document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('rihla.uiLang', uiLang);
  }, [uiLang]);

  useEffect(() => {
    let alive = true;
    setQuran(null);
    setLoadError('');
    loadQuran(lang)
      .then((q) => alive && setQuran(q))
      .catch(() => alive && setLoadError(t.loadError));
    return () => {
      alive = false;
    };
  }, [lang, t.loadError]);

  const setLang = (l: string) => {
    localStorage.setItem('rihla.lang', l);
    setLangState(l);
  };
  const setShowTranslit = (v: boolean) => {
    localStorage.setItem('rihla.translit', v ? '1' : '0');
    setShowTranslitState(v);
  };
  const setUiLang = (l: UiLang) => setUiLangState(l);

  const hash = useHash();
  const { segments, query } = parseRoute(hash);
  const routeKey = segments.join('/');

  // New page → start at the top (SurahPage manages its own verse scrolling)
  useEffect(() => {
    if (segments[0] !== 'surah') window.scrollTo(0, 0);
  }, [routeKey]);

  const ctx = useMemo(
    () => ({ lang, setLang, quran, loadError, showTranslit, setShowTranslit, uiLang, setUiLang, t }),
    [lang, quran, loadError, showTranslit, uiLang, t],
  );

  let page;
  const [s0, s1, s2] = segments;
  if (s0 === 'path' && s1 && s2) page = <StepPage key={`${s1}/${s2}`} pathId={s1} stepNum={parseInt(s2, 10)} />;
  else if (s0 === 'path' && s1) page = <PathPage key={s1} pathId={s1} />;
  else if (s0 === 'reader') page = <ReaderPage />;
  else if (s0 === 'surah' && s1)
    page = (
      <SurahPage
        key={s1}
        id={parseInt(s1, 10)}
        focusAyah={query.get('a') ? parseInt(query.get('a')!, 10) : null}
      />
    );
  else if (s0 === 'about') page = <AboutPage />;
  else page = <Home />;

  const active = s0 === 'reader' || s0 === 'surah' ? 'reader' : s0 === 'about' ? 'about' : 'home';

  return (
    <AppContext.Provider value={ctx}>
      <header className="topbar">
        <a className="brand" href="#/">
          <span className="brand-mark" aria-hidden>
            ۞
          </span>
          Rihla
        </a>
        <nav className="topnav">
          <a href="#/" className={active === 'home' ? 'active' : ''}>
            {t.nav.journey}
          </a>
          <a href="#/reader" className={active === 'reader' ? 'active' : ''}>
            {t.nav.reader}
          </a>
          <a href="#/about" className={active === 'about' ? 'active' : ''}>
            {t.nav.about}
          </a>
        </nav>
        <div className="controls">
          <div className="ui-lang-toggle" role="group" aria-label={t.controls.uiLangAria}>
            <button className={uiLang === 'en' ? 'on' : ''} onClick={() => setUiLang('en')}>
              EN
            </button>
            <button className={uiLang === 'ar' ? 'on' : ''} onClick={() => setUiLang('ar')}>
              ع
            </button>
          </div>
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label={t.controls.translationLangLabel}
            title={t.controls.translationLangLabel}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
          <button
            className={'icon-btn' + (showTranslit ? ' on' : '')}
            onClick={() => setShowTranslit(!showTranslit)}
            title={showTranslit ? t.controls.translitOn : t.controls.translitOff}
            aria-label={t.controls.translitAria}
          >
            Aa
          </button>
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title={theme === 'dark' ? t.controls.themeToLight : t.controls.themeToDark}
            aria-label={t.controls.themeAria}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </header>
      <main>{page}</main>
      <footer className="footer">
        {t.footer} <a href="#/about">{t.sourcesLink}</a>
      </footer>
    </AppContext.Provider>
  );
}
