export interface Verse {
  id: number;
  text: string;
  translation: string;
  transliteration: string;
}

export interface Surah {
  id: number;
  name: string; // Arabic name
  transliteration: string;
  translation: string; // translated name
  type: string; // meccan | medinan
  total_verses: number;
  verses: Verse[];
}

export const LANGUAGES: { code: string; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'ur', label: 'اردو' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ru', label: 'Русский' },
  { code: 'zh', label: '中文' },
  { code: 'sv', label: 'Svenska' },
];

// Languages whose translation text reads right-to-left
export const RTL_LANGS = new Set(['ur']);

const cache = new Map<string, Promise<Surah[]>>();

export function loadQuran(lang: string): Promise<Surah[]> {
  if (!cache.has(lang)) {
    const promise = fetch(`${import.meta.env.BASE_URL}data/quran_${lang}.json`).then((res) => {
      if (!res.ok) throw new Error(`Failed to load Qur'an data (${res.status})`);
      return res.json() as Promise<Surah[]>;
    });
    promise.catch(() => cache.delete(lang)); // allow retry after a failed load
    cache.set(lang, promise);
  }
  return cache.get(lang)!;
}

const pad3 = (n: number) => String(n).padStart(3, '0');

// Per-verse recitation by Mishary Rashid Alafasy, hosted by EveryAyah.com
export function audioUrl(surah: number, ayah: number): string {
  return `https://everyayah.com/data/Alafasy_128kbps/${pad3(surah)}${pad3(ayah)}.mp3`;
}
