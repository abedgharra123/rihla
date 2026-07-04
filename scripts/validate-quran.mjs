// Validates the downloaded Qur'an data and the journey curation:
//  - each language file has exactly 114 surahs
//  - each surah has exactly the canonical (Kufan/Hafs) number of verses — 6,236 total
//  - every verse has non-empty Arabic text, translation, and transliteration
//  - every verse reference in the journey curation and juz table resolves to a real verse
import { readFile } from 'node:fs/promises';

const LANGS = ['en', 'fr', 'es', 'tr', 'id', 'ur', 'bn', 'ru', 'zh', 'sv'];

// Canonical verse counts per surah (Kufan count, Hafs 'an 'Asim — the standard mushaf)
const VERSE_COUNTS = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128,
  111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73,
  54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60,
  49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52,
  44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19,
  26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3,
  6, 3, 5, 4, 5, 6,
];

const TOTAL = VERSE_COUNTS.reduce((a, b) => a + b, 0);
if (TOTAL !== 6236) throw new Error(`Internal error: canonical table sums to ${TOTAL}, expected 6236`);

let failures = 0;
const fail = (msg) => { failures++; console.error(`  FAIL: ${msg}`); };

for (const lang of LANGS) {
  console.log(`Checking quran_${lang}.json ...`);
  const data = JSON.parse(await readFile(new URL(`../public/data/quran_${lang}.json`, import.meta.url), 'utf8'));
  if (data.length !== 114) fail(`${lang}: ${data.length} surahs (expected 114)`);
  let verseTotal = 0;
  for (const surah of data) {
    const expected = VERSE_COUNTS[surah.id - 1];
    if (surah.verses.length !== expected) {
      fail(`${lang}: surah ${surah.id} (${surah.transliteration}) has ${surah.verses.length} verses, expected ${expected}`);
    }
    verseTotal += surah.verses.length;
    for (const v of surah.verses) {
      if (!v.text?.trim()) fail(`${lang}: ${surah.id}:${v.id} empty Arabic text`);
      if (!v.translation?.trim()) fail(`${lang}: ${surah.id}:${v.id} empty translation`);
      if (!v.transliteration?.trim()) fail(`${lang}: ${surah.id}:${v.id} empty transliteration`);
    }
  }
  if (verseTotal !== 6236) fail(`${lang}: ${verseTotal} total verses (expected 6236)`);
  else console.log(`  ok: 114 surahs, 6236 verses, all fields present`);
}

// Validate journey curation references
console.log('Checking journey curation references ...');
const journey = JSON.parse(await readFile(new URL('../src/data/journey.json', import.meta.url), 'utf8'));
let refCount = 0;
for (const path of journey.paths) {
  for (const step of path.steps) {
    for (const ref of step.refs) {
      refCount++;
      const max = VERSE_COUNTS[ref.surah - 1];
      if (!max) fail(`${path.id}/${step.id}: surah ${ref.surah} does not exist`);
      else if (ref.from < 1 || ref.to > max || ref.from > ref.to) {
        fail(`${path.id}/${step.id}: ${ref.surah}:${ref.from}-${ref.to} out of range (surah has ${max} verses)`);
      }
    }
  }
}
console.log(`  ok: ${refCount} verse references checked`);

// Validate juz boundaries
console.log('Checking juz boundaries ...');
const juz = JSON.parse(await readFile(new URL('../src/data/juz.json', import.meta.url), 'utf8'));
if (juz.length !== 30) fail(`juz table has ${juz.length} entries, expected 30`);
for (const j of juz) {
  for (const point of [j.start, j.end]) {
    const max = VERSE_COUNTS[point.surah - 1];
    if (!max || point.ayah < 1 || point.ayah > max) fail(`juz ${j.n}: ${point.surah}:${point.ayah} out of range`);
  }
}
if (juz[0].start.surah !== 1 || juz[29].end.surah !== 114 || juz[29].end.ayah !== 6) {
  fail('juz table does not span 1:1 to 114:6');
}
console.log('  ok: 30 juz, all boundaries valid');

if (failures) {
  console.error(`\n${failures} validation failure(s).`);
  process.exit(1);
}
console.log('\nAll validation checks passed. The scripture data is complete and intact.');
