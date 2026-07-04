# Rihla (رحلة) — A Guided Journey Through the Qur'an

A free, multilingual web app that makes the Qur'an approachable for anyone seeking closeness to Allah: six guided paths of small steps — read, listen, reflect — plus a full 114-surah reader.

## The Six Paths

1. **Path of Beginnings (البداية)** — first contact: Al-Fātiḥa, the surahs of refuge, Āyat al-Kursī, Allah's names and mercy.
2. **Path of Stories (القصص)** — Ibrāhīm, Yūsuf, Mūsā, Maryam, Yūnus, the People of the Cave.
3. **Path of the Heart (تزكية)** — patience, gratitude, trust, peace, repentance, sincerity, remembrance.
4. **Path of Character (الأخلاق)** — parents, justice, speech, generosity, the servants of the Merciful.
5. **Path of Big Questions (الفكر)** — purpose, cosmos, signs, death, judgment, free will.
6. **The Complete Reading (الختمة)** — the classical 30-juz' plan through the whole Qur'an.

Each step: a short introduction, curated verses (Uthmani Arabic + transliteration + translation in 10 languages), per-verse recitation audio, and one reflection question. Progress, streaks, and badges are stored locally in the browser — no accounts, no tracking.

## Sources

- **Arabic text**: Tanzil.net (Uthmani, Ḥafṣ ʿan ʿĀṣim) via the [quran-json](https://github.com/risan/quran-json) project v3.1.2 (jsDelivr CDN)
- **Translations**: Tanzil.net verified collection (English: Saheeh International) — en, fr, es, tr, id, ur, bn, ru, zh, sv
- **Audio**: Mishary Rashid Alafasy via EveryAyah.com
- Data is machine-validated on download: 114 surahs, 6,236 verses, canonical per-surah verse counts, no empty fields.

## Run it

```bash
npm install
npm run data:download   # downloads the Qur'an data into public/data/
npm run data:validate   # verifies scripture integrity + journey references
npm run dev             # http://localhost:5173
npm run build           # production build in dist/ (static, host anywhere)
```
