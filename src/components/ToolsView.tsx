import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  CURATED_LINKS,
  DEFAULT_SHOPPING_SUGGESTIONS,
  DIGITAL_ENV_CHECKLIST,
  HOBBIES_IMAGE,
  HOBBY_GLOSSARIES,
  HOME_LABELING_ROOMS,
  ROCK_VINTAGE_IDEAS,
  TANDEM_ICEBREAKERS,
  THINKING_OUT_LOUD_PROMPTS,
} from '../data/curriculum';
import {
  CuratedLink,
  NotebookState,
  SavedIgLink,
  ShoppingItem,
  TimerPresetId,
  ToolTab,
} from '../types';
import { sanitizeExternalUrl, speakEnglish } from '../utils/storage';

interface ToolsViewProps {
  activeTab: ToolTab;
  onTabChange: (tab: ToolTab) => void;
  activeTimerId: TimerPresetId;
  onTimerIdChange: (id: TimerPresetId) => void;
  state: NotebookState;
  onAddIgLink: (link: SavedIgLink) => void;
  onToggleReviewedIg: (id: string) => void;
  onDeleteIgLink: (id: string) => void;
  onToggleDigitalEnv: (id: string) => void;
  onAddShoppingItem: (item: ShoppingItem) => void;
  onToggleShoppingItem: (id: string) => void;
  onDeleteShoppingItem: (id: string) => void;
  onClearCheckedShopping: () => void;
  onToggleLabel: (id: string) => void;
  onOpenMindfulness: () => void;
}

const TOOL_TABS: Array<{ id: ToolTab; label: string }> = [
  { id: 'links', label: 'Link & Risorse' },
  { id: 'ig', label: 'Save & Revisit IG' },
  { id: 'hobbies', label: 'Hobby & Audio' },
  { id: 'shopping', label: 'Lista Spesa' },
  { id: 'labeling', label: 'Micro-Labeling' },
  { id: 'timers', label: 'Timer & Shadowing' },
  { id: 'tandem', label: 'Tandem & Spunti' },
];

const LINK_CATEGORY_LABELS: Record<CuratedLink['category'] | 'all', string> = {
  all: 'Tutti',
  exercises: 'Esercizi',
  podcast: 'Podcast',
  listening: 'Ascolto',
  video: 'YouTube',
  speaking: 'Speaking',
  music: 'Musica',
  pronunciation: 'Pronuncia',
};

const TIMER_PRESETS: Record<
  TimerPresetId,
  { labelIt: string; seconds: number; guideIt: string; linkUrl?: string; linkLabel?: string }
