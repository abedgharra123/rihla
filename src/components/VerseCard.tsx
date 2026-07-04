import type { Verse } from '../lib/quran';
import { audioUrl, RTL_LANGS } from '../lib/quran';
import type { Track } from '../lib/useAudio';
import { useApp } from '../lib/context';

interface Props {
  surahId: number;
  verse: Verse;
  playing: string | null;
  onToggle: (track: Track) => void;
  highlight?: boolean;
}

export function verseTrack(surahId: number, verseId: number): Track {
  return { key: `${surahId}:${verseId}`, url: audioUrl(surahId, verseId) };
}

export default function VerseCard({ surahId, verse, playing, onToggle, highlight }: Props) {
  const { lang, showTranslit } = useApp();
  const key = `${surahId}:${verse.id}`;
  const isPlaying = playing === key;
  return (
    <article
      id={`v${verse.id}`}
      className={'verse' + (isPlaying ? ' playing' : '') + (highlight ? ' highlight' : '')}
    >
      <div className="verse-head">
        <span className="verse-ref">{key}</span>
        <button
          className="play-btn"
          onClick={() => onToggle(verseTrack(surahId, verse.id))}
          aria-label={isPlaying ? 'Stop recitation' : 'Play recitation'}
          title={isPlaying ? 'Stop recitation' : 'Play recitation'}
        >
          {isPlaying ? '◼' : '▶'}
        </button>
      </div>
      <p className="verse-ar" dir="rtl" lang="ar">
        {verse.text}
      </p>
      {showTranslit && <p className="verse-translit">{verse.transliteration}</p>}
      <p className="verse-trans" dir={RTL_LANGS.has(lang) ? 'rtl' : 'ltr'}>
        {verse.translation}
      </p>
    </article>
  );
}
