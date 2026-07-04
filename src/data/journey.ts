import journeyRaw from './journey.json';
import juzRaw from './juz.json';
import journeyArRaw from './journey.ar.json';

export interface VerseRef {
  surah: number;
  from: number;
  to: number;
}

export interface Step {
  id: string;
  title: string;
  intro: string;
  refs: VerseRef[];
  reflection: string;
}

export interface JourneyPath {
  id: string;
  name: string;
  arabicName: string;
  tagline: string;
  badge: string;
  color: string;
  steps: Step[];
}

export const paths: JourneyPath[] = journeyRaw.paths;

export interface JuzEntry {
  n: number;
  start: { surah: number; ayah: number };
  end: { surah: number; ayah: number };
}

export const juzList: JuzEntry[] = juzRaw;

// The sixth path — reading the whole Qur'an, juz' by juz' — is tracked
// separately from the curated paths.
export const KHATMA = {
  id: 'khatma',
  name: 'The Complete Reading',
  arabicName: 'الخَتمَة',
  tagline: "The classical path: the whole Qur'an in 30 portions, one juz' at a time.",
  badge: 'Al-Khatma',
  color: '#a16207',
};

export function refLabel(ref: VerseRef): string {
  return ref.from === ref.to ? `${ref.surah}:${ref.from}` : `${ref.surah}:${ref.from}–${ref.to}`;
}

interface ArStepOverride {
  title: string;
  intro: string;
  reflection: string;
}
interface ArPathOverride {
  name: string;
  tagline: string;
  badge: string;
  steps: Record<string, ArStepOverride>;
}
const journeyAr: Record<string, ArPathOverride> = journeyArRaw;

export function localizePaths(uiLang: string): JourneyPath[] {
  if (uiLang !== 'ar') return paths;
  return paths.map((path) => {
    const override = journeyAr[path.id];
    if (!override) return path;
    return {
      ...path,
      name: override.name,
      tagline: override.tagline,
      badge: override.badge,
      steps: path.steps.map((step) => {
        const stepOverride = override.steps[step.id];
        return stepOverride ? { ...step, ...stepOverride } : step;
      }),
    };
  });
}

export function firstIncompleteStep(path: JourneyPath, completed: Record<string, string>): number {
  const idx = path.steps.findIndex((s) => !completed[s.id]);
  return idx === -1 ? path.steps.length : idx + 1; // 1-based step number
}
