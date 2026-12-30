import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { AppView, MindfulnessCheckIn, NotebookState } from '../types';
import { formatItalianDate } from '../utils/storage';

interface MindfulnessViewProps {
  state: NotebookState;
  onAddCheckIn: (entry: MindfulnessCheckIn) => void;
  onDeleteCheckIn: (id: string) => void;
  onNavigate: (view: AppView) => void;
}

type PracticeId = 'box' | '4-7' | 'autogenic' | 'awareness';

const BOX_STEPS = [
  { label: 'Inspira dal naso', duration: 4 },
  { label: 'Trattieni con calma', duration: 4 },
  { label: 'Espira lentamente', duration: 4 },
  { label: 'Pausa vuota e morbida', duration: 4 },
];

const BREATH_47_STEPS = [
  { label: 'Inspira dal naso', duration: 4 },
  { label: 'Espira a lungo dalla bocca', duration: 7 },
];

const AUTOGENIC_STEPS: Array<{ title: string; cue: string; detail: string }> = [
  {
    title: '01. Posizione e appoggio',
    cue: 'Il mio corpo è sostenuto, le spalle possono scendere.',
    detail: 'Appoggia bene i piedi a terra e sciogli la mascella. Non devi correggere nulla.',
  },
  {
    title: '02. Pesantezza',
    cue: 'Le mie braccia e le mie gambe sono pesanti e rilassate.',
    detail: 'Ripeti mentalmente questa frase 3 volte con ritmo lento mentre lasci cadere la tensione.',
  },
  {
    title: '03. Calore',
    cue: 'Un piacevole calore si diffonde alle mani e al petto.',
    detail: 'Osserva il contatto delle mani tra loro o sulle gambe, restando nel corpo.',
  },
  {
    title: '04. Respiro calmo',
    cue: 'Il mio respiro è spontaneo, calmo e regolare.',
    detail: 'Non forzarlo: lascia che salga e scenda da solo per 3–4 respiri.',
  },
  {
    title: '05. Ritorno al momento presente',
    cue: 'Sono qui, pronta ad ascoltare e a comunicare con semplicità.',
    detail: 'Apri lentamente gli occhi, guarda la stanza intorno a te e porta l’attenzione sull’interlocutore.',
  },
];

const MOOD_OPTIONS = [
  'Calma',
  'Curiosa',
  'Leggermente tesa',
  'In ansia',
  'Bloccata',
  'Stanca',
  'Contenta',
];

const PRACTICE_LABELS: Record<PracticeId, string> = {
  box: 'Respirazione quadrata (4–4–4–4)',
  '4-7': 'Respirazione 4–7',
  autogenic: 'Training autogeno',
  awareness: 'Consapevolezza senza giudizio',
};

