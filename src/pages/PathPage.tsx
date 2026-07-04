import { useState } from 'react';
import { paths, juzList, KHATMA, refLabel } from '../data/journey';
import { loadProgress, toggleJuz } from '../lib/progress';
import { useApp } from '../lib/context';

export default function PathPage({ pathId }: { pathId: string }) {
  if (pathId === 'khatma') return <KhatmaPage />;
  const path = paths.find((p) => p.id === pathId);
  if (!path) return <NotFound />;
  return <CuratedPath path={path} />;
}

function CuratedPath({ path }: { path: (typeof paths)[number] }) {
  const [progress] = useState(loadProgress);
  const done = path.steps.filter((s) => progress.steps[s.id]).length;

  return (
    <div className="page" style={{ ['--accent' as string]: path.color }}>
      <a className="crumb" href="#/">
        ← All paths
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
          <span className="progress-text">
            {done}/{path.steps.length} steps
          </span>
        </div>
        {done === path.steps.length && (
          <div className="badge-earned">✦ Badge earned: {path.badge}</div>
        )}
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
                <span className="step-chevron">→</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function KhatmaPage() {
  const { quran } = useApp();
  const [progress, setProgress] = useState(loadProgress);
  const done = Object.keys(progress.juz).length;

  const surahName = (id: number) => quran?.[id - 1]?.transliteration ?? `Surah ${id}`;

  return (
    <div className="page" style={{ ['--accent' as string]: KHATMA.color }}>
      <a className="crumb" href="#/">
        ← All paths
      </a>
      <header className="path-header">
        <div className="path-header-ar" lang="ar">
          {KHATMA.arabicName}
        </div>
        <h1>{KHATMA.name}</h1>
        <p>
          For over fourteen centuries, Muslims have read the Qur'an in thirty portions — one juz'
          each day of a month. Read each portion in the Reader at your own pace, then mark it here.
          There is no deadline; the Prophet ﷺ taught that the most beloved deeds are the most
          consistent, even if small.
        </p>
        <div className="progress-row">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(done / 30) * 100}%` }} />
          </div>
          <span className="progress-text">{done}/30 juz'</span>
        </div>
        {done === 30 && <div className="badge-earned">✦ Badge earned: {KHATMA.badge} — may it be blessed</div>}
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
                  aria-label={complete ? `Mark juz' ${j.n} as unread` : `Mark juz' ${j.n} as read`}
                  title={complete ? 'Mark as unread' : 'Mark as read'}
                >
                  {complete ? '✓' : j.n}
                </button>
                <span className="step-info">
                  <span className="step-title">Juz' {j.n}</span>
                  <span className="step-refs">
                    {surahName(j.start.surah)} {j.start.surah}:{j.start.ayah} — {surahName(j.end.surah)}{' '}
                    {j.end.surah}:{j.end.ayah}
                  </span>
                </span>
                <a className="juz-read" href={`#/surah/${j.start.surah}?a=${j.start.ayah}`}>
                  Read →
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
  return (
    <div className="page">
      <p>
        This path does not exist. <a href="#/">Return to the journey.</a>
      </p>
    </div>
  );
}
