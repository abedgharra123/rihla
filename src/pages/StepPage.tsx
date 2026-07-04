import { useState } from 'react';
import { localizePaths, refLabel } from '../data/journey';
import { loadProgress, toggleStep } from '../lib/progress';
import { useApp } from '../lib/context';
import { useAudio } from '../lib/useAudio';
import VerseCard, { verseTrack } from '../components/VerseCard';

export default function StepPage({ pathId, stepNum }: { pathId: string; stepNum: number }) {
  const { quran, loadError, uiLang, t } = useApp();
  const [progress, setProgress] = useState(loadProgress);
  const { playing, toggle, playQueue, stop } = useAudio();

  const path = localizePaths(uiLang).find((p) => p.id === pathId);
  const step = path?.steps[stepNum - 1];
  if (!path || !step) {
    return (
      <div className="page">
        <p>
          <a href="#/">{t.step.notFound}</a>
        </p>
      </div>
    );
  }

  const complete = Boolean(progress.steps[step.id]);
  const pathComplete = path.steps.every((s) => progress.steps[s.id]);
  const allTracks =
    quran &&
    step.refs.flatMap((ref) => {
      const tracks = [];
      for (let a = ref.from; a <= ref.to; a++) tracks.push(verseTrack(ref.surah, a));
      return tracks;
    });
  const isPlayingAll = allTracks !== null && playing !== null;

  return (
    <div className="page" style={{ ['--accent' as string]: path.color }}>
      <a className="crumb" href={`#/path/${path.id}`}>
        {t.backChevron} {path.name}
      </a>
      <header className="step-header">
        <div className="step-count">{t.step.stepCount(stepNum, path.steps.length)}</div>
        <h1>{step.title}</h1>
        <p className="step-intro">{step.intro}</p>
        {allTracks && (
          <button className="btn ghost" onClick={() => (isPlayingAll ? stop() : playQueue(allTracks))}>
            {isPlayingAll ? t.step.stopRecitation : t.step.playAll}
          </button>
        )}
      </header>

      {!quran && !loadError && <p className="loading">{t.loading}</p>}
      {loadError && <p className="load-error">{loadError}</p>}

      {quran &&
        step.refs.map((ref) => {
          const surah = quran[ref.surah - 1];
          const verses = surah.verses.slice(ref.from - 1, ref.to);
          return (
            <section key={refLabel(ref)} className="ref-group">
              <h2 className="ref-title">
                <span lang="ar" className="ref-title-ar">
                  {surah.name}
                </span>{' '}
                {t.step.surahLabel} {surah.transliteration} — {t.step.verseWord(ref.from, ref.to)}
              </h2>
              {verses.map((v) => (
                <VerseCard key={v.id} surahId={surah.id} verse={v} playing={playing} onToggle={toggle} />
              ))}
            </section>
          );
        })}

      <section className="reflection card">
        <div className="reflection-label">{t.step.reflectLabel}</div>
        <p>{step.reflection}</p>
      </section>

      <div className="step-actions">
        <button
          className={'btn' + (complete ? ' done' : '')}
          onClick={() => setProgress(toggleStep(step.id))}
        >
          {complete ? t.step.completedUndo : t.step.markComplete}
        </button>
        {complete && pathComplete && <div className="badge-earned">{t.step.pathCompleteBadge(path.badge)}</div>}
      </div>

      <nav className="step-nav">
        {stepNum > 1 ? (
          <a className="btn ghost" href={`#/path/${path.id}/${stepNum - 1}`}>
            {t.step.previous}
          </a>
        ) : (
          <span />
        )}
        {stepNum < path.steps.length ? (
          <a className="btn ghost" href={`#/path/${path.id}/${stepNum + 1}`}>
            {t.step.nextStep}
          </a>
        ) : (
          <a className="btn ghost" href="#/">
            {t.step.finishPath}
          </a>
        )}
      </nav>
    </div>
  );
}