export const MindfulnessView: React.FC<MindfulnessViewProps> = ({
  state,
  onAddCheckIn,
  onDeleteCheckIn,
  onNavigate,
}) => {
  const [phase, setPhase] = useState<'before' | 'after'>('before');
  const [practice, setPractice] = useState<PracticeId>('box');

  // Timer respirazione
  const [running, setRunning] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [secInStep, setSecInStep] = useState(0);
  const [cycles, setCycles] = useState(0);

  // Training autogeno
  const [autoIdx, setAutoIdx] = useState(0);

  // Check-in consapevolezza
  const [selectedMood, setSelectedMood] = useState<string>('Leggermente tesa');
  const [note, setNote] = useState('');

  const activeSteps = practice === 'box' ? BOX_STEPS : BREATH_47_STEPS;
  const currentBreathStep = activeSteps[stepIdx] ?? activeSteps[0];

  useEffect(() => {
    setRunning(false);
    setStepIdx(0);
    setSecInStep(0);
    setCycles(0);
  }, [practice]);

  useEffect(() => {
    if (!running || (practice !== 'box' && practice !== '4-7')) return;
    const id = window.setInterval(() => {
      setSecInStep((prev) => {
        if (prev + 1 >= currentBreathStep.duration) {
          const nextIdx = (stepIdx + 1) % activeSteps.length;
          setStepIdx(nextIdx);
          if (nextIdx === 0) setCycles((c) => c + 1);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, practice, stepIdx, currentBreathStep.duration, activeSteps.length]);

  const handleSaveCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCheckIn({
      id: `mf-${Date.now()}`,
      dateIso: new Date().toISOString(),
      phase,
      practice,
      mood: selectedMood,
      note: note.trim(),
    });
    setNote('');
  };

  const progressPct = Math.min(
    100,
    Math.round(((secInStep + 1) / currentBreathStep.duration) * 100)
  );

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-rule pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-mono text-coral">
              Prima e dopo una conversazione · Presenza e ascolto
            </p>
            <h1 className="text-3xl sm:text-4xl font-medium text-ink">
              Routine Mindfulness
            </h1>
            <p className="text-sm sm:text-base text-ink-soft max-w-2xl">
              Due minuti per calmare il corpo, accogliere ciò che provi senza giudizio,
              lasciar andare i pensieri non funzionali e riportare l’attenzione
              sull’interlocutore o sul momento presente.
            </p>
          </div>
          <a
            href="https://www.tandem.net"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-coral text-coral rounded-lg hover:bg-coral-tint transition-colors whitespace-nowrap shrink-0 self-start"
          >
            Apri Tandem <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Momento: Prima / Dopo */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex p-1 bg-linen rounded-lg border border-rule">
            <button
              type="button"
              onClick={() => setPhase('before')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                phase === 'before'
                  ? 'bg-sheet text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Prima di parlare
            </button>
            <button
              type="button"
              onClick={() => setPhase('after')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                phase === 'after'
                  ? 'bg-sheet text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Dopo la conversazione
            </button>
          </div>

          <p className="text-sm text-ink-muted italic">
            {phase === 'before'
              ? 'Obiettivo: sciogliere l’agitazione e aprire lo spazio per una conversazione reale.'
              : 'Obiettivo: lasciar andare il rimuginio e chiudere il momento con gentilezza.'}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Selezione pratica */}
        <aside className="lg:col-span-4 space-y-2.5">
          {(
            [
              {
                id: 'box',
                title: 'Respirazione quadrata',
                sub: '4s inspira · 4s trattieni · 4s espira · 4s pausa',
              },
              {
                id: '4-7',
                title: 'Respirazione 4–7',
                sub: 'Inspirazione di 4s ed espirazione di 7s',
              },
              {
                id: 'autogenic',
                title: 'Training autogeno',
                sub: 'Pesantezza, calore e respiro calmo guidati',
              },
              {
                id: 'awareness',
                title: 'Consapevolezza senza giudizio',
                sub: 'Accettare lo stato d’animo e tornare al presente',
              },
            ] as const
          ).map((item) => {
            const active = practice === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPractice(item.id)}
                className={`w-full p-4 text-left rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-sheet border-coral text-ink'
                    : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                }`}
              >
                <div className="font-medium text-sm">{item.title}</div>
                <div className="text-xs text-ink-muted mt-1">{item.sub}</div>
              </button>
            );
          })}
        </aside>

        {/* Stage interattivo */}
        <section className="lg:col-span-8 bg-sheet border border-rule rounded-xl p-6 sm:p-8 space-y-6">
          {(practice === 'box' || practice === '4-7') && (
            <div className="text-center space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-mono text-ink-muted">
                  {PRACTICE_LABELS[practice]} ·{' '}
                  {phase === 'before' ? 'Prima della chat' : 'Dopo la chat'}
                </p>
                <h2 className="text-2xl sm:text-3xl font-medium text-ink">
                  {running ? currentBreathStep.label : 'Pronta a iniziare?'}
                </h2>
              </div>

              {/* Visualizzatore geometrico discreto */}
              <div className="max-w-sm mx-auto py-4">
                {practice === 'box' ? (
                  <div className="grid grid-cols-2 gap-3 max-w-[260px] mx-auto">
                    {BOX_STEPS.map((st, idx) => {
                      const isActive = running && stepIdx === idx;
                      return (
                        <div
                          key={st.label}
                          className={`p-4 rounded-xl border text-center transition-colors ${
                            isActive
                              ? 'bg-coral-tint border-coral text-ink font-medium'
                              : 'bg-paper border-rule text-ink-muted'
                          }`}
                        >
                          <div className="text-xs font-mono tabular-nums">{st.duration}s</div>
                          <div className="text-xs mt-1 leading-snug">{st.label}</div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-4">
                      {BREATH_47_STEPS.map((st, idx) => {
                        const isActive = running && stepIdx === idx;
                        return (
                          <div
                            key={st.label}
                            className={`flex-1 p-4 rounded-xl border transition-colors ${
                              isActive
                                ? 'bg-coral-tint border-coral text-ink font-medium'
                                : 'bg-paper border-rule text-ink-muted'
                            }`}
                          >
                            <div className="text-lg font-mono tabular-nums">
                              {st.duration}s
                            </div>
                            <div className="text-xs mt-1">{st.label}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-2">
                  <div className="h-1.5 w-full bg-linen rounded-full overflow-hidden">
                    <div
                      className="h-full bg-coral transition-all duration-300"
                      style={{ width: running ? `${progressPct}%` : '0%' }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums text-ink-muted">
                    <span>
                      Secondo: {running ? secInStep + 1 : 0} / {currentBreathStep.duration}
                    </span>
                    <span>Cicli completati: {cycles}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
                >
                  {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {running ? 'Pausa' : 'Avvia respiro'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setStepIdx(0);
                    setSecInStep(0);
                    setCycles(0);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm border border-rule-strong bg-paper text-ink rounded-lg hover:bg-linen transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Azzera
                </button>
              </div>

              <p className="text-sm text-ink-soft max-w-lg mx-auto pt-2 leading-relaxed">
                {phase === 'before'
                  ? 'Fai almeno 3 cicli. Lascia andare la pretesa di parlare in modo perfetto e riporta l’attenzione alla persona con cui stai per parlare.'
                  : 'Fai 2 o 3 cicli lenti: ringrazia la tua voce per aver partecipato e lascia che eventuali errori si depositino senza giudizio.'}
              </p>
            </div>
          )}

          {practice === 'autogenic' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-rule pb-4">
                <div>
                  <p className="text-xs font-mono text-ink-muted">
                    Training autogeno breve
                  </p>
                  <h2 className="text-2xl font-medium text-ink">
                    {AUTOGENIC_STEPS[autoIdx].title}
                  </h2>
                </div>
                <span className="text-xs font-mono tabular-nums text-ink-muted">
                  {autoIdx + 1} / {AUTOGENIC_STEPS.length}
                </span>
              </div>

              <blockquote className="py-8 px-6 bg-paper border border-rule rounded-xl text-center space-y-3">
                <p className="text-2xl sm:text-3xl font-display italic text-ink leading-snug">
                  “{AUTOGENIC_STEPS[autoIdx].cue}”
                </p>
                <p className="text-sm text-ink-soft max-w-md mx-auto">
                  {AUTOGENIC_STEPS[autoIdx].detail}
                </p>
              </blockquote>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setAutoIdx((i) => Math.max(0, i - 1))}
                  disabled={autoIdx === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm border border-rule-strong bg-paper text-ink rounded-lg hover:bg-linen disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Precedente
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAutoIdx((i) => Math.min(AUTOGENIC_STEPS.length - 1, i + 1))
                  }
                  disabled={autoIdx === AUTOGENIC_STEPS.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover disabled:opacity-40 cursor-pointer"
                >
                  Successivo <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {practice === 'awareness' && (
            <div className="space-y-6">
              <div className="border-b border-rule pb-4 space-y-1">
                <p className="text-xs font-mono text-ink-muted">
                  Presenza senza giudizio
                </p>
                <h2 className="text-2xl font-medium text-ink">
                  {phase === 'before'
                    ? 'Accogli ciò che c’è prima di iniziare'
                    : 'Accogli ciò che è emerso dopo la conversazione'}
                </h2>
              </div>

              <ol className="space-y-4 text-[15px] text-ink-soft leading-relaxed">
                <li>
                  <strong className="text-ink font-medium">1. Nota senza giudicare.</strong>{' '}
                  Nomina mentalmente quello che senti ora (es. «noto tensione alle spalle» o «noto un po’ di timore di sbagliare»). Non è un difetto: è solo un segnale.
                </li>
                <li>
                  <strong className="text-ink font-medium">2. Accetta la presenza del pensiero.</strong>{' '}
                  Non serve cacciarlo per forza. Lascialo passare come una nuvola o un suono lontano dalla finestra.
                </li>
                <li>
                  <strong className="text-ink font-medium">3. Riporta l’attenzione.</strong>{' '}
                  {phase === 'before'
                    ? 'Porta lo sguardo e la curiosità sull’interlocutore: chi è, cosa vuole raccontarti, cosa puoi condividere di semplice?'
                    : 'Torna al momento presente: la stanza, le tue mani, un sorso d’acqua. La conversazione è già fatta ed è un passo in più.'}
                </li>
              </ol>
            </div>
          )}

          {/* Check-in veloce opzionale */}
          <form
            onSubmit={handleSaveCheckIn}
            className="pt-6 border-t border-rule space-y-4"
          >
            <div className="space-y-2">
              <p className="text-xs font-mono text-ink-muted">
                Check-in rapido ({phase === 'before' ? 'prima' : 'dopo'}) · Facoltativo
              </p>
              <div className="flex flex-wrap gap-2">
                {MOOD_OPTIONS.map((mood) => {
                  const active = selectedMood === mood;
                  return (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => setSelectedMood(mood)}
                      className={`px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'bg-coral text-white border-coral'
                          : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                      }`}
                    >
                      {mood}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  phase === 'before'
                    ? 'Pensiero che lascio andare ora (es. la paura di fare pause)...'
                    : 'Cosa porto con me da questa conversazione...'
                }
                className="flex-1 px-3.5 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Salva check-in
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Storico breve check-in + collegamento al Diario di Bordo */}
      <section className="bg-sheet border border-rule rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
          <h3 className="text-xl font-medium text-ink">
            Check-in recenti ({state.mindfulnessCheckIns.length})
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('logbook')}
            className="text-sm text-coral hover:underline underline-offset-4 cursor-pointer"
          >
            Passa al Diario di Bordo →
          </button>
        </div>

        {state.mindfulnessCheckIns.length === 0 ? (
          <p className="text-sm text-ink-muted">
            Quando registri un check-in prima o dopo una chat su Tandem, comparirà qui per mostrarti come evolve il tuo stato d’animo nel tempo.
          </p>
        ) : (
          <div className="divide-y divide-rule">
            {state.mindfulnessCheckIns.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="py-3 flex items-start justify-between gap-3 text-sm"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                    <span className="font-mono tabular-nums">
                      {formatItalianDate(item.dateIso)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-coral font-medium">
                      {item.phase === 'before' ? 'Prima' : 'Dopo'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{PRACTICE_LABELS[item.practice]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-ink">{item.mood}</span>
                  </div>
                  {item.note && <p className="text-ink-soft">{item.note}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteCheckIn(item.id)}
                  aria-label="Elimina check-in"
                  className="p-1 text-ink-muted hover:text-coral cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
