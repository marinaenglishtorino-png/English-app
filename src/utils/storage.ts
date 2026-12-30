import { DayKey, NotebookState } from '../types';

export const STORAGE_KEY = 'quaderno_inglese_b1_v1';

export function getTodayDayKey(): DayKey {
  const jsDay = new Date().getDay();
  const map: Record<number, DayKey> = {
    0: 'sunday',
    1: 'monday',
    2: 'tuesday',
    3: 'wednesday',
    4: 'thursday',
    5: 'friday',
    6: 'saturday',
  };
  return map[jsDay] ?? 'monday';
}

export function getCurrentWeekId(date = new Date()): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function completionKey(weekId: string, dayKey: DayKey, slotKey: string): string {
  return `${weekId}:${dayKey}:${slotKey}`;
}

export function createInitialState(): NotebookState {
  return {
    version: 1,
    completions: {},
    slotNotes: {},
    journalEntries: [],
    savedLinks: [],
    shoppingItems: [
      { id: 'shop-1', en: 'ground coffee', it: 'caffè macinato', category: 'Cucina', checked: false },
      { id: 'shop-2', en: 'cherry tomatoes', it: 'pomodorini', category: 'Frutta e Verdura', checked: false },
      { id: 'shop-3', en: 'dish soap', it: 'detersivo piatti', category: 'Casa', checked: false },
    ],
    checkedLabels: {},
    checkedDigitalEnv: {},
    exerciseHistory: {},
    customExercises: [],
    logbookErrors: [],
    logbookVictories: [],
    logbookSelfTalk: [],
    mindfulnessCheckIns: [],
    saturdayClipNote: '',
  };
}

export function loadNotebookState(): NotebookState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<NotebookState>;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      version: 1,
      completions: parsed.completions ?? base.completions,
      slotNotes: parsed.slotNotes ?? base.slotNotes,
      journalEntries: Array.isArray(parsed.journalEntries) ? parsed.journalEntries : base.journalEntries,
      savedLinks: Array.isArray(parsed.savedLinks) ? parsed.savedLinks : base.savedLinks,
      shoppingItems: Array.isArray(parsed.shoppingItems) ? parsed.shoppingItems : base.shoppingItems,
      checkedLabels: parsed.checkedLabels ?? base.checkedLabels,
      checkedDigitalEnv: parsed.checkedDigitalEnv ?? base.checkedDigitalEnv,
      exerciseHistory: parsed.exerciseHistory ?? base.exerciseHistory,
      customExercises: Array.isArray(parsed.customExercises) ? parsed.customExercises : base.customExercises,
      logbookErrors: Array.isArray(parsed.logbookErrors) ? parsed.logbookErrors : base.logbookErrors,
      logbookVictories: Array.isArray(parsed.logbookVictories) ? parsed.logbookVictories : base.logbookVictories,
      logbookSelfTalk: Array.isArray(parsed.logbookSelfTalk) ? parsed.logbookSelfTalk : base.logbookSelfTalk,
      mindfulnessCheckIns: Array.isArray(parsed.mindfulnessCheckIns) ? parsed.mindfulnessCheckIns : base.mindfulnessCheckIns,
      saturdayClipNote: typeof parsed.saturdayClipNote === 'string' ? parsed.saturdayClipNote : '',
    };
  } catch {
    return createInitialState();
  }
}

export function saveNotebookState(state: NotebookState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignora errori di quota localStorage
  }
}

export function sanitizeExternalUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function speakEnglish(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Nessuna azione se SpeechSynthesis non è disponibile
  }
}

export function formatItalianDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('it-IT', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function exportNotebookJson(state: NotebookState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `quaderno-inglese-backup-${today}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
