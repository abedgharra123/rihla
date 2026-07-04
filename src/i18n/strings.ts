export type UiLang = 'en' | 'ar';

export interface Strings {
  nav: { journey: string; reader: string; about: string };
  controls: {
    translationLangLabel: string;
    uiLangAria: string;
    translitOn: string;
    translitOff: string;
    translitAria: string;
    themeToDark: string;
    themeToLight: string;
    themeAria: string;
  };
  footer: string;
  sourcesLink: string;
  backChevron: string;
  loadError: string;
  loading: string;
  home: {
    heroSub: string;
    dailyLabel: string;
    streakLabel: string;
    stepsLabel: string;
    juzLabel: string;
    pathsHeading: string;
    pathsSub: string;
    completed: string;
    continueLabel: string;
    beginLabel: string;
  };
  path: {
    allPaths: string;
    steps: (done: number, total: number) => string;
    badgeEarned: (badge: string) => string;
    notFound: string;
    khatmaIntro: string;
    juzProgress: (done: number) => string;
    khatmaBadgeEarned: (badge: string) => string;
    juzLabel: (n: number) => string;
    markRead: string;
    markUnread: string;
    markReadAria: (n: number) => string;
    markUnreadAria: (n: number) => string;
    readLink: string;
    stepChevron: string;
  };
  step: {
    stepCount: (n: number, total: number) => string;
    playAll: string;
    stopRecitation: string;
    verseWord: (from: number, to: number) => string;
    surahLabel: string;
    reflectLabel: string;
    markComplete: string;
    completedUndo: string;
    pathCompleteBadge: (badge: string) => string;
    previous: string;
    nextStep: string;
    finishPath: string;
    notFound: string;
  };
  reader: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    noMatch: (q: string) => string;
    meccan: string;
    medinan: string;
    versesWord: string;
  };
  surah: {
    backToReader: string;
    playWhole: string;
    stopRecitation: string;
    notFound: string;
    prev: (n: number) => string;
    next: (n: number) => string;
  };
  verse: {
    playAria: string;
    stopAria: string;
  };
  badges: {
    firstLight: string;
    firstLightHint: string;
    companion: string;
    companionHint: string;
    khatmaHint: string;
    pathHint: (name: string) => string;
  };
  khatma: { name: string; tagline: string; badge: string };
}

