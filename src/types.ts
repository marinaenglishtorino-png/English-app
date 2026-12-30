export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type SlotKey = 'morning' | 'daytime' | 'evening';

export type AppView = 'today' | 'week' | 'practice' | 'logbook' | 'mindfulness' | 'tools';

export type ToolTab =
  | 'links'
  | 'ig'
  | 'hobbies'
  | 'shopping'
  | 'labeling'
  | 'timers'
  | 'tandem';

export interface CuratedLink {
  id: string;
  label: string;
  url: string;
  category: 'podcast' | 'video' | 'speaking' | 'music' | 'listening' | 'pronunciation' | 'exercises';
  descriptionIt: string;
  whenToUseIt: string;
}

export interface RoutineSlot {
  key: SlotKey;
  labelIt: string;
  durationIt: string;
  titleIt: string;
  descriptionIt: string;
  tipsIt: string[];
  linkIds: string[];
  quickAction?: {
    labelIt: string;
    targetView: AppView;
    toolTab?: ToolTab;
    practiceMode?: 'exercises' | 'journal';
    timerId?: TimerPresetId;
  };
  secondaryAction?: {
    labelIt: string;
    targetView: AppView;
    toolTab?: ToolTab;
  };
  isFreeBreak?: boolean;
}

export interface DayRoutine {
  key: DayKey;
  jsDay: number; // 0 = Sun ... 6 = Sat
  labelIt: string;
  shortIt: string;
  subtitleIt: string;
  focusTagIt: string;
  slots: RoutineSlot[];
  journalPromptEn?: string;
  journalDurationIt?: string;
}

export type TimerPresetId = 'thinking30' | 'microShadow2' | 'shadow5';

export interface ExerciseItem {
  id: string;
  titleIt: string;
  theme: string;
  type: 'fill' | 'choice' | 'rewrite';
  promptEn: string;
  hintIt: string;
  options: string[];
  answer: string;
  explanationIt: string;
}

export interface ExerciseEvaluation {
  isGood: boolean;
  scoreLabel: string;
  feedbackIt: string;
  suggestedAnswer: string;
  tipIt: string;
}

export interface JournalFeedback {
  improvedVersion: string;
  praiseIt: string;
  corrections: Array<{
    original: string;
    corrected: string;
    explanationIt: string;
  }>;
  usefulExpressions: Array<{
    phrase: string;
    meaningIt: string;
    example: string;
  }>;
}

export interface JournalEntry {
  id: string;
  dateIso: string;
  dayKey: DayKey;
  promptEn: string;
  text: string;
  feedback?: JournalFeedback;
}

export interface SavedIgLink {
  id: string;
  title: string;
  url: string;
  keyword: string;
  noteIt: string;
  reviewed: boolean;
  createdAt: string;
}

export interface ShoppingItem {
  id: string;
  en: string;
  it: string;
  category: 'Cucina' | 'Frutta e Verdura' | 'Casa' | 'Altro';
  checked: boolean;
}

export type ErrorCategory = 'linguistic' | 'emotional';

export interface LogbookError {
  id: string;
  dateIso: string;
  description: string;
  category: ErrorCategory;
  action: string;
  resolved: boolean;
}

export type VictoryType = 'word' | 'message' | 'situation' | 'phrase';

export interface LogbookVictory {
  id: string;
  dateIso: string;
  type: VictoryType;
  text: string;
  detail?: string;
}

export interface LogbookSelfTalk {
  id: string;
  dateIso: string;
  oldThought: string;
  newThought: string;
  microAction?: string;
}

export interface MindfulnessCheckIn {
  id: string;
  dateIso: string;
  phase: 'before' | 'after';
  practice: 'box' | '4-7' | 'autogenic' | 'awareness';
  mood: string;
  note: string;
}

export interface NotebookState {
  version: number;
  completions: Record<string, boolean>; // key: `${weekId}:${dayKey}:${slotKey}`
  slotNotes: Record<string, string>;
  journalEntries: JournalEntry[];
  savedLinks: SavedIgLink[];
  shoppingItems: ShoppingItem[];
  checkedLabels: Record<string, boolean>;
  checkedDigitalEnv: Record<string, boolean>;
  exerciseHistory: Record<string, { answer: string; evaluation?: ExerciseEvaluation; updatedAt: string }>;
  customExercises: ExerciseItem[];
  logbookErrors: LogbookError[];
  logbookVictories: LogbookVictory[];
  logbookSelfTalk: LogbookSelfTalk[];
  mindfulnessCheckIns: MindfulnessCheckIn[];
  saturdayClipNote: string;
}
