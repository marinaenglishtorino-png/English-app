import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  RefreshCw,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  CHALLENGE_FORMATS,
  CHALLENGE_STRUCTURES,
  CHALLENGE_TOPICS,
  CURATED_LINKS,
  DAY_BY_KEY,
  INITIAL_EXERCISES,
} from '../data/curriculum';
import {
  DayKey,
  ExerciseEvaluation,
  ExerciseItem,
  JournalEntry,
  NotebookState,
} from '../types';
import { formatItalianDate, speakEnglish } from '../utils/storage';

interface PracticeViewProps {
  mode: 'exercises' | 'journal';
  onModeChange: (mode: 'exercises' | 'journal') => void;
  selectedDay: DayKey;
  state: NotebookState;
  onSaveExerciseResult: (id: string, answer: string, evaluation?: ExerciseEvaluation) => void;
  onSaveJournalEntry: (entry: JournalEntry) => void;
  onDeleteJournalEntry: (id: string) => void;
}

const JOURNAL_PROMPTS: Array<{ labelIt: string; promptEn: string }> = [
  {
    labelIt: 'Mercoledì (3–5 min)',
    promptEn: DAY_BY_KEY.wednesday.journalPromptEn!,
  },
  {
    labelIt: 'Venerdì (chiusura settimana)',
    promptEn: DAY_BY_KEY.friday.journalPromptEn!,
  },
  {
    labelIt: 'Domenica (esteso 5–10 min)',
    promptEn: DAY_BY_KEY.sunday.journalPromptEn!,
  },
  {
    labelIt: 'Libero',
    promptEn: 'Write freely in English about anything on your mind today.',
  },
];

