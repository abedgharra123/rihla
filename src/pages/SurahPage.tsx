import { useEffect } from 'react';
import { useApp } from '../lib/context';
import { useAudio } from '../lib/useAudio';
import VerseCard, { verseTrack } from '../components/VerseCard';

export default function SurahPage({ id, focusAyah }: { id: number; focusAyah: number | null }) {
  const { quran, loadError } = useApp();
  const { playing, toggle, playQueue, stop } = useAudio();

  const surah = quran?.[id - 1];

  // Scroll to the requested verse once the data has rendered
  useEffect(() => {
    if (surah && focusAyah) {
      const el = document.getElementById(`v${focusAyah}`);
      if (el) el.scrollIntoView({ block: 'center' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [surah, id, focusAyah]);

  if (loadError) {
    return (
      <div className="page">
        <p className="load-error">{loadError}</p>
      </div>
    );
  }
  if (!quran) {
    return (
      <div className="page">
        <p className="loading">Loading the Qur'an…</p>
      </div>
    );
  }
  if (!surah) {
    return (
      <div className="page">
        <p>
          This surah does not exist. <a href="#/reader">Back to the Reader.</a>
        </p>
      </div>
    );
  }

  const allTracks = surah.verses.map((v) => verseTrack(surah.id, v.id));

  return (
    <div className="page">
      <a className="crumb" href="#/reader">
        ← The Reader
      </a>
      <header className="surah-header">
        <div className="surah-header-ar" lang="ar" dir="rtl">
          {surah.name}
        </div>
        <h1>Sūrat {surah.transliteration}</h1>
        <p className="section-sub">
          {surah.translation} · {surah.type} · {surah.total_verses} verses
        </p>
        <button
          className="btn ghost"
          onClick={() => (playing ? stop() : playQueue(allTracks))}
        >
          {playing ? '◼ Stop recitation' : '▶ Play the whole surah'}
        </button>
      </header>

      {surah.id !== 1 && surah.id !== 9 && (
        <p className="bismillah" dir="rtl" lang="ar">
          بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ
        </p>
      )}

      {surah.verses.map((v) => (
        <VerseCard
          key={v.id}
          surahId={surah.id}
          verse={v}
          playing={playing}
          onToggle={toggle}
          highlight={focusAyah === v.id}
        />
      ))}

      <nav className="step-nav">
        {id > 1 ? (
          <a className="btn ghost" href={`#/surah/${id - 1}`}>
            ← Surah {id - 1}
          </a>
        ) : (
          <span />
        )}
        {id < 114 ? (
          <a className="btn ghost" href={`#/surah/${id + 1}`}>
            Surah {id + 1} →
          </a>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
