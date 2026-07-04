import type { JourneyPath } from '../data/journey';
import type { Strings } from '../i18n/strings';

export interface Progress {
  steps: Record<string, string>; // stepId -> ISO date completed
  juz: Record<string, string>; // juz number -> ISO date completed
  streak: { last: string; count: number };
}

const KEY = 'rihla.progress.v1';

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return { steps: p.steps ?? {}, juz: p.juz ?? {}, streak: p.streak ?? { last: '', count: 0 } };
    }
  } catch {
    // corrupted storage — start fresh
  }
  return { steps: {}, juz: {}, streak: { last: '', count: 0 } };
}

function save(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p));
}

function dateStr(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function bumpStreak(p: Progress) {
  const today = dateStr(new Date());
  if (p.streak.last === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  p.streak.count = p.streak.last === dateStr(yesterday) ? p.streak.count + 1 : 1;
  p.streak.last = today;
}

export function toggleStep(stepId: string): Progress {
  const p = loadProgress();
  if (p.steps[stepId]) {
    delete p.steps[stepId];
  } else {
    p.steps[stepId] = new Date().toISOString();
    bumpStreak(p);
  }
  save(p);
  return p;
}

export function toggleJuz(n: number): Progress {
  const p = loadProgress();
  const key = String(n);
  if (p.juz[key]) {
    delete p.juz[key];
  } else {
    p.juz[key] = new Date().toISOString();
    bumpStreak(p);
  }
  save(p);
  return p;
}

// A streak only counts if it is still alive (last activity today or yesterday)
export function currentStreak(p: Progress): number {
  const today = dateStr(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return p.streak.last === today || p.streak.last === dateStr(yesterday) ? p.streak.count : 0;
}

export interface Badge {
  id: string;
  name: string;
  hint: string;
  earned: boolean;
}

export function computeBadges(p: Progress, paths: JourneyPath[], t: Strings, khatmaBadge: string): Badge[] {
  const pathDone = (path: JourneyPath) => path.steps.every((s) => Boolean(p.steps[s.id]));
  const badges: Badge[] = [
    {
      id: 'first-step',
      name: t.badges.firstLight,
      hint: t.badges.firstLightHint,
      earned: Object.keys(p.steps).length > 0,
    },
  ];
  for (const path of paths) {
    badges.push({ id: path.id, name: path.badge, hint: t.badges.pathHint(path.name), earned: pathDone(path) });
  }
  badges.push({
    id: 'companion',
    name: t.badges.companion,
    hint: t.badges.companionHint,
    earned: paths.every(pathDone),
  });
  badges.push({
    id: 'khatma',
    name: khatmaBadge,
    hint: t.badges.khatmaHint,
    earned: Object.keys(p.juz).length === 30,
  });
  return badges;
}