function normalizeAnswer(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.,!?;:"—–-]+$/g, '')
    .trim();
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  mode,
  onModeChange,
  selectedDay,
  state,
  onSaveExerciseResult,
  onSaveJournalEntry,
  onDeleteJournalEntry,
}) => {
  const allExercises = useMemo(
    () => [...state.customExercises, ...INITIAL_EXERCISES],
    [state.customExercises]
  );

  const themes = useMemo(() => {
    const unique = Array.from(new Set(allExercises.map((e) => e.theme)));
    return ['Tutti', ...unique];
  }, [allExercises]);

  const [themeFilter, setThemeFilter] = useState<string>('Tutti');

  const filteredExercises = useMemo(
    () =>
      themeFilter === 'Tutti'
        ? allExercises
        : allExercises.filter((e) => e.theme === themeFilter),
    [allExercises, themeFilter]
  );

  const [activeExId, setActiveExId] = useState<string>(allExercises[0].id);
  const activeExercise =
    filteredExercises.find((e) => e.id === activeExId) ?? filteredExercises[0] ?? allExercises[0];
  const savedEx = state.exerciseHistory[activeExercise.id];

  const [answerDraft, setAnswerDraft] = useState<string>(savedEx?.answer ?? '');
  const [localEval, setLocalEval] = useState<ExerciseEvaluation | null>(savedEx?.evaluation ?? null);
  const [showRefAnswer, setShowRefAnswer] = useState(false);

  // Sfida casuale infinita (locale)
  const [challengeTopicIdx, setChallengeTopicIdx] = useState(0);
  const [challengeStructIdx, setChallengeStructIdx] = useState(0);
  const [challengeFormatIdx, setChallengeFormatIdx] = useState(0);

  const externalExerciseLinks = useMemo(
    () => CURATED_LINKS.filter((l) => l.category === 'exercises'),
    []
  );

  const rollChallenge = () => {
    setChallengeTopicIdx((prev) => {
      const next = Math.floor(Math.random() * CHALLENGE_TOPICS.length);
      return next === prev ? (next + 1) % CHALLENGE_TOPICS.length : next;
    });
    setChallengeStructIdx(Math.floor(Math.random() * CHALLENGE_STRUCTURES.length));
    setChallengeFormatIdx(Math.floor(Math.random() * CHALLENGE_FORMATS.length));
  };

  const currentChallengePrompt = `Talk about ${CHALLENGE_TOPICS[challengeTopicIdx]}. ${CHALLENGE_STRUCTURES[challengeStructIdx]} ${CHALLENGE_FORMATS[challengeFormatIdx]}`;

  // Journaling
  const defaultPrompt =
    DAY_BY_KEY[selectedDay].journalPromptEn ?? JOURNAL_PROMPTS[0].promptEn;
  const [journalPrompt, setJournalPrompt] = useState<string>(defaultPrompt);
  const [journalText, setJournalText] = useState<string>('');
  const [journalSavedMsg, setJournalSavedMsg] = useState<string | null>(null);
  const [journalErr, setJournalErr] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectExercise = (ex: ExerciseItem) => {
    setActiveExId(ex.id);
    const hist = state.exerciseHistory[ex.id];
    setAnswerDraft(hist?.answer ?? '');
    setLocalEval(hist?.evaluation ?? null);
    setShowRefAnswer(false);
  };

  const handleRandomExercise = () => {
    const pool = filteredExercises.length > 1
      ? filteredExercises.filter((e) => e.id !== activeExercise.id)
      : filteredExercises;
    if (pool.length === 0) return;
    selectExercise(pool[Math.floor(Math.random() * pool.length)]);
  };

  const handleNextExercise = () => {
    const idx = filteredExercises.findIndex((e) => e.id === activeExercise.id);
    const next = filteredExercises[(idx + 1) % filteredExercises.length];
    if (next) selectExercise(next);
  };

  const handleCheckAnswer = () => {
    if (!answerDraft.trim()) return;

    if (activeExercise.type === 'rewrite') {
      const exact =
        normalizeAnswer(answerDraft) === normalizeAnswer(activeExercise.answer);
      const evaluation: ExerciseEvaluation = {
        isGood: exact,
        scoreLabel: exact
          ? 'Ottimo lavoro'
          : 'Confronta con il modello consigliato',
        feedbackIt: activeExercise.explanationIt,
        suggestedAnswer: activeExercise.answer,
        tipIt: 'Rileggi entrambe le frasi ad alta voce: nelle riformulazioni esistono spesso più versioni valide.',
      };
      setLocalEval(evaluation);
      onSaveExerciseResult(activeExercise.id, answerDraft.trim(), evaluation);
      return;
    }

    const userNorm = normalizeAnswer(answerDraft).replace(/\s*\/\s*/g, ' / ');
    const expNorm = normalizeAnswer(activeExercise.answer).replace(/\s*\/\s*/g, ' / ');
    const isMatch = userNorm === expNorm;

    const evaluation: ExerciseEvaluation = {
      isGood: isMatch,
      scoreLabel: isMatch ? 'Esatto' : 'Riprova o osserva la soluzione',
      feedbackIt: activeExercise.explanationIt,
      suggestedAnswer: activeExercise.answer,
      tipIt: isMatch
        ? 'Ben fatto! Ascolta la pronuncia e prova a inventare una frase simile.'
        : 'Nessun problema: leggi la spiegazione qui sopra e ascolta come suona la frase corretta.',
    };
    setLocalEval(evaluation);
    onSaveExerciseResult(activeExercise.id, answerDraft.trim(), evaluation);
  };

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignora
    }
  };

  const wordCount = journalText.trim()
    ? journalText.trim().split(/\s+/).length
    : 0;

  const handleSaveJournal = () => {
    setJournalErr(null);
    setJournalSavedMsg(null);
    const trimmed = journalText.trim();
    if (trimmed.length < 10) {
      setJournalErr('Scrivi almeno una frase in inglese (minimo 10 caratteri).');
      return;
    }
    const entry: JournalEntry = {
      id: `j-${Date.now()}`,
      dateIso: new Date().toISOString(),
      dayKey: selectedDay,
      promptEn: journalPrompt,
      text: trimmed,
    };
    onSaveJournalEntry(entry);
    setJournalText('');
    setJournalSavedMsg('Pagina salvata nel tuo quaderno locale.');
  };

  const completedCount = allExercises.filter((e) => Boolean(state.exerciseHistory[e.id])).length;

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-rule pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono text-ink-muted">
            Pratica attiva in inglese · Guida in italiano
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium text-ink">
            Esercizi &amp; Journaling
          </h1>
          <p className="text-sm sm:text-base text-ink-soft max-w-2xl">
            Spazio gratuito e sempre disponibile per i mini-esercizi serali (Martedì e
            Giovedì) e per il diario in inglese (Mercoledì, Venerdì e Domenica).
          </p>
        </div>

        <div className="inline-flex p-1 bg-linen rounded-lg border border-rule self-start">
          <button
            type="button"
            onClick={() => onModeChange('exercises')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'exercises'
                ? 'bg-sheet text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Mini-esercizi ({allExercises.length})
          </button>
          <button
            type="button"
            onClick={() => onModeChange('journal')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'journal'
                ? 'bg-sheet text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Journaling
          </button>
        </div>
      </header>

      {mode === 'exercises' ? (
        <div className="space-y-6">
          {/* Filtri tema */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {themes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setThemeFilter(t)}
                  className={`px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    themeFilter === t
                      ? 'bg-coral text-white border-coral font-medium'
                      : 'bg-sheet border-rule text-ink-soft hover:border-rule-strong'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleRandomExercise}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-coral hover:underline cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Pesca uno a caso
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Elenco esercizi */}
            <aside className="lg:col-span-4 bg-sheet border border-rule rounded-xl p-5 space-y-3 max-h-[600px] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-ink">Percorso esercizi</h2>
                <span className="text-xs font-mono tabular-nums text-ink-muted">
                  {completedCount}/{allExercises.length}
                </span>
              </div>
              <div className="divide-y divide-rule">
                {filteredExercises.map((ex, idx) => {
                  const active = ex.id === activeExercise.id;
                  const done = Boolean(state.exerciseHistory[ex.id]);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => selectExercise(ex)}
                      className={`w-full py-3 px-2 text-left transition-colors rounded cursor-pointer ${
                        active ? 'bg-paper' : 'hover:bg-paper/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm ${
                            active ? 'font-medium text-ink' : 'text-ink-soft'
                          }`}
                        >
                          {idx + 1}. {ex.titleIt}
                        </span>
                        {done && <Check className="w-4 h-4 text-coral shrink-0" />}
                      </div>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {ex.theme} ·{' '}
                        {ex.type === 'choice'
                          ? 'Scelta multipla'
                          : ex.type === 'fill'
                          ? 'Completamento'
                          : 'Riformulazione'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Scheda esercizio attivo */}
            <section className="lg:col-span-8 bg-sheet border border-rule rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b border-rule pb-5">
                <div className="text-xs font-mono text-ink-muted">
                  {activeExercise.theme} ·{' '}
                  {activeExercise.type === 'choice'
                    ? 'Scelta multipla'
                    : activeExercise.type === 'fill'
                    ? 'Completamento'
                    : 'Riformulazione scritta'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-medium text-ink">
                  {activeExercise.titleIt}
                </h2>
              </div>

              <div className="space-y-3">
                <p className="text-lg sm:text-xl text-ink leading-relaxed font-body">
                  {activeExercise.promptEn}
                </p>
                <p className="text-sm text-ink-muted italic">
                  Suggerimento: {activeExercise.hintIt}
                </p>
              </div>

              {activeExercise.type === 'choice' && activeExercise.options.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeExercise.options.map((opt) => {
                    const selected = answerDraft === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswerDraft(opt)}
                        className={`px-4 py-3 text-left text-sm rounded-lg border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-coral-tint border-coral text-ink font-medium'
                            : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div>
                  <label htmlFor="ex-answer" className="block text-xs text-ink-muted mb-1.5">
                    La tua risposta in inglese
                  </label>
                  <textarea
                    id="ex-answer"
                    rows={activeExercise.type === 'rewrite' ? 3 : 2}
                    value={answerDraft}
                    onChange={(e) => setAnswerDraft(e.target.value)}
                    placeholder="Scrivi qui la tua risposta..."
                    className="w-full px-4 py-3 text-base bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70 font-body"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCheckAnswer}
                  disabled={!answerDraft.trim()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Verifica risposta
                </button>

                <button
                  type="button"
                  onClick={handleNextExercise}
                  className="px-4 py-2.5 text-sm font-medium border border-rule-strong bg-paper text-ink rounded-lg hover:bg-linen transition-colors cursor-pointer"
                >
                  Prossimo esercizio
                </button>

                <button
                  type="button"
                  onClick={() => setShowRefAnswer((prev) => !prev)}
                  className="text-sm text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer ml-auto"
                >
                  {showRefAnswer ? 'Nascondi soluzione' : 'Mostra soluzione'}
                </button>
              </div>

              {showRefAnswer && (
                <div className="p-4 rounded-lg bg-paper border border-rule text-sm space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-ink font-medium">
                      Soluzione:{' '}
                      <span className="font-normal text-coral">{activeExercise.answer}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(activeExercise.answer)}
                      className="inline-flex items-center gap-1 text-xs text-coral hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Ascolta
                    </button>
                  </div>
                  <p className="text-ink-muted">{activeExercise.explanationIt}</p>
                </div>
              )}

              {localEval && (
                <div
                  className={`p-5 rounded-xl border space-y-3 ${
                    localEval.isGood
                      ? 'bg-coral-tint border-coral/35'
                      : 'bg-bronze-tint border-bronze/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-ink">
                      {localEval.scoreLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(localEval.suggestedAnswer)}
                      className="inline-flex items-center gap-1.5 text-xs text-coral hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Ascolta frase
                    </button>
                  </div>
                  <p className="text-sm text-ink-soft leading-relaxed">
                    {localEval.feedbackIt}
                  </p>
                  <p className="text-sm text-ink">
                    <span className="text-ink-muted">Modello consigliato: </span>
                    <span className="italic">{localEval.suggestedAnswer}</span>
                  </p>
                  <p className="text-xs text-ink-muted pt-2 border-t border-rule/60">
                    Consiglio: {localEval.tipIt}
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Sfida casuale infinita + link esterni gratuiti */}
          <section className="pt-4 space-y-6 border-t border-rule">
            <div className="bg-sheet border border-rule rounded-xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono text-coral">
                  Sfida casuale · Sempre diversa
                </p>
                <h3 className="text-xl sm:text-2xl font-medium text-ink">
                  Una nuova combinazione quando vuoi andare oltre
                </h3>
                <p className="text-[15px] text-ink-soft leading-relaxed italic">
                  {currentChallengePrompt}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={rollChallenge}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-rule-strong bg-paper text-ink rounded-lg hover:bg-linen transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Nuova sfida
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setJournalPrompt(currentChallengePrompt);
                    onModeChange('journal');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors whitespace-nowrap cursor-pointer"
                >
                  Scrivi nel Journaling
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-2xl font-medium text-ink">
                  Altri esercizi gratuiti sempre nuovi
                </h3>
                <p className="text-sm text-ink-muted">
                  Quando hai completato i 18 esercizi del quaderno, continua liberamente su queste piattaforme gratuite.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {externalExerciseLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-sheet border border-rule hover:border-coral rounded-xl p-5 flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <h4 className="text-lg font-medium text-ink group-hover:text-coral transition-colors flex items-center justify-between gap-2">
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-ink-muted group-hover:text-coral" />
                      </h4>
                      <p className="text-sm text-ink-soft leading-relaxed">
                        {link.descriptionIt}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-ink-muted truncate">
                      {link.whenToUseIt}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* Modalità Journaling in inglese */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-8 bg-sheet border border-rule rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {JOURNAL_PROMPTS.map((p) => {
                  const active = journalPrompt === p.promptEn;
                  return (
                    <button
                      key={p.labelIt}
                      type="button"
                      onClick={() => setJournalPrompt(p.promptEn)}
                      className={`px-3 py-1.5 text-xs rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-coral text-white border-coral'
                          : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                      }`}
                    >
                      {p.labelIt}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-rule">
                <p className="text-xs font-mono text-ink-muted mb-1">Spunto di scrittura</p>
                <p className="text-base sm:text-lg text-ink italic leading-relaxed">
                  {journalPrompt}
                </p>
              </div>
            </div>

            <div>
              <textarea
                rows={7}
                value={journalText}
                onChange={(e) => {
                  setJournalText(e.target.value);
                  if (journalSavedMsg) setJournalSavedMsg(null);
                }}
                placeholder="Today I drank a slow cup of coffee and listened to the news..."
                className="w-full px-4 py-2 text-base bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/60 ruled-notebook font-body"
              />
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-ink-muted mt-2">
                <span>{wordCount} parole</span>
                <span>Obiettivo leggero: 40–100 parole</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSaveJournal}
                disabled={journalText.trim().length < 10}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Salva nel quaderno
              </button>

              <button
                type="button"
                onClick={() => speakEnglish(journalText)}
                disabled={journalText.trim().length < 5}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-rule-strong bg-paper text-ink rounded-lg hover:bg-linen transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Ascolta ciò che hai scritto
              </button>
            </div>

            {journalErr && (
              <p className="text-sm text-bronze bg-bronze-tint border border-bronze/40 rounded-lg p-3">
                {journalErr}
              </p>
            )}
            {journalSavedMsg && (
              <p className="text-sm text-coral bg-coral-tint border border-coral/35 rounded-lg p-3">
                {journalSavedMsg}
              </p>
            )}

            <div className="pt-4 border-t border-rule space-y-2 text-sm text-ink-soft">
              <p className="text-xs font-mono text-ink-muted">
                Piccola rilettura autonoma (senza fretta)
              </p>
              <ul className="space-y-1 text-sm">
                <li>— I verbi al passato sono coerenti?</li>
                <li>— C’è almeno 1 parola nuova presa dal podcast, da IG o dagli hobby?</li>
                <li>— Rileggi una frase ad alta voce e ascolta il ritmo naturale.</li>
              </ul>
            </div>
          </section>

          {/* Archivio journaling */}
          <aside className="lg:col-span-4 bg-sheet border border-rule rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-ink">Pagine salvate</h2>
              <span className="text-xs font-mono tabular-nums text-ink-muted">
                {state.journalEntries.length}
              </span>
            </div>

            {state.journalEntries.length === 0 ? (
              <p className="text-sm text-ink-muted leading-relaxed">
                Le tue pagine di journaling appariranno qui, salvate sul tuo browser.
              </p>
            ) : (
              <div className="divide-y divide-rule">
                {state.journalEntries.map((entry) => (
                  <article key={entry.id} className="py-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-muted font-mono tabular-nums">
                      <span>{formatItalianDate(entry.dateIso)}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => speakEnglish(entry.text)}
                          aria-label="Ascolta pagina diario"
                          className="text-ink-muted hover:text-coral cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(entry.text, entry.id)}
                          aria-label="Copia testo diario"
                          className="text-ink-muted hover:text-coral cursor-pointer"
                        >
                          {copiedId === entry.id ? (
                            <Check className="w-3.5 h-3.5 text-coral" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteJournalEntry(entry.id)}
                          aria-label="Elimina pagina diario"
                          className="text-ink-muted hover:text-coral cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap">
                      {entry.text}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
