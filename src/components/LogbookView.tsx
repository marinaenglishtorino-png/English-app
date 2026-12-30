import React, { useState } from 'react';
import {
  Check,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  ErrorCategory,
  LogbookError,
  LogbookSelfTalk,
  LogbookVictory,
  NotebookState,
  VictoryType,
} from '../types';
import { formatItalianDate } from '../utils/storage';

interface LogbookViewProps {
  state: NotebookState;
  onAddError: (entry: LogbookError) => void;
  onToggleErrorResolved: (id: string) => void;
  onDeleteError: (id: string) => void;
  onAddVictory: (entry: LogbookVictory) => void;
  onDeleteVictory: (id: string) => void;
  onAddSelfTalk: (entry: LogbookSelfTalk) => void;
  onDeleteSelfTalk: (id: string) => void;
}

type LogbookSection = 'errors' | 'victories' | 'selftalk';

const VICTORY_LABELS: Record<VictoryType, string> = {
  word: 'Parola nuova usata/capita',
  message: 'Messaggio comunicato con successo',
  situation: 'Situazione difficile affrontata',
  phrase: 'Frase detta bene',
};

const SELF_TALK_EXAMPLES: Array<{ old: string; fresh: string; action: string }> = [
  {
    old: 'Ho sbagliato questo verbo, non sarò mai fluida.',
    fresh: 'Un verbo sbagliato mostra che sto provando a parlare davvero, non che sono bloccata.',
    action: 'Scrivere una frase corretta con quel verbo sul taccuino.',
  },
  {
    old: 'Mi blocco sempre quando rispondo su Tandem.',
    fresh: 'Posso prendermi 5 secondi o scrivere una frase più corta: l’importante è comunicare.',
    action: 'Fare 2 cicli di respirazione 4–7 prima di aprire la chat.',
  },
  {
    old: 'Non ricordo mai la parola giusta mentre parlo.',
    fresh: 'Posso descrivere l’idea con parole semplici ("it’s like..."). La chiarezza batte la perfezione.',
    action: 'Allenarmi 30 secondi con il Thinking out loud.',
  },
  {
    old: 'Oggi sono troppo stanca, ho fallito la routine.',
    fresh: 'Anche due minuti gentili o una pausa consapevole mantengono vivo il legame con l’inglese.',
    action: 'Ascoltare un solo brano o riposare senza sensi di colpa.',
  },
];