export const STRINGS: Record<UiLang, Strings> = {
  en: {
    nav: { journey: 'Journey', reader: 'Reader', about: 'About' },
    controls: {
      translationLangLabel: 'Translation language',
      uiLangAria: 'Interface language',
      translitOn: 'Hide transliteration',
      translitOff: 'Show transliteration',
      translitAria: 'Toggle transliteration',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      themeAria: 'Toggle theme',
    },
    footer: "Qur'an text: Tanzil.net · Recitation: Mishary Alafasy via EveryAyah.com ·",
    sourcesLink: 'Sources & authenticity',
    backChevron: '←',
    loadError: "Could not load the Qur'an data. Please check your connection and reload.",
    loading: "Loading the Qur'an…",
    home: {
      heroSub:
        "A guided journey through the Qur'an — read, listen, and reflect, one small step at a time. For anyone, anywhere, seeking closeness to Allah.",
      dailyLabel: 'Verse of the day',
      streakLabel: 'day streak',
      stepsLabel: 'steps completed',
      juzLabel: "juz' read",
      pathsHeading: 'The Six Paths',
      pathsSub: 'Follow them in order, or begin wherever your heart pulls you. Each step takes about ten minutes.',
      completed: 'Completed ✓',
      continueLabel: 'Continue →',
      beginLabel: 'Begin →',
    },
    path: {
      allPaths: '← All paths',
      steps: (done, total) => `${done}/${total} steps`,
      badgeEarned: (badge) => `✦ Badge earned: ${badge}`,
      notFound: 'This path does not exist. Return to the journey.',
      khatmaIntro:
        "For over fourteen centuries, Muslims have read the Qur'an in thirty portions — one juz' each day of a month. Read each portion in the Reader at your own pace, then mark it here. There is no deadline; the Prophet ﷺ taught that the most beloved deeds are the most consistent, even if small.",
      juzProgress: (done) => `${done}/30 juz'`,
      khatmaBadgeEarned: (badge) => `✦ Badge earned: ${badge} — may it be blessed`,
      juzLabel: (n) => `Juz' ${n}`,
      markRead: 'Mark as read',
      markUnread: 'Mark as unread',
      markReadAria: (n) => `Mark juz' ${n} as read`,
      markUnreadAria: (n) => `Mark juz' ${n} as unread`,
      readLink: 'Read →',
      stepChevron: '→',
    },
    step: {
      stepCount: (n, total) => `Step ${n} of ${total}`,
      playAll: '▶ Play all verses',
      stopRecitation: '◼ Stop recitation',
      verseWord: (from, to) => (from === to ? `verse ${from}` : `verses ${from}–${to}`),
      surahLabel: 'Sūrat',
      reflectLabel: 'Pause and reflect',
      markComplete: 'Mark this step complete',
      completedUndo: '✓ Completed — tap to undo',
      pathCompleteBadge: (badge) => `✦ Path complete — badge earned: ${badge}`,
      previous: '← Previous',
      nextStep: 'Next step →',
      finishPath: 'Finish path →',
      notFound: 'This step does not exist. Return to the journey.',
    },
    reader: {
      title: 'The Reader',
      subtitle: "All 114 surahs of the Qur'an — Arabic text, transliteration, translation, and recitation.",
      searchPlaceholder: 'Search by name or number… (e.g. Yusuf, The Opener, 55)',
      noMatch: (q) => `No surah matches "${q}".`,
      meccan: 'meccan',
      medinan: 'medinan',
      versesWord: 'verses',
    },
    surah: {
      backToReader: '← The Reader',
      playWhole: '▶ Play the whole surah',
      stopRecitation: '◼ Stop recitation',
      notFound: 'This surah does not exist. Back to the Reader.',
      prev: (n) => `← Surah ${n}`,
      next: (n) => `Surah ${n} →`,
    },
    verse: {
      playAria: 'Play recitation',
      stopAria: 'Stop recitation',
    },
    badges: {
      firstLight: 'First Light',
      firstLightHint: 'Complete your first step',
      companion: "Companion of the Qur'an",
      companionHint: 'Complete all five guided paths',
      khatmaHint: "Read all 30 juz' of the Qur'an",
      pathHint: (name) => `Complete the ${name}`,
    },
    khatma: {
      name: 'The Complete Reading',
      tagline: "The classical path: the whole Qur'an in 30 portions, one juz' at a time.",
      badge: 'Al-Khatma',
    },
  },
  ar: {
    nav: { journey: 'الرحلة', reader: 'القارئ', about: 'حول' },
    controls: {
      translationLangLabel: 'لغة الترجمة',
      uiLangAria: 'لغة الواجهة',
      translitOn: 'إخفاء الكتابة الصوتية',
      translitOff: 'إظهار الكتابة الصوتية',
      translitAria: 'تبديل الكتابة الصوتية',
      themeToDark: 'التبديل إلى الوضع الداكن',
      themeToLight: 'التبديل إلى الوضع الفاتح',
      themeAria: 'تبديل المظهر',
    },
    footer: 'نص القرآن: Tanzil.net · التلاوة: مشاري العفاسي عبر EveryAyah.com ·',
    sourcesLink: 'المصادر والموثوقية',
    backChevron: '→',
    loadError: 'تعذّر تحميل بيانات القرآن. يرجى التحقق من اتصالك وإعادة تحميل الصفحة.',
    loading: 'جارٍ تحميل القرآن…',
    home: {
      heroSub:
        'رحلة موجّهة عبر القرآن الكريم — اقرأ، واستمع، وتأمّل، خطوة صغيرة في كل مرة. لكل من يبحث عن القرب من الله، في أي مكان.',
      dailyLabel: 'آية اليوم',
      streakLabel: 'يوم متتالٍ',
      stepsLabel: 'خطوة مكتملة',
      juzLabel: 'جزء مقروء',
      pathsHeading: 'المسارات الستة',
      pathsSub: 'اتبعها بالترتيب، أو ابدأ من حيث يشدّك قلبك. كل خطوة تستغرق نحو عشر دقائق.',
      completed: 'مكتمل ✓',
      continueLabel: 'متابعة ←',
      beginLabel: 'ابدأ ←',
    },
    path: {
      allPaths: 'كل المسارات →',
      steps: (done, total) => `${done}/${total} خطوات`,
      badgeEarned: (badge) => `✦ تم الحصول على وسام: ${badge}`,
      notFound: 'هذا المسار غير موجود. عد إلى الرحلة.',
      khatmaIntro:
        'على مدى أكثر من أربعة عشر قرنًا، دأب المسلمون على قراءة القرآن في ثلاثين جزءًا — جزء واحد كل يوم من الشهر. اقرأ كل جزء في صفحة القارئ بالوتيرة التي تناسبك، ثم علّمه هنا. لا موعد نهائي؛ فقد علّمنا النبي ﷺ أن أحب الأعمال إلى الله أدومها وإن قلّ.',
      juzProgress: (done) => `${done}/30 جزء`,
      khatmaBadgeEarned: (badge) => `✦ تم الحصول على وسام: ${badge} — بارك الله فيه`,
      juzLabel: (n) => `الجزء ${n}`,
      markRead: 'وضع علامة كمقروء',
      markUnread: 'وضع علامة كغير مقروء',
      markReadAria: (n) => `وضع علامة على الجزء ${n} كمقروء`,
      markUnreadAria: (n) => `وضع علامة على الجزء ${n} كغير مقروء`,
      readLink: 'اقرأ ←',
      stepChevron: '←',
    },
    step: {
      stepCount: (n, total) => `الخطوة ${n} من ${total}`,
      playAll: '▶ تشغيل كل الآيات',
      stopRecitation: '◼ إيقاف التلاوة',
      verseWord: (from, to) => (from === to ? `الآية ${from}` : `الآيات ${from}–${to}`),
      surahLabel: 'سورة',
      reflectLabel: 'توقف وتأمّل',
      markComplete: 'أكمل هذه الخطوة',
      completedUndo: '✓ تم الإكمال — اضغط للتراجع',
      pathCompleteBadge: (badge) => `✦ اكتمل المسار — تم الحصول على وسام: ${badge}`,
      previous: 'السابق →',
      nextStep: '← الخطوة التالية',
      finishPath: '← إنهاء المسار',
      notFound: 'هذه الخطوة غير موجودة. عد إلى الرحلة.',
    },
    reader: {
      title: 'القارئ',
      subtitle: 'سور القرآن الكريم كلها، الـ 114 — النص العربي، والكتابة الصوتية، والترجمة، والتلاوة.',
      searchPlaceholder: 'ابحث بالاسم أو الرقم… (مثال: يوسف، الفاتحة، 55)',
      noMatch: (q) => `لا توجد سورة تطابق "${q}".`,
      meccan: 'مكية',
      medinan: 'مدنية',
      versesWord: 'آية',
    },
    surah: {
      backToReader: '→ القارئ',
      playWhole: '▶ تشغيل السورة كاملة',
      stopRecitation: '◼ إيقاف التلاوة',
      notFound: 'هذه السورة غير موجودة. العودة إلى القارئ.',
      prev: (n) => `السورة ${n} →`,
      next: (n) => `← السورة ${n}`,
    },
    verse: {
      playAria: 'تشغيل التلاوة',
      stopAria: 'إيقاف التلاوة',
    },
    badges: {
      firstLight: 'النور الأول',
      firstLightHint: 'أكمل خطوتك الأولى',
      companion: 'رفيق القرآن',
      companionHint: 'أكمل المسارات الخمسة الموجّهة كلها',
      khatmaHint: 'اقرأ الثلاثين جزءًا من القرآن كاملة',
      pathHint: (name) => `أكمل ${name}`,
    },
    khatma: {
      name: 'الختمة الكاملة',
      tagline: 'المسار التقليدي: القرآن كاملًا في ثلاثين جزءًا، جزءًا في كل مرة.',
      badge: 'الختمة',
    },
  },
};
