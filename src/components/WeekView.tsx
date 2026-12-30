import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { WEEKLY_ROUTINE } from '../data/curriculum';
import { DayKey, NotebookState } from '../types';
import { completionKey } from '../utils/storage';

interface WeekViewProps {
  weekId: string;
  todayKey: DayKey;
  state: NotebookState;
  onToggleCompletion: (dayKey: DayKey, slotKey: string) => void;
  onOpenDay: (dayKey: DayKey) => void;
}

export const WeekView: React.FC<WeekViewProps> = ({
  weekId,
  todayKey,
  state,
  onToggleCompletion,
  onOpenDay,
}) => {
  const totalSlots = WEEKLY_ROUTINE.reduce((sum, d) => sum + d.slots.length, 0);
  const doneSlots = WEEKLY_ROUTINE.reduce(
    (sum, d) =>
      sum +
      d.slots.filter((s) => state.completions[completionKey(weekId, d.key, s.key)])
        .length,
    0
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-rule pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono text-ink-muted tabular-nums">
            Settimana {weekId} · Piano completo
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium text-ink">
            Agenda della settimana
          </h1>
          <p className="text-sm sm:text-base text-ink-soft max-w-2xl">
            Spunta direttamente i momenti completati oppure clicca sul nome del giorno per
            aprire guide, link e strumenti dedicati.
          </p>
        </div>
        <div className="text-sm font-mono tabular-nums text-ink-soft shrink-0">
          <span className="text-xl font-medium text-coral">{doneSlots}</span>
          <span className="text-ink-muted"> / {totalSlots} momenti</span>
        </div>
      </header>

      <div className="bg-sheet border border-rule rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-[780px]">
            <thead>
              <tr className="border-b border-rule bg-linen/50 text-xs text-ink-muted">
                <th className="py-3.5 px-4 font-medium w-[15%]">Giorno</th>
                <th className="py-3.5 px-4 font-medium w-[26%]">
                  Mattina presto (0–7 min)
                </th>
                <th className="py-3.5 px-4 font-medium w-[31%]">
                  Durante il giorno (faccende / guida / IG)
                </th>
                <th className="py-3.5 px-4 font-medium w-[28%]">
                  Sera dopo cena (2–15 min)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule text-sm">
              {WEEKLY_ROUTINE.map((day) => {
                const isToday = day.key === todayKey;
                return (
                  <tr
                    key={day.key}
                    className={isToday ? 'bg-bronze-tint/45' : 'hover:bg-paper/60'}
                  >
                    <td className="py-4 px-4 align-top">
                      <button
                        type="button"
                        onClick={() => onOpenDay(day.key)}
                        className="group text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 font-display text-lg font-medium text-ink group-hover:text-coral transition-colors">
                          <span>{day.labelIt}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-xs font-mono text-ink-muted">
                          {isToday ? 'Oggi · ' : ''}
                          {day.focusTagIt}
                        </span>
                      </button>
                    </td>

                    {day.slots.map((slot) => {
                      const cKey = completionKey(weekId, day.key, slot.key);
                      const checked = Boolean(state.completions[cKey]);
                      return (
                        <td key={slot.key} className="py-4 px-4 align-top">
                          <div className="flex items-start gap-2.5">
                            <button
                              type="button"
                              onClick={() => onToggleCompletion(day.key, slot.key)}
                              aria-label={`${day.labelIt} ${slot.labelIt}: ${
                                checked ? 'completata' : 'da fare'
                              }`}
                              className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                checked
                                  ? 'bg-coral border-coral text-white'
                                  : 'bg-paper border-rule-strong text-transparent hover:border-coral'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <span
                              className={`leading-snug ${
                                checked
                                  ? 'text-ink-muted line-through decoration-coral/40'
                                  : 'text-ink-soft'
                              }`}
                            >
                              {slot.titleIt}
                            </span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