export const LogbookView: React.FC<LogbookViewProps> = ({
  state,
  onAddError,
  onToggleErrorResolved,
  onDeleteError,
  onAddVictory,
  onDeleteVictory,
  onAddSelfTalk,
  onDeleteSelfTalk,
}) => {
  const [section, setSection] = useState<LogbookSection>('errors');

  // Form Errori
  const [errDesc, setErrDesc] = useState('');
  const [errCategory, setErrCategory] = useState<ErrorCategory>('linguistic');
  const [errAction, setErrAction] = useState('');
  const [errFilter, setErrFilter] = useState<'all' | ErrorCategory>('all');

  // Form Vittorie
  const [vicType, setVicType] = useState<VictoryType>('word');
  const [vicText, setVicText] = useState('');
  const [vicDetail, setVicDetail] = useState('');
  const [vicFilter, setVicFilter] = useState<'all' | VictoryType>('all');

  // Form Self-Talk
  const [oldThought, setOldThought] = useState('');
  const [newThought, setNewThought] = useState('');
  const [microAction, setMicroAction] = useState('');

  const submitError = (e: React.FormEvent) => {
    e.preventDefault();
    if (!errDesc.trim() || !errAction.trim()) return;
    onAddError({
      id: `err-${Date.now()}`,
      dateIso: new Date().toISOString(),
      description: errDesc.trim(),
      category: errCategory,
      action: errAction.trim(),
      resolved: false,
    });
    setErrDesc('');
    setErrAction('');
  };

  const submitVictory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vicText.trim()) return;
    onAddVictory({
      id: `vic-${Date.now()}`,
      dateIso: new Date().toISOString(),
      type: vicType,
      text: vicText.trim(),
      detail: vicDetail.trim() || undefined,
    });
    setVicText('');
    setVicDetail('');
  };

  const submitSelfTalk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldThought.trim() || !newThought.trim()) return;
    onAddSelfTalk({
      id: `st-${Date.now()}`,
      dateIso: new Date().toISOString(),
      oldThought: oldThought.trim(),
      newThought: newThought.trim(),
      microAction: microAction.trim() || undefined,
    });
    setOldThought('');
    setNewThought('');
    setMicroAction('');
  };

  const filteredErrors = state.logbookErrors.filter((e) =>
    errFilter === 'all' ? true : e.category === errFilter
  );

  const filteredVictories = state.logbookVictories.filter((v) =>
    vicFilter === 'all' ? true : v.type === vicFilter
  );

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-rule pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-mono text-bronze">
              Scritto interamente in italiano · Riflessione senza giudizio
            </p>
            <h1 className="text-3xl sm:text-4xl font-medium text-ink">
              Diario di Bordo
            </h1>
            <p className="text-sm sm:text-base text-ink-soft max-w-2xl">
              Qui trasformi gli errori in dati utili, dai valore alle tue vittorie quotidiane
              e riformuli il dialogo interiore in modo più gentile e funzionale.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-ink-muted shrink-0">
            <span>{state.logbookErrors.length} errori</span>
            <span aria-hidden="true">·</span>
            <span>{state.logbookVictories.length} vittorie</span>
            <span aria-hidden="true">·</span>
            <span>{state.logbookSelfTalk.length} self-talk</span>
          </div>
        </div>

        <nav className="inline-flex flex-wrap gap-1 p-1 bg-linen rounded-lg border border-rule">
          <button
            type="button"
            onClick={() => setSection('errors')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              section === 'errors'
                ? 'bg-sheet text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Trasformazione errori
          </button>
          <button
            type="button"
            onClick={() => setSection('victories')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              section === 'victories'
                ? 'bg-sheet text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Victory Words &amp; Moments
          </button>
          <button
            type="button"
            onClick={() => setSection('selftalk')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              section === 'selftalk'
                ? 'bg-sheet text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Trasformazione self-talk
          </button>
        </nav>
      </header>

      {/* 1. TRASFORMAZIONE DEGLI ERRORI */}
      {section === 'errors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={submitError}
            className="lg:col-span-5 bg-sheet border border-rule rounded-xl p-6 space-y-5"
          >
            <div>
              <h2 className="text-xl font-medium text-ink">Errore notato oggi</h2>
              <p className="text-xs text-ink-muted mt-1">
                Separare la conoscenza linguistica dal blocco emotivo aiuta a scegliere la mossa giusta.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="err-desc" className="block text-xs text-ink-muted">
                Che cosa è successo?
              </label>
              <textarea
                id="err-desc"
                rows={3}
                value={errDesc}
                onChange={(e) => setErrDesc(e.target.value)}
                placeholder="Es. Volevo dire 'ho fatto progressi' ma ho scritto 'do progress', oppure mi sono fermata prima di inviare il vocale."
                className="w-full px-3.5 py-2.5 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
                required
              />
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs text-ink-muted">
                A quale categoria appartiene?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setErrCategory('linguistic')}
                  className={`px-3 py-2.5 text-left text-xs rounded-lg border transition-colors cursor-pointer ${
                    errCategory === 'linguistic'
                      ? 'bg-coral-tint border-coral text-ink font-medium'
                      : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                  }`}
                >
                  Conoscenza linguistica
                  <span className="block text-[11px] font-normal text-ink-muted mt-0.5">
                    Lessico, verbo, preposizione
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setErrCategory('emotional')}
                  className={`px-3 py-2.5 text-left text-xs rounded-lg border transition-colors cursor-pointer ${
                    errCategory === 'emotional'
                      ? 'bg-bronze-tint border-bronze text-ink font-medium'
                      : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                  }`}
                >
                  Blocco mentale o emotivo
                  <span className="block text-[11px] font-normal text-ink-muted mt-0.5">
                    Ansia, paura, perfezionismo
                  </span>
                </button>
              </div>
            </fieldset>

            <div className="space-y-1.5">
              <label htmlFor="err-action" className="block text-xs text-ink-muted">
                Azione per intervenire la prossima volta
              </label>
              <textarea
                id="err-action"
                rows={2}
                value={errAction}
                onChange={(e) => setErrAction(e.target.value)}
                placeholder="Es. Riscrivere 2 frasi con 'make progress' · oppure fare 2 cicli di respirazione 4-7 prima di inviare il messaggio."
                className="w-full px-3.5 py-2.5 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Registra e trasforma
            </button>
          </form>

          <section className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-medium text-ink">Archivio errori trasformati</h2>
              <div className="inline-flex gap-1 p-1 bg-linen rounded-lg text-xs">
                {(
                  [
                    ['all', 'Tutti'],
                    ['linguistic', 'Linguistici'],
                    ['emotional', 'Mentali/Emotivi'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setErrFilter(val)}
                    className={`px-3 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      errFilter === val
                        ? 'bg-sheet text-ink font-medium'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {filteredErrors.length === 0 ? (
              <div className="bg-sheet border border-rule rounded-xl p-8 text-center text-sm text-ink-muted">
                Nessun errore annotato in questa vista. Quando noti qualcosa di utile,
                trasformalo qui in una piccola azione concreta.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredErrors.map((err) => (
                  <article
                    key={err.id}
                    className={`bg-sheet border rounded-xl p-5 space-y-3 ${
                      err.resolved ? 'border-coral/35 bg-coral-tint/25' : 'border-rule'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                          <span className="font-mono tabular-nums">
                            {formatItalianDate(err.dateIso)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              err.category === 'linguistic'
                                ? 'text-coral font-medium'
                                : 'text-bronze font-medium'
                            }
                          >
                            {err.category === 'linguistic'
                              ? 'Conoscenza linguistica'
                              : 'Blocco mentale o emotivo'}
                          </span>
                          {err.resolved && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-coral">Lavorato</span>
                            </>
                          )}
                        </div>
                        <p className="text-base text-ink leading-relaxed">
                          {err.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleErrorResolved(err.id)}
                          aria-label={err.resolved ? 'Riapri errore' : 'Segna come lavorato'}
                          className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                            err.resolved
                              ? 'bg-coral border-coral text-white'
                              : 'bg-paper border-rule-strong text-ink-muted hover:text-coral'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteError(err.id)}
                          aria-label="Elimina nota errore"
                          className="p-1.5 rounded-md text-ink-muted hover:text-bronze cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-ink-soft pt-2.5 border-t border-rule/70">
                      <span className="text-ink-muted">Azione: </span>
                      {err.action}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* 2. VICTORY WORDS & VICTORY MOMENTS */}
      {section === 'victories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={submitVictory}
            className="lg:col-span-5 bg-sheet border border-rule rounded-xl p-6 space-y-5"
          >
            <div>
              <h2 className="text-xl font-medium text-ink">Celebra una piccola vittoria</h2>
              <p className="text-xs text-ink-muted mt-1">
                Parole nuove, messaggi inviati, situazioni affrontate o frasi riuscite bene.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="vic-type" className="block text-xs text-ink-muted">
                Tipo di vittoria
              </label>
              <select
                id="vic-type"
                value={vicType}
                onChange={(e) => setVicType(e.target.value as VictoryType)}
                className="w-full px-3 py-2.5 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
              >
                {Object.entries(VICTORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="vic-text" className="block text-xs text-ink-muted">
                Victory word o momento
              </label>
              <textarea
                id="vic-text"
                rows={3}
                value={vicText}
                onChange={(e) => setVicText(e.target.value)}
                placeholder='Es. Ho capito "sustainable" nel podcast senza leggere · oppure ho scritto 4 messaggi su Tandem senza bloccare la chat.'
                className="w-full px-3.5 py-2.5 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="vic-detail" className="block text-xs text-ink-muted">
                Frase di esempio o nota (opzionale)
              </label>
              <input
                id="vic-detail"
                type="text"
                value={vicDetail}
                onChange={(e) => setVicDetail(e.target.value)}
                placeholder="Es. 'That antique mirror was a great find!'"
                className="w-full px-3.5 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Salva vittoria
            </button>
          </form>

          <section className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-medium text-ink">Le tue vittorie</h2>
              <select
                value={vicFilter}
                onChange={(e) => setVicFilter(e.target.value as 'all' | VictoryType)}
                aria-label="Filtra vittorie per tipo"
                className="px-3 py-1.5 text-xs bg-sheet border border-rule rounded-lg text-ink"
              >
                <option value="all">Tutte le categorie</option>
                {Object.entries(VICTORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {filteredVictories.length === 0 ? (
              <div className="bg-sheet border border-rule rounded-xl p-8 text-center text-sm text-ink-muted">
                Il tuo scaffale delle vittorie è pronto. Ogni parola capita e ogni frase
                detta con coraggio merita di restare scritta qui.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredVictories.map((vic) => (
                  <article
                    key={vic.id}
                    className="bg-sheet border border-coral/30 rounded-xl p-5 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs text-ink-muted flex flex-wrap items-center gap-2">
                          <span className="font-mono tabular-nums">
                            {formatItalianDate(vic.dateIso)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-coral font-medium">
                            {VICTORY_LABELS[vic.type]}
                          </span>
                        </div>
                        <p className="text-base text-ink leading-relaxed">{vic.text}</p>
                        {vic.detail && (
                          <p className="text-sm text-ink-soft italic pt-1">
                            “{vic.detail}”
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteVictory(vic.id)}
                        aria-label="Elimina vittoria"
                        className="p-1.5 text-ink-muted hover:text-bronze cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* 3. TRASFORMAZIONE DEL SELF-TALK */}
      {section === 'selftalk' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={submitSelfTalk}
            className="lg:col-span-6 bg-sheet border border-rule rounded-xl p-6 space-y-5"
          >
            <div>
              <h2 className="text-xl font-medium text-ink">Riformula il self-talk</h2>
              <p className="text-xs text-ink-muted mt-1">
                Passa da una frase severa a una frase realistica che ti permette di continuare.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="st-old" className="block text-xs text-ink-muted">
                Cosa mi sono detta
              </label>
              <textarea
                id="st-old"
                rows={3}
                value={oldThought}
                onChange={(e) => setOldThought(e.target.value)}
                placeholder="Es. Non ricordo mai le parole quando parlo, forse non sono portata..."
                className="w-full px-3.5 py-2.5 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="st-new" className="block text-xs text-ink-muted">
                Cosa posso dirmi in modo funzionale
              </label>
              <textarea
                id="st-new"
                rows={3}
                value={newThought}
                onChange={(e) => setNewThought(e.target.value)}
                placeholder="Es. Quando manca una parola posso spiegare il concetto con parole semplici. Ogni pausa è normale."
                className="w-full px-3.5 py-2.5 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="st-act" className="block text-xs text-ink-muted">
                Piccola azione collegata (opzionale)
              </label>
              <input
                id="st-act"
                type="text"
                value={microAction}
                onChange={(e) => setMicroAction(e.target.value)}
                placeholder="Es. Usare 'It's like...' una volta oggi nel thinking out loud."
                className="w-full px-3.5 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink placeholder:text-ink-muted/70"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Salva trasformazione
            </button>

            <div className="pt-4 border-t border-rule space-y-2">
              <p className="text-xs text-ink-muted">Esempi rapidi da cui partire:</p>
              {SELF_TALK_EXAMPLES.map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setOldThought(ex.old);
                    setNewThought(ex.fresh);
                    setMicroAction(ex.action);
                  }}
                  className="block w-full text-left text-xs text-ink-soft hover:text-ink p-2.5 rounded-lg bg-paper border border-rule hover:border-rule-strong transition-colors cursor-pointer"
                >
                  “{ex.old}” → <span className="text-coral">usa questo esempio</span>
                </button>
              ))}
            </div>
          </form>

          <section className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-medium text-ink">Riformulazioni salvate</h2>
            {state.logbookSelfTalk.length === 0 ? (
              <div className="bg-sheet border border-rule rounded-xl p-8 text-center text-sm text-ink-muted">
                Le tue frasi funzionali resteranno qui come bussola per i giorni più stanchi.
              </div>
            ) : (
              <div className="space-y-3">
                {state.logbookSelfTalk.map((item) => (
                  <article
                    key={item.id}
                    className="bg-sheet border border-rule rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-mono tabular-nums text-ink-muted">
                        {formatItalianDate(item.dateIso)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteSelfTalk(item.id)}
                        aria-label="Elimina trasformazione self-talk"
                        className="text-ink-muted hover:text-bronze cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm text-ink-muted line-through decoration-bronze/50">
                      {item.oldThought}
                    </p>
                    <p className="text-base text-ink leading-relaxed font-medium">
                      {item.newThought}
                    </p>
                    {item.microAction && (
                      <p className="text-xs text-coral pt-2 border-t border-rule/70">
                        Micro-azione: {item.microAction}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
