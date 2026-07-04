import { useEffect, useMemo, useState } from 'react';
import { useHash, parseRoute } from './lib/router';
import { loadQuran, LANGUAGES, type Surah } from './lib/quran';
import { AppContext } from './lib/context';
import Home from './pages/Home';
import PathPage from './pages/PathPage';
import StepPage from './pages/StepPage';
import ReaderPage from './pages/ReaderPage';
import SurahPage from './pages/SurahPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('rihla.lang');
    return saved && LANGUAGES.some((l) => l.code === saved) ? saved : 'en';
  });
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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('rihla.theme', theme);
  }, [theme]);

  useEffect(() => {
    let alive = true;
    setQuran(null);
    setLoadError('');
    loadQuran(lang)
      .then((q) => alive && setQuran(q))
      .catch(() => alive && setLoadError("Could not load the Qur'an data. Please check your connection and reload."));
    return () => {
      alive = false;
    };
  }, [lang]);

  const setLang = (l: string) => {
    localStorage.setItem('rihla.lang', l);
    setLangState(l);
  };
  const setShowTranslit = (v: boolean) => {
    localStorage.setItem('rihla.translit', v ? '1' : '0');
    setShowTranslitState(v);
  };

  const hash = useHash();
  const { segments, query } = parseRoute(hash);
  const routeKey = segments.join('/');

  // New page → start at the top (SurahPage manages its own verse scrolling)
  useEffect(() => {
    if (segments[0] !== 'surah') window.scrollTo(0, 0);
  }, [routeKey]);

  const ctx = useMemo(
    () => ({ lang, setLang, quran, loadError, showTranslit, setShowTranslit }),
    [lang, quran, loadError, showTranslit],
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
            Journey
          </a>
          <a href="#/reader" className={active === 'reader' ? 'active' : ''}>
            Reader
          </a>
          <a href="#/about" className={active === 'about' ? 'active' : ''}>
            About
          </a>
        </nav>
        <div className="controls">
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Translation language"
            title="Translation language"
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
            title={showTranslit ? 'Hide transliteration' : 'Show transliteration'}
            aria-label="Toggle transliteration"
          >
            Aa
          </button>
          <button
            className="icon-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </header>
      <main>{page}</main>
      <footer className="footer">
        Qur'an text: Tanzil.net · Recitation: Mishary Alafasy via EveryAyah.com ·{' '}
        <a href="#/about">Sources &amp; authenticity</a>
      </footer>
    </AppContext.Provider>
  );
}
