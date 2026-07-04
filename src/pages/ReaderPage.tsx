import { useState } from 'react';
import { useApp } from '../lib/context';

export default function ReaderPage() {
  const { quran, loadError, t } = useApp();
  const [search, setSearch] = useState('');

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
        <p className="loading">{t.loading}</p>
      </div>
    );
  }

  const q = search.trim().toLowerCase();
  const filtered = q
    ? quran.filter(
        (s) =>
          s.transliteration.toLowerCase().includes(q) ||
          s.translation.toLowerCase().includes(q) ||
          s.name.includes(search.trim()) ||
          String(s.id) === q,
      )
    : quran;

  return (
    <div className="page">
      <header className="reader-header">
        <h1>{t.reader.title}</h1>
        <p className="section-sub">{t.reader.subtitle}</p>
        <input
          className="search"
          type="search"
          placeholder={t.reader.searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>
      <ol className="surah-list">
        {filtered.map((s) => (
          <li key={s.id}>
            <a className="surah-row card" href={`#/surah/${s.id}`}>
              <span className="surah-num">{s.id}</span>
              <span className="surah-info">
                <span className="surah-name">{s.transliteration}</span>
                <span className="surah-meta">
                  {s.translation} · {s.type === 'meccan' ? t.reader.meccan : t.reader.medinan} ·{' '}
                  {s.total_verses} {t.reader.versesWord}
                </span>
              </span>
              <span className="surah-ar" lang="ar" dir="rtl">
                {s.name}
              </span>
            </a>
          </li>
        ))}
      </ol>
      {filtered.length === 0 && <p className="loading">{t.reader.noMatch(search)}</p>}
    </div>
  );
}
