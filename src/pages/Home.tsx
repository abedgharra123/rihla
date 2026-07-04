import { useState } from 'react';
import { localizePaths, KHATMA, firstIncompleteStep } from '../data/journey';
import { loadProgress, currentStreak, computeBadges } from '../lib/progress';
import { useApp } from '../lib/context';

// Short verses of comfort and remembrance, rotated daily
const DAILY_REFS: [number, number][] = [
  [13, 28],
  [94, 6],
  [2, 152],
  [65, 3],
  [50, 16],
  [93, 5],
  [2, 186],
  [3, 139],
  [29, 69],
  [14, 7],
];

function dayOfYear(): number {
  const now = new Date();
  return Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
}

export default function Home() {
  const { quran, uiLang, t } = useApp();
  const [progress] = useState(loadProgress);
  const paths = localizePaths(uiLang);
  const khatmaText = t.khatma;

  const streak = currentStreak(progress);
  const badges = computeBadges(progress, paths, t, khatmaText.badge);
  const earned = badges.filter((b) => b.earned);
  const stepsDone = Object.keys(progress.steps).length;
  const totalSteps = paths.reduce((sum, p) => sum + p.steps.length, 0);
  const juzDone = Object.keys(progress.juz).length;

  const [dailySurah, dailyAyah] = DAILY_REFS[dayOfYear() % DAILY_REFS.length];
  const dailyVerse = quran?.[dailySurah - 1]?.verses[dailyAyah - 1];

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-mark" aria-hidden>
          ۞
        </div>
        <h1>
          Rihla <span className="hero-ar">رِحلة</span>
        </h1>
        <p className="hero-sub">{t.home.heroSub}</p>
      </section>

      {dailyVerse && (
        <a className="daily card" href={`#/surah/${dailySurah}?a=${dailyAyah}`}>
          <div className="daily-label">{t.home.dailyLabel}</div>
          <p className="verse-ar" dir="rtl" lang="ar">
            {dailyVerse.text}
          </p>
          <p className="daily-trans">
            {dailyVerse.translation}
            <span className="daily-ref">
              {' '}
              — {quran![dailySurah - 1].transliteration} {dailySurah}:{dailyAyah}
            </span>
          </p>
        </a>
      )}

      <section className="stats">
        <div className="stat card">
          <div className="stat-num">{streak}</div>
          <div className="stat-label">{t.home.streakLabel}</div>
        </div>
        <div className="stat card">
          <div className="stat-num">
            {stepsDone}
            <span className="stat-of">/{totalSteps}</span>
          </div>
          <div className="stat-label">{t.home.stepsLabel}</div>
        </div>
        <div className="stat card">
          <div className="stat-num">
            {juzDone}
            <span className="stat-of">/30</span>
          </div>
          <div className="stat-label">{t.home.juzLabel}</div>
        </div>
      </section>

      {earned.length > 0 && (
        <section className="badges">
          {earned.map((b) => (
            <span key={b.id} className="badge" title={b.hint}>
              ✦ {b.name}
            </span>
          ))}
        </section>
      )}

      <section className="paths">
        <h2>{t.home.pathsHeading}</h2>
        <p className="section-sub">{t.home.pathsSub}</p>
        {paths.map((path) => {
          const done = path.steps.filter((s) => progress.steps[s.id]).length;
          const total = path.steps.length;
          const next = firstIncompleteStep(path, progress.steps);
          const complete = done === total;
          return (
            <a
              key={path.id}
              className="path-card card"
              href={complete ? `#/path/${path.id}` : `#/path/${path.id}/${next}`}
              style={{ ['--accent' as string]: path.color }}
            >
              <div className="path-ar" lang="ar">
                {path.arabicName}
              </div>
              <div className="path-body">
                <h3>{path.name}</h3>
                <p>{path.tagline}</p>
                <div className="progress-row">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(done / total) * 100}%` }} />
                  </div>
                  <span className="progress-text">
                    {complete ? t.home.completed : `${done}/${total}`}
                  </span>
                </div>
              </div>
              <div className="path-go">{complete ? '✓' : done > 0 ? t.home.continueLabel : t.home.beginLabel}</div>
            </a>
          );
        })}
        <a
          className="path-card card"
          href="#/path/khatma"
          style={{ ['--accent' as string]: KHATMA.color }}
        >
          <div className="path-ar" lang="ar">
            {KHATMA.arabicName}
          </div>
          <div className="path-body">
            <h3>{khatmaText.name}</h3>
            <p>{khatmaText.tagline}</p>
            <div className="progress-row">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(juzDone / 30) * 100}%` }} />
              </div>
              <span className="progress-text">{juzDone === 30 ? t.home.completed : `${juzDone}/30`}</span>
            </div>
          </div>
          <div className="path-go">
            {juzDone === 30 ? '✓' : juzDone > 0 ? t.home.continueLabel : t.home.beginLabel}
          </div>
        </a>
      </section>
    </div>
  );
}
