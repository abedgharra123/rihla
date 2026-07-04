import { useState } from 'react';
import { localizePaths, juzList, KHATMA, refLabel, type JourneyPath } from '../data/journey';
import { loadProgress, toggleJuz } from '../lib/progress';
import { useApp } from '../lib/context';

export default function PathPage({ pathId }: { pathId: string }) {
  const { uiLang } = useApp();
  if (pathId === 'khatma') return <KhatmaPage />;
  const path = localizePaths(uiLang).find((p) => p.id === pathId);
  if (!path) return <NotFound />;
  return <CuratedPath path={path} />;
}

function CuratedPath({ path }: { path: JourneyPath }) {
  const { t } = useApp();
  const [progress] = useState(loadProgress);
  const done = path.steps.filter((s) => progress.steps[s.id]).length;

  return (
    <div className="page" style={{ ['--accent' as string]: path.color }}>
      <a className="crumb" href="#/">
        {t.path.allPaths}
      </a>
      <header className="path-header">
        <div className="path-header-ar" lang="ar">
          {path.arabicName}
        </div>
        <h1>{path.name}</h1>
        <p>{path.tagline}</p>
        <div className="progress-row">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(done / path.steps.length) * 100}%` }} />
          </div>
          <span className="progress-text">{t.path.steps(done, path.steps.length)}</span>
        </div>
        {done === path.steps.length && <div className="badge-earned">{t.path.badgeEarned(path.badge)}</div>}
      </header>

      <ol className="step-list">
        {path.steps.map((step, i) => {
          const complete = Boolean(progress.steps[step.id]);
          return (
            <li key={step.id}>
              <a className={'step-row card' + (complete ? ' done' : '')} href={`#/path/${path.id}/${i + 1}`}>
                <span className="step-num">{complete ? '✓' : i + 1}</span>
                <span className="step-info">
                  <span className="step-title">{step.title}</span>
                  <span className="step-refs">{step.refs.map(refLabel).join(' · ')}</span>
                </span>
                <span className="step-chevron">{t.path.stepChevron}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function KhatmaPage() {
  const { quran, t } = useApp();
  const [progress, setProgress] = useState(loadProgress);
  const done = Object.keys(progress.juz).length;

  const surahName = (id: number) => quran?.[id - 1]?.transliteration ?? `Surah ${id}`;

  return (
    <div className="page" style={{ ['--accent' as string]: KHATMA.color }}>
      <a className="crumb" href="#/">
        {t.path.allPaths}
      </a>
      <header className="path-header">
        <div className="path-header-ar" lang="ar">
          {KHATMA.arabicName}
        </div>
        <h1>{t.khatma.name}</h1>
        <p>{t.path.khatmaIntro}</p>
        <div className="progress-row">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(done / 30) * 100}%` }} />
          </div>
          <span className="progress-text">{t.path.juzProgress(done)}</span>
        </div>
        {done === 30 && <div className="badge-earned">{t.path.khatmaBadgeEarned(t.khatma.badge)}</div>}
      </header>

      <ol className="step-list">
        {juzList.map((j) => {
          const complete = Boolean(progress.juz[String(j.n)]);
          return (
            <li key={j.n}>
              <div className={'step-row card juz-row' + (complete ? ' done' : '')}>
                <button
                  className="step-num juz-check"
                  onClick={() => setProgress(toggleJuz(j.n))}
                  aria-label={complete ? t.path.markUnreadAria(j.n) : t.path.markReadAria(j.n)}
                  title={complete ? t.path.markUnread : t.path.markRead}
                >
                  {complete ? '✓' : j.n}
                </button>
                <span className="step-info">
                  <span className="step-title">{t.path.juzLabel(j.n)}</span>
                  <span className="step-refs">
                    {surahName(j.start.surah)} {j.start.surah}:{j.start.ayah} — {surahName(j.end.surah)}{' '}
                    {j.end.surah}:{j.end.ayah}
                  </span>
                </span>
                <a className="juz-read" href={`#/surah/${j.start.surah}?a=${j.start.ayah}`}>
                  {t.path.readLink}
                </a>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function NotFound() {
  const { t } = useApp();
  return (
    <div className="page">
      <p>
        <a href="#/">{t.path.notFound}</a>
      </p>
    </div>
  );
}
