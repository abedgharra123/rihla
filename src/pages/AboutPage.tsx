import { useApp } from '../lib/context';

const content = {
  en: {
    title: 'About Rihla',
    intro: (
      <>
        <em>Rihla</em> (رحلة) means <em>journey</em>. This app exists for one purpose: to make the
        Qur'an approachable for anyone, anywhere, who wants to draw closer to Allah — whether you
        are opening it for the first time or returning to it after years.
      </>
    ),
    sourcesHeading: 'The text and its sources',
    sourcesP1: (
      <>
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
        collection — the English translation is Saheeh International. On every download the data
        is machine-checked: 114 surahs, 6,236 verses, no verse empty or missing. Not a letter of
        the scripture text in this app was typed by hand.
      </>
    ),
    sourcesP2: (
      <>
        Recitation audio is by Sheikh Mishary Rashid Alafasy, streamed from{' '}
        <a href="https://everyayah.com" target="_blank" rel="noreferrer">
          EveryAyah.com
        </a>
        .
      </>
    ),
    journeyHeading: 'What the journey is — and is not',
    journeyP1: (
      <>
        The six paths, step introductions, and reflection questions are editorial aids: signposts
        pointing at the text, chosen to give a newcomer a gentle, honest route through the Book.
        They are <strong>not</strong> tafsīr (scholarly exegesis) and never replace it. The verses
        speak for themselves; everything else here is just a hand on your shoulder saying "start
        here." For deeper study, sit with qualified teachers and established works of tafsīr.
      </>
    ),
    journeyP2:
      'A translation is always an interpretation of the Arabic, not the Qur\'an itself. If a verse moves you, that is an invitation to go deeper into the original.',
    privacyHeading: 'Your progress, your privacy',
    privacyP:
      'Everything — completed steps, streaks, badges — is stored only in your own browser. There are no accounts, no servers, no tracking. This journey is between you and your Lord.',
    closingRef: '29:69 — Sūrat Al-Ankabūt',
  },
  ar: {
    title: 'عن رحلة',
    intro: (
      <>
        <em>رحلة</em> هذا هو اسم التطبيق ومعناه. يوجد هذا التطبيق لغرض واحد: أن يجعل القرآن الكريم
        في متناول كل من يريد التقرب إلى الله، في أي مكان — سواء كنت تفتحه لأول مرة أو تعود إليه بعد
        سنوات.
      </>
    ),
    sourcesHeading: 'النص ومصادره',
    sourcesP1: (
      <>
        النص العربي هو مصحف الرواية العثمانية القياسي (رواية حفص عن عاصم) من{' '}
        <a href="https://tanzil.net" target="_blank" rel="noreferrer">
          مشروع تنزيل (Tanzil)
        </a>
        ، وهو النص الرقمي للقرآن الموثّق أكاديميًا والمستخدم في تطبيقات حول العالم. يُقدَّم عبر
        مشروع{' '}
        <a href="https://github.com/risan/quran-json" target="_blank" rel="noreferrer">
          quran-json
        </a>{' '}
        مفتوح المصدر (الإصدار 3.1.2) مع الكتابة الصوتية والترجمات من مجموعة تنزيل الموثوقة — والترجمة
        الإنجليزية هي ترجمة صحيح إنترناشونال (Saheeh International). عند كل عملية تنزيل، يتم التحقق
        آليًا من البيانات: 114 سورة، و6236 آية، دون أي آية ناقصة أو فارغة. لم يُكتب حرف واحد من نص
        المصحف في هذا التطبيق يدويًا.
      </>
    ),
    sourcesP2: (
      <>
        التلاوة الصوتية للشيخ مشاري بن راشد العفاسي، وتُبَثّ من{' '}
        <a href="https://everyayah.com" target="_blank" rel="noreferrer">
          EveryAyah.com
        </a>
        .
      </>
    ),
    journeyHeading: 'ما هي هذه الرحلة — وما ليست عليه',
    journeyP1: (
      <>
        المسارات الستة، ومقدمات الخطوات، وأسئلة التأمل هي أدوات تحريرية مساعدة: لافتات إرشادية تشير
        إلى النص، اختيرت لتمنح القادم الجديد طريقًا لطيفًا وصادقًا عبر الكتاب. وهي <strong>ليست</strong>{' '}
        تفسيرًا علميًا، ولا تحل محله أبدًا. الآيات تتحدث عن نفسها؛ وكل ما هنا سوى ذلك هو مجرد يد على
        كتفك تقول «ابدأ من هنا». للدراسة الأعمق، اجلس إلى معلمين مؤهلين وكتب تفسير معتمدة.
      </>
    ),
    journeyP2:
      'الترجمة دائمًا تفسير للنص العربي، وليست القرآن نفسه. إن حرّكت آية قلبك، فتلك دعوة للتعمق أكثر في الأصل.',
    privacyHeading: 'تقدّمك، وخصوصيتك',
    privacyP:
      'كل شيء — الخطوات المكتملة، السلاسل المتتالية، الأوسمة — يُحفظ في متصفحك فقط. لا حسابات، لا خوادم، لا تتبع. هذه الرحلة بينك وبين ربك.',
    closingRef: '٢٩:٦٩ — سورة العنكبوت',
  },
};

export default function AboutPage() {
  const { uiLang } = useApp();
  const c = content[uiLang];
  return (
    <div className="page about">
      <h1>{c.title}</h1>
      <p>{c.intro}</p>

      <h2>{c.sourcesHeading}</h2>
      <p>{c.sourcesP1}</p>
      <p>{c.sourcesP2}</p>

      <h2>{c.journeyHeading}</h2>
      <p>{c.journeyP1}</p>
      <p>{c.journeyP2}</p>

      <h2>{c.privacyHeading}</h2>
      <p>{c.privacyP}</p>

      <p className="closing" dir="rtl" lang="ar">
        وَٱلَّذِينَ جَـٰهَدُوا۟ فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا
      </p>
      <p className="closing-trans">{c.closingRef}</p>
    </div>
  );
}
