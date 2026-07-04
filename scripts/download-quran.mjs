// Downloads the complete Qur'an (Arabic Uthmani text from Tanzil.net, plus
// transliteration and 10 translations) from the quran-json project via jsDelivr.
// Source: https://github.com/risan/quran-json (text compiled from Tanzil.net,
// the academically verified Qur'an text project).
import { mkdir, writeFile } from 'node:fs/promises';

const VERSION = '3.1.2';
const LANGS = ['en', 'fr', 'es', 'tr', 'id', 'ur', 'bn', 'ru', 'zh', 'sv'];
const BASE = `https://cdn.jsdelivr.net/npm/quran-json@${VERSION}/dist`;
const OUT_DIR = new URL('../public/data/', import.meta.url);

async function fetchWithRetry(url, tries = 3) {
  let lastErr;
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      console.warn(`  attempt ${i}/${tries} failed: ${err.message}`);
      await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
  throw new Error(`Failed to download ${url}: ${lastErr.message}`);
}

await mkdir(OUT_DIR, { recursive: true });

// The per-language full files carry Arabic text + translation; transliteration
// ships as a separate edition, so fetch it once and merge it into every file.
process.stdout.write('Downloading quran_transliteration.json ... ');
const translitData = JSON.parse(await fetchWithRetry(`${BASE}/quran_transliteration.json`));
const translit = new Map(); // "surah:ayah" -> transliteration
for (const surah of translitData) {
  for (const v of surah.verses) translit.set(`${surah.id}:${v.id}`, v.transliteration);
}
console.log(`ok (${translit.size} verses)`);

for (const lang of LANGS) {
  const url = `${BASE}/quran_${lang}.json`;
  process.stdout.write(`Downloading quran_${lang}.json ... `);
  const data = JSON.parse(await fetchWithRetry(url));
  if (!Array.isArray(data) || data.length !== 114) {
    throw new Error(`quran_${lang}.json: expected 114 surahs, got ${Array.isArray(data) ? data.length : typeof data}`);
  }
  for (const surah of data) {
    for (const v of surah.verses) v.transliteration = translit.get(`${surah.id}:${v.id}`) ?? '';
  }
  const text = JSON.stringify(data);
  await writeFile(new URL(`quran_${lang}.json`, OUT_DIR), text);
  console.log(`ok (${(text.length / 1e6).toFixed(1)} MB)`);
}

console.log('\nAll downloads complete. Run "npm run data:validate" to verify integrity.');
