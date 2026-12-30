import React, { useRef, useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { NotebookState } from '../types';
import { exportNotebookJson } from '../utils/storage';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  state: NotebookState;
  onImportState: (next: NotebookState) => void;
  onResetState: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  open,
  onClose,
  state,
  onImportState,
  onResetState,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<NotebookState>;
      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Formato file non valido.');
      }
      onImportState({
        ...state,
        ...parsed,
        version: 1,
      });
      setMessage({ kind: 'ok', text: 'Backup importato correttamente nel tuo browser.' });
    } catch {
      setMessage({
        kind: 'err',
        text: 'Impossibile leggere il file selezionato. Verifica che sia un backup JSON dell’app.',
      });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleExport = () => {
    exportNotebookJson(state);
    setMessage({ kind: 'ok', text: 'File di backup scaricato sul tuo dispositivo.' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-sheet border border-rule rounded-xl p-6 sm:p-7 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
          <div>
            <h2 id="backup-title" className="text-2xl font-medium text-ink">
              Il tuo quaderno locale
            </h2>
            <p className="text-sm text-ink-muted mt-1">
              I dati vengono salvati automaticamente in questo browser, privati e senza account.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi pannello backup"
            className="p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-linen transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center py-2 border-b border-rule pb-5">
          <div>
            <dt className="text-xs text-ink-muted">Journaling</dt>
            <dd className="text-xl font-mono tabular-nums text-ink mt-0.5">
              {state.journalEntries.length}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Vittorie</dt>
            <dd className="text-xl font-mono tabular-nums text-coral mt-0.5">
              {state.logbookVictories.length}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Errori / Self-talk</dt>
            <dd className="text-xl font-mono tabular-nums text-ink mt-0.5">
              {state.logbookErrors.length + state.logbookSelfTalk.length}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-muted">Link IG</dt>
            <dd className="text-xl font-mono tabular-nums text-ink mt-0.5">
              {state.savedLinks.length}
            </dd>
          </div>
        </dl>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleExport}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Esporta backup (.json)
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-rule-strong bg-paper text-ink rounded-lg hover:bg-linen transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Importa backup (.json)
          </button>
        </div>

        {message && (
          <p
            className={`text-sm px-3 py-2 rounded-lg border ${
              message.kind === 'ok'
                ? 'bg-coral-tint border-coral/30 text-coral'
                : 'bg-bronze-tint border-bronze/40 text-bronze'
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Azzera dati su questo dispositivo
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-bronze">Confermi di voler azzerare tutto?</span>
              <button
                type="button"
                onClick={() => {
                  onResetState();
                  setConfirmReset(false);
                  setMessage({ kind: 'ok', text: 'Taccuino riportato allo stato iniziale.' });
                }}
                className="px-2.5 py-1 bg-bronze text-white rounded cursor-pointer"
              >
                Sì, azzera
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 border border-rule-strong rounded text-ink cursor-pointer"
              >
                Annulla
              </button>
            </div>
          )}
          <span className="text-[11px] text-ink-muted">
            Condividi il link: ogni utente ha il proprio quaderno.
          </span>
        </div>
      </div>
    </div>
  );
};
