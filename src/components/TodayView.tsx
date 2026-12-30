import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  NotebookPen,
  RefreshCw,
} from 'lucide-react';
import {
  DAY_BY_KEY,
  HERO_IMAGE,
  LINK_BY_ID,
  MORNING_IMAGE,
  WEEKLY_ROUTINE,
} from '../data/curriculum';
import {
  AppView,
  DayKey,
  NotebookState,
  SavedIgLink,
  TimerPresetId,
  ToolTab,
} from '../types';
import { completionKey } from '../utils/storage';

interface TodayViewProps {
  weekId: string;
  todayKey: DayKey;
  selectedDay: DayKey;
  onSelectDay: (day: DayKey) => void;
  state: NotebookState;
  onToggleCompletion: (dayKey: DayKey, slotKey: string) => void;
  onUpdateSlotNote: (key: string, note: string) => void;
  onUpdateSaturdayClipNote: (note: string) => void;
  onToggleReviewedIg: (id: string) => void;
  onNavigate: (
    view: AppView,
    options?: {
      toolTab?: ToolTab;
      practiceMode?: 'exercises' | 'journal';
      timerId?: TimerPresetId;
    }
  ) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  weekId,
  todayKey,
  selectedDay,
  onSelectDay,
  state,
  onToggleCompletion,
  onUpdateSlotNote,
  onUpdateSaturdayClipNote,
  onToggleReviewedIg,
  onNavigate,
}) => {
  const day = DAY_BY_KEY[selectedDay];
  const isToday = selectedDay === todayKey;
  const [heroFailed, setHeroFailed] = useState(false);
  const [morningFailed, setMorningFailed] = useState(false);
  const [openNoteSlot, setOpenNoteSlot] = useState<string | null>(null);
  const [pickedIgId, setPickedIgId] = useState<string | null>(null);

  const completedInDay = day.slots.filter(
    (s) => state.completions[completionKey(weekId, day.key, s.key)]
  ).length;

  const totalWeeklySlots = WEEKLY_ROUTINE.reduce((acc, d) => acc + d.slots.length, 0);
  const totalWeeklyDone = WEEKLY_ROUTINE.reduce(
    (acc, d) =>
      acc +
      d.slots.filter((s) => state.completions[completionKey(weekId, d.key, s.key)])
        .length,
    0
  );

  const unreviewedIg = state.savedLinks.filter((l) => !l.reviewed);
  const curatedLink: SavedIgLink | undefined =
    state.savedLinks.find((l) => l.id === pickedIgId) ??
    unreviewedIg[0] ??
    state.savedLinks[0];

  const handlePickRandomIg = () => {
    const pool = unreviewedIg.length > 0 ? unreviewedIg : state.savedLinks;
    if (pool.length === 0) return;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setPickedIgId(next.id);
  };

  return (
    <div className="space-y-10">
      {/* Sezione di apertura editoriale */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-sheet border border-rule rounded-xl p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted font-mono tabular-nums">
              <span>{isToday ? 'Pagina di oggi' : 'Pagina scelta'}</span>
              <span aria-hidden="true">·</span>
              <span>{day.focusTagIt}</span>
              <span aria-hidden="true">·</span>
              <span>Settimana {weekId}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-ink leading-[1.1]">
              {day.labelIt}
              {isToday && (
                <span className="ml-3 text-xl sm:text-2xl italic font-normal text-bronze">
                  (Oggi)
                </span>
              )}
            </h1>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-xl">
              {day.subtitleIt}
            </p>
          </div>

          <div className="mt-8 pt-5 border-t border-rule flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5 text-sm text-ink-soft">
              <div>
                <span className="font-mono tabular-nums text-ink font-medium">
                  {completedInDay}/{day.slots.length}
                </span>{' '}
                <span className="text-ink-muted">tappe di {day.shortIt}</span>
              </div>
              <span className="text-rule-strong" aria-hidden="true">
                |
              </span>
              <div>
                <span className="font-mono tabular-nums text-ink font-medium">
                  {totalWeeklyDone}/{totalWeeklySlots}
                </span>{' '}
                <span className="text-ink-muted">in settimana</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('logbook')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <NotebookPen className="w-4 h-4" />
              Apri Diario di Bordo
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-rule bg-linen min-h-[240px] relative">
          {!heroFailed ? (
            <img
              src={HERO_IMAGE}
              alt="Taccuino vintage aperto con penna in ottone e tazza di caffè"
              referrerPolicy="no-referrer"
              onError={() => setHeroFailed(true)}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-linen to-paper">
              <NotebookPen className="w-8 h-8 text-bronze mb-3" />
              <p className="font-display text-lg text-ink">Quaderno d'Inglese</p>
              <p className="text-sm text-ink-muted mt-1">
                Un passo piccolo, ogni giorno.
              </p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5">
            <p className="text-xs text-white/90 font-serif italic">
              “Piccole dosi quotidiane, zero perfezionismo: ciò che conta è tornare alla pagina.”
            </p>
          </div>
        </div>
      </section>

      {/* Selettore rapido dei 7 giorni */}
      <nav
        aria-label="Seleziona giorno della settimana"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-rule"
      >
        {WEEKLY_ROUTINE.map((item) => {
          const active = item.key === selectedDay;
          const isCurrent = item.key === todayKey;
          const doneCount = item.slots.filter(
            (s) => state.completions[completionKey(weekId, item.key, s.key)]
          ).length;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectDay(item.key)}
              className={`px-4 py-2.5 text-sm rounded-t-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 border-b-2 ${
                active
                  ? 'border-coral text-ink bg-sheet font-medium'
                  : 'border-transparent text-ink-muted hover:text-ink hover:bg-linen/60'
              }`}
            >
              <span>{item.labelIt}</span>
              {isCurrent && (
                <span className="text-[11px] font-mono text-bronze">oggi</span>
              )}
              <span className="text-[11px] font-mono tabular-nums text-ink-muted">
                {doneCount}/{item.slots.length}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Le tre tappe del giorno */}
      <section className="space-y-6">
        {day.slots.map((slot, index) => {
          const cKey = completionKey(weekId, day.key, slot.key);
          const isDone = Boolean(state.completions[cKey]);
          const noteValue = state.slotNotes[cKey] ?? '';
          const noteExpanded = openNoteSlot === slot.key || noteValue.length > 0;

          return (
            <article
              key={slot.key}
              className={`bg-sheet border rounded-xl p-6 sm:p-7 transition-colors ${
                isDone ? 'border-coral/40 bg-coral-tint/35' : 'border-rule'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <button
                    type="button"
                    onClick={() => onToggleCompletion(day.key, slot.key)}
                    aria-label={
                      isDone
                        ? `Segna "${slot.titleIt}" come non completata`
                        : `Segna "${slot.titleIt}" come completata`
                    }
                    className={`mt-1 w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-coral border-coral text-white'
                        : 'bg-paper border-rule-strong text-transparent hover:border-coral'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </button>

                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span className="font-mono tabular-nums">
                        0{index + 1}. {slot.labelIt}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{slot.durationIt}</span>
                      {isDone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-coral font-medium">Completata</span>
                        </>
                      )}
                    </div>

                    <h2
                      className={`text-xl sm:text-2xl font-medium tracking-tight ${
                        isDone ? 'text-ink-soft line-through decoration-coral/40' : 'text-ink'
                      }`}
                    >
                      {slot.titleIt}
                    </h2>

                    <p className="text-[15px] text-ink-soft leading-relaxed max-w-2xl">
                      {slot.descriptionIt}
                    </p>

                    {slot.tipsIt.length > 0 && (
                      <ul className="pt-1 space-y-1 text-sm text-ink-muted">
                        {slot.tipsIt.map((tip, i) => (
                          <li key={i} className="leading-relaxed">
                            — {tip}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Blocco dedicato Curated Sunday per richiamare un link IG salvato */}
                    {day.key === 'sunday' && slot.key === 'daytime' && (
                      <div className="mt-4 p-4 rounded-lg bg-paper border border-rule space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                            <Bookmark className="w-3.5 h-3.5 text-bronze" />
                            Da rivedere dal tuo archivio Save &amp; Revisit
                          </span>
                          <button
                            type="button"
                            onClick={handlePickRandomIg}
                            disabled={state.savedLinks.length === 0}
                            className="inline-flex items-center gap-1.5 text-xs text-coral hover:underline disabled:opacity-40 cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                            Pesca un altro
                          </button>
                        </div>
                        {curatedLink ? (
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-ink">
                                {curatedLink.title}
                              </p>
                              <p className="text-xs text-ink-muted">
                                {curatedLink.keyword && `${curatedLink.keyword} · `}
                                {curatedLink.noteIt || 'Contenuto salvato durante la settimana'}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {curatedLink.url && (
                                <a
                                  href={curatedLink.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-rule-strong rounded-md text-ink hover:bg-linen transition-colors whitespace-nowrap"
                                >
                                  Apri <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => onToggleReviewedIg(curatedLink.id)}
                                className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                                  curatedLink.reviewed
                                    ? 'bg-coral-tint text-coral'
                                    : 'bg-coral text-white hover:bg-coral-hover'
                                }`}
                              >
                                {curatedLink.reviewed ? 'Rivisto' : 'Segna rivisto'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-ink-muted">
                            Ancora nessun contenuto IG salvato. Aggiungine uno da{' '}
                            <button
                              type="button"
                              onClick={() => onNavigate('tools', { toolTab: 'ig' })}
                              className="text-coral underline cursor-pointer"
                            >
                              Save &amp; Revisit
                            </button>{' '}
                            durante la settimana.
                          </p>
                        )}
                      </div>
                    )}

                    {/* Nota rapida per la clip del Sabato */}
                    {day.key === 'saturday' && slot.key === 'daytime' && (
                      <div className="mt-4 pt-3 border-t border-rule/70">
                        <label
                          htmlFor="saturday-clip-note"
                          className="block text-xs text-ink-muted mb-1.5"
                        >
                          Espressione ascoltata nella clip/reel di oggi:
                        </label>
                        <input
                          id="saturday-clip-note"
                          type="text"
                          value={state.saturdayClipNote}
                          onChange={(e) => onUpdateSaturdayClipNote(e.target.value)}
                          placeholder="Es. 'That rings a bell!' — mi è piaciuta per la pronuncia..."
                          className="w-full max-w-xl px-3 py-2 text-sm bg-paper border border-rule rounded-lg text-ink placeholder:text-ink-muted/70"
                        />
                      </div>
                    )}

                    {/* Link esterni verificati */}
                    {slot.linkIds.length > 0 && (
                      <div className="pt-3 flex flex-wrap gap-2">
                        {slot.linkIds.map((linkId) => {
                          const link = LINK_BY_ID[linkId];
                          if (!link) return null;
                          return (
                            <a
                              key={link.id}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-paper border border-rule-strong rounded-md text-ink hover:border-coral hover:text-coral transition-colors whitespace-nowrap"
                            >
                              {link.label}
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          );
                        })}
                      </div>
                    )}

                    {/* Nota personale facoltativa della tappa */}
                    <div className="pt-2">
                      {!noteExpanded ? (
                        <button
                          type="button"
                          onClick={() => setOpenNoteSlot(slot.key)}
                          className="text-xs text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer"
                        >
                          + Aggiungi una breve nota
                        </button>
                      ) : (
                        <div className="max-w-xl pt-1">
                          <input
                            type="text"
                            value={noteValue}
                            onChange={(e) => onUpdateSlotNote(cKey, e.target.value)}
                            placeholder="Appunto veloce (parola sentita, sensazione, minuto)..."
                            className="w-full px-3 py-1.5 text-xs bg-paper border border-rule rounded-md text-ink placeholder:text-ink-muted/70"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Azione rapida dello strumento */}
                {(slot.quickAction || slot.secondaryAction) && (
                  <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
                    {slot.quickAction && (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(slot.quickAction!.targetView, {
                            toolTab: slot.quickAction!.toolTab,
                            practiceMode: slot.quickAction!.practiceMode,
                            timerId: slot.quickAction!.timerId,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-coral text-coral rounded-lg hover:bg-coral hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {slot.quickAction.labelIt}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                    {slot.secondaryAction && (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(slot.secondaryAction!.targetView, {
                            toolTab: slot.secondaryAction!.toolTab,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium border border-rule-strong text-ink-soft rounded-lg hover:border-coral hover:text-coral transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {slot.secondaryAction.labelIt}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Richiamo editoriale mattino + diario di bordo */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch pt-2">
        <div className="md:col-span-5 rounded-xl overflow-hidden border border-rule bg-linen min-h-[190px] relative">
          {!morningFailed ? (
            <img
              src={MORNING_IMAGE}
              alt="Cuffie vintage e caffè mattutino su tavolo in legno"
              referrerPolicy="no-referrer"
              onError={() => setMorningFailed(true)}
              className="w-full h-full object-cover md:absolute md:inset-0"
            />
          ) : (
            <div className="w-full h-full min-h-[190px] flex items-center justify-center p-6 text-center text-ink-muted text-sm">
              Ascolto mattutino rilassato
            </div>
          )}
        </div>

        <div className="md:col-span-7 bg-sheet border border-rule rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-mono text-bronze">Fine giornata · In italiano</p>
            <h3 className="text-2xl font-medium text-ink">
              Trasforma errori e pensieri nel Diario di Bordo
            </h3>
            <p className="text-sm text-ink-soft leading-relaxed">
              Hai notato un errore linguistico o un blocco emotivo? Una parola nuova usata con
              coraggio o una frase detta bene? Annotarli in italiano ti aiuta a vedere quanto
              stai crescendo davvero.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('logbook')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Scrivi nel Diario di Bordo
            </button>
            <span className="text-xs font-mono tabular-nums text-ink-muted">
              {state.logbookVictories.length} vittorie · {state.logbookErrors.length} errori trasformati
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