> = {
  thinking30: {
    labelIt: 'Thinking out loud (30s)',
    seconds: 30,
    guideIt: 'Parla senza fermarti per 30 secondi in inglese. Non importa la perfezione, conta la voce.',
    linkUrl: 'https://random-topic-generator-woad.vercel.app/',
    linkLabel: 'Apri Random Topic Generator',
  },
  microShadow2: {
    labelIt: 'Micro-shadowing (2 min)',
    seconds: 120,
    guideIt: 'Ascolta una frase breve su YouGlish o dal tuo journaling, metti pausa e ripeti ritmo e intonazione.',
    linkUrl: 'https://youglish.com',
    linkLabel: 'Apri YouGlish',
  },
  shadow5: {
    labelIt: 'Shadowing Domenica (5 min)',
    seconds: 300,
    guideIt: 'Scegli una clip di serie TV, Churchill_Returns o English by Jay. Ripeti ad alta voce imitando pause ed enfasi.',
    linkUrl: 'https://www.youtube.com/@englishbyjay.official',
    linkLabel: 'Apri English by Jay',
  },
};

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ToolsView: React.FC<ToolsViewProps> = ({
  activeTab,
  onTabChange,
  activeTimerId,
  onTimerIdChange,
  state,
  onAddIgLink,
  onToggleReviewedIg,
  onDeleteIgLink,
  onToggleDigitalEnv,
  onAddShoppingItem,
  onToggleShoppingItem,
  onDeleteShoppingItem,
  onClearCheckedShopping,
  onToggleLabel,
  onOpenMindfulness,
}) => {
  // Link filter
  const [linkCategory, setLinkCategory] = useState<CuratedLink['category'] | 'all'>('all');

  // IG Archive
  const [igTitle, setIgTitle] = useState('');
  const [igUrl, setIgUrl] = useState('');
  const [igKeyword, setIgKeyword] = useState('');
  const [igNote, setIgNote] = useState('');
  const [igUrlErr, setIgUrlErr] = useState<string | null>(null);

  // Hobbies
  const [hobbyKey, setHobbyKey] = useState<'crochet' | 'restoration' | 'vintage'>('crochet');
  const [hobbyImgFailed, setHobbyImgFailed] = useState(false);

  // Shopping
  const [shopEn, setShopEn] = useState('');
  const [shopIt, setShopIt] = useState('');
  const [shopCat, setShopCat] = useState<ShoppingItem['category']>('Cucina');

  // Timer
  const [secondsLeft, setSecondsLeft] = useState<number>(TIMER_PRESETS[activeTimerId].seconds);
  const [running, setRunning] = useState(false);
  const [thinkingIdx, setThinkingIdx] = useState(0);

  // Tandem copy
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setRunning(false);
    setSecondsLeft(TIMER_PRESETS[activeTimerId].seconds);
  }, [activeTimerId]);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  const handleSaveIg = (e: React.FormEvent) => {
    e.preventDefault();
    setIgUrlErr(null);
    if (!igTitle.trim()) return;
    let cleanUrl = '';
    if (igUrl.trim()) {
      const sanitized = sanitizeExternalUrl(igUrl);
      if (!sanitized) {
        setIgUrlErr('Inserisci un link valido che inizi con http:// o https:// (oppure lascia vuoto).');
        return;
      }
      cleanUrl = sanitized;
    }
    onAddIgLink({
      id: `ig-${Date.now()}`,
      title: igTitle.trim(),
      url: cleanUrl,
      keyword: igKeyword.trim(),
      noteIt: igNote.trim(),
      reviewed: false,
      createdAt: new Date().toISOString(),
    });
    setIgTitle('');
    setIgUrl('');
    setIgKeyword('');
    setIgNote('');
  };

  const handleAddShopping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopEn.trim()) return;
    onAddShoppingItem({
      id: `shop-${Date.now()}`,
      en: shopEn.trim(),
      it: shopIt.trim() || '—',
      category: shopCat,
      checked: false,
    });
    setShopEn('');
    setShopIt('');
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignora
    }
  };

  const filteredLinks = CURATED_LINKS.filter((l) =>
    linkCategory === 'all' ? true : l.category === linkCategory
  );

  const preset = TIMER_PRESETS[activeTimerId];

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-rule pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono text-ink-muted">
            Cassettiera quotidiana · Link, audio, timer e liste
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium text-ink">
            Strumenti &amp; Link
          </h1>
          <p className="text-sm sm:text-base text-ink-soft max-w-2xl">
            Tutte le risorse consigliate, l’archivio personale dei contenuti IG, i glossari
            per i tuoi hobby e i timer rapidi riuniti in un solo posto.
          </p>
        </div>

        <nav className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {TOOL_TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onTabChange(t.id)}
                className={`px-3.5 py-2 text-sm rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-coral text-white border-coral font-medium'
                    : 'bg-sheet border-rule text-ink-soft hover:border-rule-strong hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* LINK & RISORSE VERIFICATE */}
      {activeTab === 'links' && (
        <div className="space-y-8">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(LINK_CATEGORY_LABELS) as Array<CuratedLink['category'] | 'all'>).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setLinkCategory(cat)}
                  className={`px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    linkCategory === cat
                      ? 'bg-linen text-ink font-medium border border-rule-strong'
                      : 'text-ink-muted hover:text-ink border border-transparent'
                  }`}
                >
                  {LINK_CATEGORY_LABELS[cat]}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-sheet border border-rule hover:border-coral rounded-xl p-5 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>{LINK_CATEGORY_LABELS[link.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono ml-auto">{link.whenToUseIt}</span>
                  </div>
                  <h2 className="text-xl font-medium text-ink group-hover:text-coral transition-colors flex items-center gap-2">
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-ink-muted group-hover:text-coral" />
                  </h2>
                  <p className="text-sm text-ink-soft leading-relaxed">
                    {link.descriptionIt}
                  </p>
                </div>
                <span className="text-xs font-mono text-ink-muted truncate">
                  {link.url}
                </span>
              </a>
            ))}
          </div>

          <section className="bg-sheet border border-rule rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-rule pb-3">
              <div>
                <h3 className="text-xl font-medium text-ink">
                  Spunti Rock &amp; Vintage per il Venerdì
                </h3>
                <p className="text-xs text-ink-muted">
                  Ottimi brani da cercare su Spotify o completare su LyricsTraining.
                </p>
              </div>
              <a
                href="https://lyricstraining.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-coral hover:underline inline-flex items-center gap-1"
              >
                Vai a LyricsTraining <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="divide-y divide-rule">
              {ROCK_VINTAGE_IDEAS.map((song) => (
                <div
                  key={song.track}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <p className="text-ink font-medium">
                    {song.artist} — <span className="italic font-normal">{song.track}</span>
                  </p>
                  <p className="text-xs text-ink-muted">{song.whyIt}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SAVE & REVISIT IG + AMBIENTE DIGITALE */}
      {activeTab === 'ig' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleSaveIg}
              className="bg-sheet border border-rule rounded-xl p-6 space-y-4"
            >
              <h2 className="text-xl font-medium text-ink">Salva un contenuto IG</h2>
              <div className="space-y-3">
                <div>
                  <label htmlFor="ig-title" className="block text-xs text-ink-muted mb-1">
                    Titolo breve
                  </label>
                  <input
                    id="ig-title"
                    type="text"
                    value={igTitle}
                    onChange={(e) => setIgTitle(e.target.value)}
                    placeholder="Es. Reel su 3 espressioni britanniche al bar"
                    className="w-full px-3 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="ig-url" className="block text-xs text-ink-muted mb-1">
                    Link (opzionale)
                  </label>
                  <input
                    id="ig-url"
                    type="url"
                    value={igUrl}
                    onChange={(e) => setIgUrl(e.target.value)}
                    placeholder="https://www.instagram.com/..."
                    className="w-full px-3 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
                  />
                  {igUrlErr && <p className="text-xs text-bronze mt-1">{igUrlErr}</p>}
                </div>
                <div>
                  <label htmlFor="ig-key" className="block text-xs text-ink-muted mb-1">
                    Parola chiave da ricordare
                  </label>
                  <input
                    id="ig-key"
                    type="text"
                    value={igKeyword}
                    onChange={(e) => setIgKeyword(e.target.value)}
                    placeholder="Es. catchy / fair enough"
                    className="w-full px-3 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="ig-note" className="block text-xs text-ink-muted mb-1">
                    Appunto
                  </label>
                  <input
                    id="ig-note"
                    type="text"
                    value={igNote}
                    onChange={(e) => setIgNote(e.target.value)}
                    placeholder="Perché vuoi rivederlo domenica?"
                    className="w-full px-3 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Aggiungi a Save &amp; Revisit
                </button>
              </div>
            </form>

            <div className="bg-sheet border border-rule rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-medium text-ink">Checklist ambiente digitale</h3>
              <div className="divide-y divide-rule">
                {DIGITAL_ENV_CHECKLIST.map((item) => {
                  const checked = Boolean(state.checkedDigitalEnv[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleDigitalEnv(item.id)}
                      className="w-full py-3 flex items-start gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-coral border-coral text-white'
                            : 'bg-paper border-rule-strong text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>
                        <span
                          className={`block text-sm ${
                            checked ? 'line-through text-ink-muted' : 'text-ink'
                          }`}
                        >
                          {item.textIt}
                        </span>
                        <span className="block text-xs text-ink-muted mt-0.5">
                          {item.detailIt}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <section className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-medium text-ink">Archivio salvato</h2>
              <span className="text-xs font-mono tabular-nums text-ink-muted">
                {state.savedLinks.filter((l) => !l.reviewed).length} da rivedere
              </span>
            </div>

            {state.savedLinks.length === 0 ? (
              <div className="bg-sheet border border-rule rounded-xl p-8 text-center text-sm text-ink-muted">
                Qui appariranno i tuoi reel e link da ripescare durante la Curated Sunday.
              </div>
            ) : (
              <div className="space-y-3">
                {state.savedLinks.map((item) => (
                  <article
                    key={item.id}
                    className={`bg-sheet border rounded-xl p-5 flex flex-wrap items-start justify-between gap-4 ${
                      item.reviewed ? 'border-coral/30 bg-coral-tint/25' : 'border-rule'
                    }`}
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <h3 className="text-base font-medium text-ink">{item.title}</h3>
                      <p className="text-xs text-ink-muted">
                        {item.keyword && <span className="text-bronze">{item.keyword} · </span>}
                        {item.reviewed ? 'Rivisto' : 'Da rivedere'}
                      </p>
                      {item.noteIt && (
                        <p className="text-sm text-ink-soft pt-1">{item.noteIt}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-rule-strong rounded-md text-ink hover:bg-linen"
                        >
                          Apri <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleReviewedIg(item.id)}
                        className={`px-2.5 py-1.5 text-xs rounded-md cursor-pointer ${
                          item.reviewed
                            ? 'bg-coral-tint text-coral'
                            : 'bg-coral text-white hover:bg-coral-hover'
                        }`}
                      >
                        {item.reviewed ? 'Rivisto' : 'Segna rivisto'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteIgLink(item.id)}
                        aria-label="Elimina link salvato"
                        className="p-1.5 text-ink-muted hover:text-bronze cursor-pointer"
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

      {/* HOBBY GLOSSARI + AUDIO */}
      {activeTab === 'hobbies' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 rounded-xl overflow-hidden border border-rule bg-linen min-h-[180px] relative">
              {!hobbyImgFailed ? (
                <img
                  src={HOBBIES_IMAGE}
                  alt="Uncinetti in legno, gomitoli salvia, forbici vintage e spazzola da restauro"
                  referrerPolicy="no-referrer"
                  onError={() => setHobbyImgFailed(true)}
                  className="w-full h-full object-cover md:absolute md:inset-0"
                />
              ) : (
                <div className="w-full h-full min-h-[180px] flex items-center justify-center p-6 text-ink-muted text-sm">
                  Lessico dei tuoi hobby
                </div>
              )}
            </div>
            <div className="md:col-span-7 bg-sheet border border-rule rounded-xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-mono text-ink-muted">Mercoledì · Inglese nelle mani</p>
                <h2 className="text-2xl font-medium text-ink">
                  Glossario vivo: uncinetto, restauro e vintage
                </h2>
                <p className="text-sm text-ink-soft leading-relaxed">
                  Ascolta la pronuncia naturale delle parole legate a ciò che ami creare, e
                  ripetile mentre lavori con le mani.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(HOBBY_GLOSSARIES) as Array<keyof typeof HOBBY_GLOSSARIES>).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setHobbyKey(key)}
                      className={`px-3.5 py-1.5 text-sm rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        hobbyKey === key
                          ? 'bg-coral text-white border-coral'
                          : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                      }`}
                    >
                      {HOBBY_GLOSSARIES[key].labelIt}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HOBBY_GLOSSARIES[hobbyKey].items.map((item) => (
              <div
                key={item.id}
                className="bg-sheet border border-rule rounded-xl p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-medium text-ink">{item.term}</h3>
                  <p className="text-sm text-bronze">{item.it}</p>
                  <p className="text-xs text-ink-soft italic pt-1">{item.example}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(`${item.term}. ${item.example}`)}
                  aria-label={`Ascolta pronuncia di ${item.term}`}
                  className="p-2 rounded-lg bg-paper border border-rule text-ink-muted hover:text-coral hover:border-coral transition-colors shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LISTA SPESA IN INGLESE */}
      {activeTab === 'shopping' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleAddShopping}
              className="bg-sheet border border-rule rounded-xl p-6 space-y-4"
            >
              <h2 className="text-xl font-medium text-ink">Aggiungi un articolo</h2>
              <div className="space-y-3">
                <input
                  type="text"
                  value={shopEn}
                  onChange={(e) => setShopEn(e.target.value)}
                  placeholder="In inglese (es. oat milk)"
                  className="w-full px-3 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
                  required
                />
                <input
                  type="text"
                  value={shopIt}
                  onChange={(e) => setShopIt(e.target.value)}
                  placeholder="Traduzione italiana (es. latte d’avena)"
                  className="w-full px-3 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
                />
                <select
                  value={shopCat}
                  onChange={(e) => setShopCat(e.target.value as ShoppingItem['category'])}
                  className="w-full px-3 py-2 text-sm bg-paper border border-rule-strong rounded-lg text-ink"
                >
                  <option value="Cucina">Cucina</option>
                  <option value="Frutta e Verdura">Frutta e Verdura</option>
                  <option value="Casa">Casa</option>
                  <option value="Altro">Altro</option>
                </select>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Aggiungi alla lista
                </button>
              </div>
            </form>

            <div className="bg-sheet border border-rule rounded-xl p-6 space-y-3">
              <h3 className="text-base font-medium text-ink">Aggiunta rapida</h3>
              <div className="flex flex-wrap gap-2">
                {DEFAULT_SHOPPING_SUGGESTIONS.map((s) => (
                  <button
                    key={s.en}
                    type="button"
                    onClick={() =>
                      onAddShoppingItem({
                        id: `shop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        ...s,
                        checked: false,
                      })
                    }
                    className="px-3 py-1.5 text-xs bg-paper border border-rule rounded-md text-ink-soft hover:border-coral hover:text-coral transition-colors cursor-pointer"
                  >
                    + {s.en}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <section className="lg:col-span-7 bg-sheet border border-rule rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
              <h2 className="text-xl font-medium text-ink">La tua lista della spesa</h2>
              {state.shoppingItems.some((i) => i.checked) && (
                <button
                  type="button"
                  onClick={onClearCheckedShopping}
                  className="text-xs text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer"
                >
                  Rimuovi spuntati
                </button>
              )}
            </div>

            {state.shoppingItems.length === 0 ? (
              <p className="text-sm text-ink-muted py-6 text-center">
                Lista vuota. Aggiungi qualche articolo dal modulo o dai suggerimenti.
              </p>
            ) : (
              <div className="divide-y divide-rule">
                {state.shoppingItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleShoppingItem(item.id)}
                      className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <span
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                          item.checked
                            ? 'bg-coral border-coral text-white'
                            : 'bg-paper border-rule-strong text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate">
                        <span
                          className={`text-sm font-medium ${
                            item.checked ? 'line-through text-ink-muted' : 'text-ink'
                          }`}
                        >
                          {item.en}
                        </span>
                        <span className="text-xs text-ink-muted ml-2">
                          {item.it} · {item.category}
                        </span>
                      </span>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.en)}
                        aria-label={`Ascolta ${item.en}`}
                        className="p-1.5 text-ink-muted hover:text-coral cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteShoppingItem(item.id)}
                        aria-label={`Elimina ${item.en}`}
                        className="p-1.5 text-ink-muted hover:text-bronze cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* MICRO-LABELING IN CASA */}
      {activeTab === 'labeling' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-ink-soft">
              Giovedì: scegli 3 oggetti reali da etichettare o nominare ad alta voce mentre passi in casa.
            </p>
            <span className="text-xs font-mono tabular-nums text-ink-muted">
              {Object.values(state.checkedLabels).filter(Boolean).length} / 18 conosciuti
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_LABELING_ROOMS.map((room) => (
              <div
                key={room.roomIt}
                className="bg-sheet border border-rule rounded-xl p-5 space-y-3"
              >
                <h2 className="text-xl font-medium text-ink border-b border-rule pb-2">
                  {room.roomIt}
                </h2>
                <div className="divide-y divide-rule">
                  {room.items.map((item) => {
                    const checked = Boolean(state.checkedLabels[item.id]);
                    return (
                      <div
                        key={item.id}
                        className="py-2.5 flex items-center justify-between gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleLabel(item.id)}
                          className="flex items-center gap-2.5 text-left cursor-pointer"
                        >
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              checked
                                ? 'bg-coral border-coral text-white'
                                : 'bg-paper border-rule-strong text-transparent'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                          </span>
                          <span>
                            <span
                              className={`block text-sm font-medium ${
                                checked ? 'text-coral' : 'text-ink'
                              }`}
                            >
                              {item.en}
                            </span>
                            <span className="block text-xs text-ink-muted">{item.it}</span>
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => speakEnglish(item.en)}
                          aria-label={`Ascolta ${item.en}`}
                          className="p-1.5 text-ink-muted hover:text-coral cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TIMER & SHADOWING */}
      {activeTab === 'timers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2">
            {(Object.keys(TIMER_PRESETS) as TimerPresetId[]).map((id) => {
              const p = TIMER_PRESETS[id];
              const active = activeTimerId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onTimerIdChange(id)}
                  className={`w-full p-4 text-left rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-sheet border-coral text-ink'
                      : 'bg-paper border-rule text-ink-soft hover:border-rule-strong'
                  }`}
                >
                  <div className="font-medium text-sm">{p.labelIt}</div>
                  <div className="text-xs font-mono tabular-nums text-ink-muted mt-0.5">
                    {formatClock(p.seconds)}
                  </div>
                </button>
              );
            })}
          </div>

          <section className="lg:col-span-8 bg-sheet border border-rule rounded-xl p-8 text-center space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono text-ink-muted">{preset.labelIt}</p>
              <div className="text-6xl sm:text-7xl font-mono tabular-nums text-ink tracking-tight py-2">
                {formatClock(secondsLeft)}
              </div>
              {secondsLeft === 0 && (
                <p className="text-base font-display italic text-coral">
                  Tempo completato. Ottimo lavoro!
                </p>
              )}
            </div>

            <p className="text-sm text-ink-soft max-w-lg mx-auto leading-relaxed">
              {preset.guideIt}
            </p>

            {activeTimerId === 'thinking30' && (
              <div className="max-w-lg mx-auto p-4 rounded-lg bg-paper border border-rule space-y-2">
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span>Prompt rapido</span>
                  <button
                    type="button"
                    onClick={() =>
                      setThinkingIdx((i) => (i + 1) % THINKING_OUT_LOUD_PROMPTS.length)
                    }
                    className="inline-flex items-center gap-1 text-coral hover:underline cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Cambia
                  </button>
                </div>
                <p className="text-sm text-ink italic">
                  {THINKING_OUT_LOUD_PROMPTS[thinkingIdx]}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(preset.seconds);
                  setRunning((r) => !r);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors cursor-pointer"
              >
                {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {running ? 'Pausa' : secondsLeft === 0 ? 'Ricomincia' : 'Avvia'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(preset.seconds);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm border border-rule-strong bg-paper text-ink rounded-lg hover:bg-linen transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              {preset.linkUrl && preset.linkLabel && (
                <a
                  href={preset.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm border border-coral text-coral rounded-lg hover:bg-coral-tint transition-colors"
                >
                  {preset.linkLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TANDEM & SPUNTI CONVERSAZIONE */}
      {activeTab === 'tandem' && (
        <div className="space-y-6">
          <div className="bg-sheet border border-rule rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <h2 className="text-2xl font-medium text-ink">
                Conversazione reale su Tandem
              </h2>
              <p className="text-sm text-ink-soft">
                Copia una frase di partenza per rompere il ghiaccio o pesca un argomento casuale.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenMindfulness}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-coral-tint text-coral border border-coral/40 rounded-lg hover:bg-coral hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Mindfulness pre-Tandem
              </button>
              <a
                href="https://www.tandem.net"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-coral text-white rounded-lg hover:bg-coral-hover transition-colors whitespace-nowrap"
              >
                Apri Tandem <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://random-topic-generator-woad.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-coral text-coral rounded-lg hover:bg-coral-tint transition-colors whitespace-nowrap"
              >
                Random Topic Generator <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TANDEM_ICEBREAKERS.map((item, idx) => {
              const key = `tb-${idx}`;
              return (
                <article
                  key={key}
                  className="bg-sheet border border-rule rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-bronze">{item.contextIt}</p>
                    <p className="text-base text-ink leading-relaxed">{item.textEn}</p>
                  </div>
                  <div className="flex items-center gap-3 pt-2 border-t border-rule/70">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.textEn, key)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-coral hover:underline cursor-pointer"
                    >
                      {copiedKey === key ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedKey === key ? 'Frase copiata' : 'Copia frase'}
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.textEn)}
                      className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Ascolta
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
