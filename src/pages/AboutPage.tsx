export default function AboutPage() {
  return (
    <div className="page about">
      <h1>About Rihla</h1>
      <p>
        <em>Rihla</em> (رحلة) means <em>journey</em>. This app exists for one purpose: to make the
        Qur'an approachable for anyone, anywhere, who wants to draw closer to Allah — whether you
        are opening it for the first time or returning to it after years.
      </p>

      <h2>The text and its sources</h2>
      <p>
        The Arabic text is the standard Uthmani script mushaf (Ḥafṣ ʿan ʿĀṣim) from the{' '}
        <a href="https://tanzil.net" target="_blank" rel="noreferrer">
          Tanzil project
        </a>
        , the academically verified digital Qur'an text used by applications worldwide. It is
        packaged by the open-source{' '}
        <a href="https://github.com/risan/quran-json" target="_blank" rel="noreferrer">
          quran-json
        </a>{' '}
        project (v3.1.2) together with transliteration and translations from Tanzil's verified
        collection — the English translation is Saheeh International. On every download the data is
        machine-checked: 114 surahs, 6,236 verses, no verse empty or missing. Not a letter of the
        scripture text in this app was typed by hand.
      </p>
      <p>
        Recitation audio is by Sheikh Mishary Rashid Alafasy, streamed from{' '}
        <a href="https://everyayah.com" target="_blank" rel="noreferrer">
          EveryAyah.com
        </a>
        .
      </p>

      <h2>What the journey is — and is not</h2>
      <p>
        The six paths, step introductions, and reflection questions are editorial aids: signposts
        pointing at the text, chosen to give a newcomer a gentle, honest route through the Book.
        They are <strong>not</strong> tafsīr (scholarly exegesis) and never replace it. The verses
        speak for themselves; everything else here is just a hand on your shoulder saying
        “start here.” For deeper study, sit with qualified teachers and established works of
        tafsīr.
      </p>
      <p>
        A translation is always an interpretation of the Arabic, not the Qur'an itself. If a verse
        moves you, that is an invitation to go deeper into the original.
      </p>

      <h2>Your progress, your privacy</h2>
      <p>
        Everything — completed steps, streaks, badges — is stored only in your own browser. There
        are no accounts, no servers, no tracking. This journey is between you and your Lord.
      </p>

      <p className="closing" dir="rtl" lang="ar">
        وَٱلَّذِينَ جَـٰهَدُوا۟ فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا
      </p>
      <p className="closing-trans">
        “And those who strive for Us — We will surely guide them to Our ways.” (29:69)
      </p>
    </div>
  );
}
