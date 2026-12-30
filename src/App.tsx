import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TodayView } from './components/TodayView';
import { WeekView } from './components/WeekView';
import { PracticeView } from './components/PracticeView';
import { LogbookView } from './components/LogbookView';
import { ToolsView } from './components/ToolsView';
import { MindfulnessView } from './components/MindfulnessView';
import { BackupModal } from './components/BackupModal';
import {
  AppView,
  DayKey,
  ExerciseEvaluation,
  JournalEntry,
  LogbookError,
  LogbookSelfTalk,
  LogbookVictory,
  MindfulnessCheckIn,
  NotebookState,
  SavedIgLink,
  ShoppingItem,
  TimerPresetId,
  ToolTab,
} from './types';
import {
  completionKey,
  createInitialState,
  getCurrentWeekId,
  getTodayDayKey,
  loadNotebookState,
  saveNotebookState,
} from './utils/storage';

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'today', label: 'Oggi' },
  { id: 'week', label: 'Settimana' },
  { id: 'practice', label: 'Esercizi' },
  { id: 'logbook', label: 'Diario di Bordo' },
  { id: 'mindfulness', label: 'Mindfulness' },
  { id: 'tools', label: 'Strumenti' },
];

export default function App() {
  const [state, setState] = useState<NotebookState>(() => loadNotebookState());
  const [todayKey] = useState<DayKey>(() => getTodayDayKey());
  const [weekId] = useState<string>(() => getCurrentWeekId());

  const [view, setView] = useState<AppView>('today');
  const [selectedDay, setSelectedDay] = useState<DayKey>(todayKey);
  const [practiceMode, setPracticeMode] = useState<'exercises' | 'journal'>('exercises');
  const [toolTab, setToolTab] = useState<ToolTab>('links');
  const [timerId, setTimerId] = useState<TimerPresetId>('thinking30');
  const [backupOpen, setBackupOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    saveNotebookState(state);
  }, [state]);

  const handleNavigate = (
    nextView: AppView,
    options?: {
      toolTab?: ToolTab;
      practiceMode?: 'exercises' | 'journal';
      timerId?: TimerPresetId;
    }
  ) => {
    setView(nextView);
    if (options?.toolTab) setToolTab(options.toolTab);
    if (options?.practiceMode) setPracticeMode(options.practiceMode);
    if (options?.timerId) setTimerId(options.timerId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompletion = (dayKey: DayKey, slotKey: string) => {
    const key = completionKey(weekId, dayKey, slotKey);
    setState((prev) => ({
      ...prev,
      completions: {
        ...prev.completions,
        [key]: !prev.completions[key],
      },
    }));
  };

  const updateSlotNote = (key: string, note: string) => {
    setState((prev) => ({
      ...prev,
      slotNotes: {
        ...prev.slotNotes,
        [key]: note,
      },
    }));
  };

  const saveExerciseResult = (
    id: string,
    answer: string,
    evaluation?: ExerciseEvaluation
  ) => {
    setState((prev) => ({
      ...prev,
      exerciseHistory: {
        ...prev.exerciseHistory,
        [id]: { answer, evaluation, updatedAt: new Date().toISOString() },
      },
    }));
  };

  const saveJournalEntry = (entry: JournalEntry) => {
    setState((prev) => ({
      ...prev,
      journalEntries: [entry, ...prev.journalEntries],
    }));
  };

  const deleteJournalEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((e) => e.id !== id),
    }));
  };

  const addIgLink = (link: SavedIgLink) => {
    setState((prev) => ({
      ...prev,
      savedLinks: [link, ...prev.savedLinks],
    }));
  };

  const toggleReviewedIg = (id: string) => {
    setState((prev) => ({
      ...prev,
      savedLinks: prev.savedLinks.map((l) =>
        l.id === id ? { ...l, reviewed: !l.reviewed } : l
      ),
    }));
  };

  const deleteIgLink = (id: string) => {
    setState((prev) => ({
      ...prev,
      savedLinks: prev.savedLinks.filter((l) => l.id !== id),
    }));
  };

  const toggleDigitalEnv = (id: string) => {
    setState((prev) => ({
      ...prev,
      checkedDigitalEnv: {
        ...prev.checkedDigitalEnv,
        [id]: !prev.checkedDigitalEnv[id],
      },
    }));
  };

  const addShoppingItem = (item: ShoppingItem) => {
    setState((prev) => ({
      ...prev,
      shoppingItems: [item, ...prev.shoppingItems],
    }));
  };

  const toggleShoppingItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      shoppingItems: prev.shoppingItems.map((i) =>
        i.id === id ? { ...i, checked: !i.checked } : i
      ),
    }));
  };

  const deleteShoppingItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      shoppingItems: prev.shoppingItems.filter((i) => i.id !== id),
    }));
  };

  const clearCheckedShopping = () => {
    setState((prev) => ({
      ...prev,
      shoppingItems: prev.shoppingItems.filter((i) => !i.checked),
    }));
  };

  const toggleLabel = (id: string) => {
    setState((prev) => ({
      ...prev,
      checkedLabels: {
        ...prev.checkedLabels,
        [id]: !prev.checkedLabels[id],
      },
    }));
  };

  const addLogbookError = (entry: LogbookError) => {
    setState((prev) => ({
      ...prev,
      logbookErrors: [entry, ...prev.logbookErrors],
    }));
  };

  const toggleErrorResolved = (id: string) => {
    setState((prev) => ({
      ...prev,
      logbookErrors: prev.logbookErrors.map((e) =>
        e.id === id ? { ...e, resolved: !e.resolved } : e
      ),
    }));
  };

  const deleteLogbookError = (id: string) => {
    setState((prev) => ({
      ...prev,
      logbookErrors: prev.logbookErrors.filter((e) => e.id !== id),
    }));
  };

  const addVictory = (entry: LogbookVictory) => {
    setState((prev) => ({
      ...prev,
      logbookVictories: [entry, ...prev.logbookVictories],
    }));
  };

  const deleteVictory = (id: string) => {
    setState((prev) => ({
      ...prev,
      logbookVictories: prev.logbookVictories.filter((v) => v.id !== id),
    }));
  };

  const addSelfTalk = (entry: LogbookSelfTalk) => {
    setState((prev) => ({
      ...prev,
      logbookSelfTalk: [entry, ...prev.logbookSelfTalk],
    }));
  };

  const deleteSelfTalk = (id: string) => {
    setState((prev) => ({
      ...prev,
      logbookSelfTalk: prev.logbookSelfTalk.filter((s) => s.id !== id),
    }));
  };

  const addMindfulnessCheckIn = (entry: MindfulnessCheckIn) => {
    setState((prev) => ({
      ...prev,
      mindfulnessCheckIns: [entry, ...prev.mindfulnessCheckIns],
    }));
  };

  const deleteMindfulnessCheckIn = (id: string) => {
    setState((prev) => ({
      ...prev,
      mindfulnessCheckIns: prev.mindfulnessCheckIns.filter((m) => m.id !== id),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Barra superiore a 3 zone pulite */}
      <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-sm border-b border-rule">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavigate('today')}
            className="font-display text-xl font-medium tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            Quaderno d'Inglese
          </button>

          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-5 text-sm text-ink-soft"
          >
            {NAV_ITEMS.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-coral text-ink font-medium'
                      : 'border-transparent hover:text-ink hover:border-rule-strong'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              className="px-4 py-2 text-xs font-medium text-white bg-coral rounded-lg hover:bg-coral-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Backup
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Apri menu"
              className="md:hidden p-2 rounded-lg text-ink border border-rule hover:bg-linen cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Menu mobile"
            className="md:hidden border-t border-rule bg-sheet px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-2 text-left text-sm rounded-lg cursor-pointer ${
                  view === item.id
                    ? 'bg-linen text-ink font-medium'
                    : 'text-ink-soft hover:bg-paper'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {view === 'today' && (
          <TodayView
            weekId={weekId}
            todayKey={todayKey}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
            state={state}
            onToggleCompletion={toggleCompletion}
            onUpdateSlotNote={updateSlotNote}
            onUpdateSaturdayClipNote={(note) =>
              setState((prev) => ({ ...prev, saturdayClipNote: note }))
            }
            onToggleReviewedIg={toggleReviewedIg}
            onNavigate={handleNavigate}
          />
        )}

        {view === 'week' && (
          <WeekView
            weekId={weekId}
            todayKey={todayKey}
            state={state}
            onToggleCompletion={toggleCompletion}
            onOpenDay={(d) => {
              setSelectedDay(d);
              handleNavigate('today');
            }}
          />
        )}

        {view === 'practice' && (
          <PracticeView
            mode={practiceMode}
            onModeChange={setPracticeMode}
            selectedDay={selectedDay}
            state={state}
            onSaveExerciseResult={saveExerciseResult}
            onSaveJournalEntry={saveJournalEntry}
            onDeleteJournalEntry={deleteJournalEntry}
          />
        )}

        {view === 'logbook' && (
          <LogbookView
            state={state}
            onAddError={addLogbookError}
            onToggleErrorResolved={toggleErrorResolved}
            onDeleteError={deleteLogbookError}
            onAddVictory={addVictory}
            onDeleteVictory={deleteVictory}
            onAddSelfTalk={addSelfTalk}
            onDeleteSelfTalk={deleteSelfTalk}
          />
        )}

        {view === 'mindfulness' && (
          <MindfulnessView
            state={state}
            onAddCheckIn={addMindfulnessCheckIn}
            onDeleteCheckIn={deleteMindfulnessCheckIn}
            onNavigate={handleNavigate}
          />
        )}

        {view === 'tools' && (
          <ToolsView
            activeTab={toolTab}
            onTabChange={setToolTab}
            activeTimerId={timerId}
            onTimerIdChange={setTimerId}
            state={state}
            onAddIgLink={addIgLink}
            onToggleReviewedIg={toggleReviewedIg}
            onDeleteIgLink={deleteIgLink}
            onToggleDigitalEnv={toggleDigitalEnv}
            onAddShoppingItem={addShoppingItem}
            onToggleShoppingItem={toggleShoppingItem}
            onDeleteShoppingItem={deleteShoppingItem}
            onClearCheckedShopping={clearCheckedShopping}
            onToggleLabel={toggleLabel}
            onOpenMindfulness={() => handleNavigate('mindfulness')}
          />
        )}
      </main>

      <footer className="border-t border-rule mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
          <span>
            Quaderno d'Inglese · Pratica quotidiana salvata localmente su questo browser.
          </span>
          <button
            type="button"
            onClick={() => setBackupOpen(true)}
            className="hover:text-ink underline underline-offset-4 cursor-pointer"
          >
            Esporta o importa il tuo taccuino
          </button>
        </div>
      </footer>

      <BackupModal
        open={backupOpen}
        onClose={() => setBackupOpen(false)}
        state={state}
        onImportState={(next) => setState(next)}
        onResetState={() => setState(createInitialState())}
      />
    </div>
  );
}
