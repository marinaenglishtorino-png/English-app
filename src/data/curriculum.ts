import { CuratedLink, DayKey, DayRoutine, ExerciseItem, ShoppingItem } from '../types';
import heroNotebookImg from '../assets/images/hero_vintage_notebook_1798631698200.jpg';
import morningCoffeeImg from '../assets/images/morning_coffee_podcast_1798631698091.jpg';
import hobbiesCrochetImg from '../assets/images/hobbies_crochet_vintage_1798631698524.jpg';

export const HERO_IMAGE = heroNotebookImg;
export const MORNING_IMAGE = morningCoffeeImg;
export const HOBBIES_IMAGE = hobbiesCrochetImg;

export const CURATED_LINKS: CuratedLink[] = [
  {
    id: 'send7',
    label: 'SEND7 — Simple English News Daily',
    url: 'https://www.send7.org',
    category: 'podcast',
    descriptionIt: 'Sette minuti di notizie del giorno in inglese chiaro e lento, ideale al mattino.',
    whenToUseIt: 'Lun–Ven · Mattina presto',
  },
  {
    id: 'bbc6min',
    label: 'BBC 6 Minute English',
    url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
    category: 'listening',
    descriptionIt: 'Episodi di 6 minuti su temi curiosi con trascrizione, parole chiave e mini-quiz.',
    whenToUseIt: 'Giovedì · Durante il giorno',
  },
  {
    id: 'esl_lab',
    label: "Randall's ESL Cyber Listening Lab",
    url: 'https://www.esl-lab.com/',
    category: 'listening',
    descriptionIt: 'Esercizi di ascolto reali divisi per livello con domande di comprensione interattive.',
    whenToUseIt: 'Giovedì · Pratica ascolto',
  },
  {
    id: 'tandem',
    label: 'Tandem — Scambio linguistico',
    url: 'https://www.tandem.net',
    category: 'speaking',
    descriptionIt: 'App per chattare e fare scambio linguistico con persone madrelingua di tutto il mondo.',
    whenToUseIt: 'Lun, Sab, Dom · Sera',
  },
  {
    id: 'random_topic',
    label: 'Random Topic Generator',
    url: 'https://random-topic-generator-woad.vercel.app/',
    category: 'speaking',
    descriptionIt: 'Generatore di argomenti casuali per sbloccarsi in 30 secondi o rompere il ghiaccio su Tandem.',
    whenToUseIt: 'Mar, Sab · Speaking & Tandem',
  },
  {
    id: 'lyricstraining',
    label: 'LyricsTraining',
    url: 'https://lyricstraining.com',
    category: 'music',
    descriptionIt: 'Allena orecchio e lessico completando i testi delle canzoni rock e vintage mentre ascolti.',
    whenToUseIt: 'Venerdì · Playlist rock/vintage',
  },
  {
    id: 'auroras',
    label: "Aurora's Online Language Lessons",
    url: 'https://www.youtube.com/@Auroras.onlinelanguagelessons',
    category: 'video',
    descriptionIt: 'Canale YouTube con sketch ironici, differenze culturali Italia–UK, pronuncia e vocabolario vivo.',
    whenToUseIt: 'Ven, Sab · Video leggeri',
  },
  {
    id: 'englishbyjay',
    label: 'English by Jay',
    url: 'https://www.youtube.com/@englishbyjay.official',
    category: 'video',
    descriptionIt: 'Vlog quotidiani, input comprensibile e guide pratiche per passare dal capire al parlare.',
    whenToUseIt: 'Mer, Sab, Dom · Immersione',
  },
  {
    id: 'churchill_returns',
    label: 'Churchill_Returns',
    url: 'https://www.youtube.com/@Churchill_Returns',
    category: 'video',
    descriptionIt: 'Clip ironiche in inglese britannico perfette per un ascolto diverso e divertente.',
    whenToUseIt: 'Sab, Dom · Clip & Shadowing',
  },
  {
    id: 'youglish',
    label: 'YouGlish',
    url: 'https://youglish.com',
    category: 'pronunciation',
    descriptionIt: 'Ascolta come i madrelingua pronunciano qualsiasi parola o frase in video reali (UK/US).',
    whenToUseIt: 'Mer, Dom · Shadowing',
  },
  {
    id: 'wordwall',
    label: 'Wordwall — Giochi e Quiz',
    url: 'https://wordwall.net/community/english',
    category: 'exercises',
    descriptionIt: 'Quiz rapidi, abbinamenti e giochi interattivi gratuiti creati dalla community per ripassare lessico e verbi.',
    whenToUseIt: 'Mar, Gio · Ripasso veloce',
  },
  {
    id: 'test_english',
    label: 'Test-English',
    url: 'https://test-english.com',
    category: 'exercises',
    descriptionIt: 'Spiegazioni chiare ed esercizi interattivi di grammatica, vocabolario, lettura e ascolto sempre aggiornati.',
    whenToUseIt: 'Mar, Gio · Esercizi guidati',
  },
  {
    id: 'elllo',
    label: 'ELLLO — Listening Library',
    url: 'https://www.elllo.org',
    category: 'exercises',
    descriptionIt: 'Libreria gratuita con migliaia di brevi dialoghi autentici, accenti diversi, trascrizione e quiz.',
    whenToUseIt: 'Gio, Dom · Ascolto con quiz',
  },
  {
    id: 'english_task',
    label: 'English-Task',
    url: 'https://english-task.com/',
    category: 'exercises',
    descriptionIt: 'Esercizi pratici gratuiti di grammatica e comprensione per allenarti ogni giorno oltre ai 18 esercizi interni.',
    whenToUseIt: 'Mar, Gio · Pratica continua',
  },
  {
    id: 'british_council',
    label: 'British Council LearnEnglish',
    url: 'https://learnenglish.britishcouncil.org/grammar',
    category: 'exercises',
    descriptionIt: 'Schede grammaticali chiare ed esercizi online gratuiti organizzati per argomento.',
    whenToUseIt: 'Mar, Gio · Consolidamento',
  },
  {
    id: 'perfect_english',
    label: 'Perfect English Grammar',
    url: 'https://www.perfect-english-grammar.com/',
    category: 'exercises',
    descriptionIt: 'Allenamento mirato su tempi verbali, preposizioni e strutture che si confondono più spesso.',
    whenToUseIt: 'Mar, Gio · Verbi e strutture',
  },
];

export const LINK_BY_ID: Record<string, CuratedLink> = CURATED_LINKS.reduce(
  (acc, link) => {
    acc[link.id] = link;
    return acc;
  },
  {} as Record<string, CuratedLink>
);

export const WEEKLY_ROUTINE: DayRoutine[] = [
  {
    key: 'monday',
    jsDay: 1,
    labelIt: 'Lunedì',
    shortIt: 'Lun',
    subtitleIt: 'Ripresa gentile tra caffè, ambiente digitale e chat.',
    focusTagIt: 'Input & Conversazione',
    slots: [
      {
        key: 'morning',
        labelIt: 'Mattina presto',
        durationIt: '0–7 min',
        titleIt: 'SEND7 in sottofondo mentre prepari caffè/colazione',
        descriptionIt:
          'Premi play senza preoccuparti di capire ogni parola. L’obiettivo è abituare l’orecchio al ritmo dell’inglese appena sveglia.',
        tipsIt: [
          'Cogli solo il tema generale di 1 o 2 notizie.',
          'Se una parola si ripete e ti incuriosisce, appuntala nelle note.',
        ],
        linkIds: ['send7'],
      },
      {
        key: 'daytime',
        labelIt: 'Durante il giorno',
        durationIt: 'Faccende / guida / IG',
        titleIt: 'Ambiente digitale + Save & Revisit su IG',
        descriptionIt:
          'Cura il tuo ecosistema digitale in inglese e salva 1 o 2 reel/post utili nel tuo archivio personale per rivederli la domenica.',
        tipsIt: [
          'Scegli contenuti legati ai tuoi veri interessi: hobby, casa, viaggi, ironia.',
          'Non accumulare: salva poco ma con una parola chiave chiara.',
        ],
        linkIds: ['auroras'],
        quickAction: {
          labelIt: 'Apri Archivio IG',
          targetView: 'tools',
          toolTab: 'ig',
        },
      },
      {
        key: 'evening',
        labelIt: 'Sera dopo cena',
        durationIt: '2–15 min',
        titleIt: '2 min Mindfulness + Tandem chat con stranieri',
        descriptionIt:
          'Concediti due minuti di respiro o consapevolezza prima di scrivere o parlare, poi invia anche solo 3 messaggi sinceri usando gli spunti pronti.',
        tipsIt: [
          'Prima di aprire la chat: 2 cicli di respirazione 4–7 o quadrata.',
          'Meglio semplice e reale che perfetto e bloccato.',
          'Dopo la chat, torna sulla routine Mindfulness o annota una vittoria nel Diario di Bordo.',
        ],
        linkIds: ['tandem', 'random_topic'],
        quickAction: {
          labelIt: 'Mindfulness pre-Tandem',
          targetView: 'mindfulness',
        },
        secondaryAction: {
          labelIt: 'Spunti Tandem',
          targetView: 'tools',
          toolTab: 'tandem',
        },
      },
    ],
  },
  {
    key: 'tuesday',
    jsDay: 2,
    labelIt: 'Martedì',
    shortIt: 'Mar',
    subtitleIt: 'Presenza, voce ad alta voce e primo esercizio scritto.',
    focusTagIt: 'Speaking & Scrittura',
    slots: [
      {
        key: 'morning',
        labelIt: 'Mattina presto',
        durationIt: '0–7 min',
        titleIt: 'SEND7 in sottofondo',
        descriptionIt:
          'Ascolta le notizie del giorno in sottofondo mentre prepari il caffè o la colazione, senza preoccuparti di capire ogni parola.',
        tipsIt: [
          'Lascia scorrere il ritmo naturale della voce.',
        ],
        linkIds: ['send7'],
      },
      {
        key: 'daytime',
        labelIt: 'Durante il giorno',
        durationIt: '30 secondi',
        titleIt: 'Thinking out loud (30s)',
        descriptionIt:
          'Descrivi ad alta voce ciò che stai facendo o scegli un tema casuale dal generatore. Non correggerti mentre parli.',
        tipsIt: [
          'Se manca una parola, gira intorno alla frase ("the thing you use to...").',
          'Registra la tua voce solo se ti va, altrimenti parla libera.',
        ],
        linkIds: ['random_topic'],
        quickAction: {
          labelIt: 'Avvia Timer 30s',
          targetView: 'tools',
          toolTab: 'timers',
          timerId: 'thinking30',
        },
      },
      {
        key: 'evening',
        labelIt: 'Sera dopo cena',
        durationIt: '10–15 min',
        titleIt: 'Mini-esercizio scritto / interattivo',
        descriptionIt:
          'Un breve allenamento mirato (scelta multipla, completamento o riformulazione) con verifica immediata e spiegazioni chiare in italiano.',
        tipsIt: [
          'Leggi sempre la spiegazione anche quando rispondi bene.',
          'Puoi filtrare gli esercizi per tema o pescarne uno casuale.',
        ],
        linkIds: [],
        quickAction: {
          labelIt: 'Vai agli esercizi',
          targetView: 'practice',
          practiceMode: 'exercises',
        },
      },
    ],
  },
  {
    key: 'wednesday',
    jsDay: 3,
    labelIt: 'Mercoledì',
    shortIt: 'Mer',
    subtitleIt: 'Inglese nelle mani: hobby, spesa e journaling.',
    focusTagIt: 'Hobby & Diario',
    journalDurationIt: '3–5 min',
    journalPromptEn:
      'Describe one small moment from today (a coffee, a hobby project, or a task) and how you felt about it. Write 4 to 6 simple sentences.',
    slots: [
      {
        key: 'morning',
        labelIt: 'Mattina presto',
        durationIt: '0–7 min',
        titleIt: 'SEND7 in sottofondo',
        descriptionIt:
          'Un breve ascolto quotidiano per mantenere il filo continuo senza aggiungere carico mentale.',
        tipsIt: ['Non fermarti a tradurre: lascia scorrere le immagini mentali.'],
        linkIds: ['send7'],
      },
      {
        key: 'daytime',
        labelIt: 'Durante il giorno',
        durationIt: 'Faccende / hobby',
        titleIt: 'Hobby in inglese (uncinetto / restauro / vintage) + lista spesa',
        descriptionIt:
          'Esplora il glossario artigianale con pronuncia audio, guarda un breve vlog di English by Jay e prepara la lista della spesa in inglese.',
        tipsIt: [
          'Collegare le parole a gesti reali (filato, vernice, cucina) fissa la memoria.',
          'Pronuncia ad alta voce gli articoli della spesa prima di uscire.',
        ],
        linkIds: ['englishbyjay'],
        quickAction: {
          labelIt: 'Hobby & Lista Spesa',
          targetView: 'tools',
          toolTab: 'hobbies',
        },
      },
      {
        key: 'evening',
        labelIt: 'Sera dopo cena',
        durationIt: '3–7 min',
        titleIt: 'Journaling (3–5 min) + opz. micro-shadowing (2 min)',
        descriptionIt:
          'Scrivi qualche riga sulla tua giornata nel quaderno, riascoltala ad alta voce e, se hai energia, fai 2 minuti di micro-shadowing con YouGlish.',
        tipsIt: [
          'Usa il pulsante di ascolto per sentire il ritmo di ciò che hai scritto.',
          'Usa YouGlish per sentire 2–3 esempi veri di una frase nuova.',
        ],
        linkIds: ['youglish'],
        quickAction: {
          labelIt: 'Scrivi nel Diario',
          targetView: 'practice',
          practiceMode: 'journal',
        },
      },
    ],
  },
  {
    key: 'thursday',
    jsDay: 4,
    labelIt: 'Giovedì',
    shortIt: 'Gio',
    subtitleIt: 'Ascolto curato, parole in casa e pratica attiva.',
    focusTagIt: 'Listening & Lessico',
    slots: [
      {
        key: 'morning',
        labelIt: 'Mattina presto',
        durationIt: '0–7 min',
        titleIt: 'SEND7 in sottofondo',
        descriptionIt:
          'Sette minuti di voce chiara e ritmata mentre inizia la giornata.',
        tipsIt: ['Prova a cogliere una sola espressione verbale ricorrente.'],
        linkIds: ['send7'],
      },
      {
        key: 'daytime',
        labelIt: 'Durante il giorno',
        durationIt: 'Faccende / casa',
        titleIt: 'BBC 6 Minute English + ESL-Lab + Micro-Labeling in casa',
        descriptionIt:
          'Scegli tra un episodio BBC o un dialogo breve su ESL-Lab, poi nomina o etichetta 3 oggetti della casa usando il nostro elenco interattivo.',
        tipsIt: [
          'Ripeti ogni oggetto in una frase breve ("I need to wipe the windowsill").',
          'Cambia stanza ogni settimana per arricchire il lessico concreto.',
        ],
        linkIds: ['bbc6min', 'esl_lab'],
        quickAction: {
          labelIt: 'Micro-Labeling Casa',
          targetView: 'tools',
          toolTab: 'labeling',
        },
      },
      {
        key: 'evening',
        labelIt: 'Sera dopo cena',
        durationIt: '10–15 min',
        titleIt: 'Mini-esercizio scritto / interattivo',
        descriptionIt:
          'Consolida phrasal verbs e vocabolario d’ascolto con gli esercizi interattivi e le spiegazioni immediate in italiano.',
        tipsIt: ['Dopo l’esercizio, annota 1 parola nuova tra le Victory Words.'],
        linkIds: [],
        quickAction: {
          labelIt: 'Vai agli esercizi',
          targetView: 'practice',
          practiceMode: 'exercises',
        },
      },
    ],
  },
  {
    key: 'friday',
    jsDay: 5,
    labelIt: 'Venerdì',
    shortIt: 'Ven',
    subtitleIt: 'Musica rock & vintage, leggerezza e chiusura settimana.',
    focusTagIt: 'Musica & Bilancio',
    journalDurationIt: '3–5 min',
    journalPromptEn:
      'What was the best part of your week, and what is one thing you are proud of doing in English? Write 4 to 6 sentences.',
    slots: [
      {
        key: 'morning',
        labelIt: 'Mattina presto',
        durationIt: '0–7 min',
        titleIt: 'SEND7 in sottofondo',
        descriptionIt:
          'Ultimo episodio feriale della settimana: ascolto rilassato, zero perfezionismo.',
        tipsIt: ['Festeggia la costanza: cinque mattine piccole valgono tantissimo.'],
        linkIds: ['send7'],
      },
      {
        key: 'daytime',
        labelIt: 'Durante il giorno',
        durationIt: 'Musica / IG',
        titleIt: 'Playlist rock / vintage + LyricsTraining + Save & Revisit IG',
        descriptionIt:
          'Ascolta un brano rock o vintage giocando con i testi su LyricsTraining, guarda uno sketch leggero di Aurora’s e metti da parte 1 contenuto IG.',
        tipsIt: [
          'Canta anche solo il ritornello per sciogliere ritmo e pronuncia.',
          'Salva il link del reel preferito per la Curated Sunday.',
        ],
        linkIds: ['lyricstraining', 'auroras'],
        quickAction: {
          labelIt: 'Apri Archivio IG',
          targetView: 'tools',
          toolTab: 'ig',
        },
      },
      {
        key: 'evening',
        labelIt: 'Sera dopo cena',
        durationIt: '3–5 min',
        titleIt: 'Journaling (3–5 min): chiusura settimana',
        descriptionIt:
          'Chiudi la settimana raccontando cosa è andato bene in inglese e passa dal Diario di Bordo per segnare errori trasformati e vittorie.',
        tipsIt: [
          'Dai spazio ai piccoli progressi, non solo a ciò che mancava.',
        ],
        linkIds: [],
        quickAction: {
          labelIt: 'Scrivi chiusura settimana',
          targetView: 'practice',
          practiceMode: 'journal',
        },
      },
    ],
  },
  {
    key: 'saturday',
    jsDay: 6,
    labelIt: 'Sabato',
    shortIt: 'Sab',
    subtitleIt: 'Ritmo lento: curiosità, voce e chiacchiere libere.',
    focusTagIt: 'Libero & Chat',
    slots: [
      {
        key: 'morning',
        labelIt: 'Mattina presto',
        durationIt: 'Libero',
        titleIt: 'Pausa libera',
        descriptionIt:
          'Nessun obbligo al mattino. Il riposo fa parte dell’apprendimento e consolida la memoria linguistica.',
        tipsIt: ['Goditi il sabato senza guardare il cronometro.'],
        linkIds: [],
        isFreeBreak: true,
      },
      {
        key: 'daytime',
        labelIt: 'Durante il giorno',
        durationIt: '30s + 1 clip',
        titleIt: 'Thinking out loud (30s) + 1 clip/reel a piacere',
        descriptionIt:
          'Racconta in 30 secondi cosa hai in programma, poi scegli una clip leggera di Churchill_Returns, Aurora’s o English by Jay.',
        tipsIt: [
          'Annota qui sotto una frase che ti ha fatto sorridere o che vuoi riutilizzare.',
        ],
        linkIds: ['random_topic', 'churchill_returns', 'auroras', 'englishbyjay'],
        quickAction: {
          labelIt: 'Timer 30s',
          targetView: 'tools',
          toolTab: 'timers',
          timerId: 'thinking30',
        },
      },
      {
        key: 'evening',
        labelIt: 'Sera dopo cena',
        durationIt: '2–15 min',
        titleIt: '2 min Mindfulness + Tandem chat',
        descriptionIt:
          'Prima di iniziare, fai un breve respiro 4–7 o quadrato per tornare presente. Poi una chiacchiera leggera del weekend: musica, mercati vintage o ciò che ti va.',
        tipsIt: [
          'Accogli eventuale tensione senza giudizio e sposta l’attenzione sull’altra persona.',
          'Usa il generatore di temi se la chat rallenta.',
        ],
        linkIds: ['tandem', 'random_topic'],
        quickAction: {
          labelIt: 'Mindfulness pre-Tandem',
          targetView: 'mindfulness',
        },
        secondaryAction: {
          labelIt: 'Spunti Tandem',
          targetView: 'tools',
          toolTab: 'tandem',
        },
      },
    ],
  },
  {
    key: 'sunday',
    jsDay: 0,
    labelIt: 'Domenica',
    shortIt: 'Dom',
    subtitleIt: 'Curated Sunday nel pomeriggio, shadowing e sguardo lungo.',
    focusTagIt: 'Curated Sunday',
    journalDurationIt: '5–10 min',
    journalPromptEn:
      'Look back at your week: one thing you learned, one mistake that taught you something, and one intention for next week. Write 6 to 10 sentences.',
    slots: [
      {
        key: 'morning',
        labelIt: 'Mattina presto',
        durationIt: 'Libero',
        titleIt: 'Libero',
        descriptionIt:
          'Mattinata senza compiti: la pratica riprende con calma nel pomeriggio con la Curated Sunday.',
        tipsIt: ['Dormi, leggi, esci: la lingua sedimenta nel silenzio.'],
        linkIds: [],
        isFreeBreak: true,
      },
      {
        key: 'daytime',
        labelIt: 'Pomeriggio',
        durationIt: '15–20 min',
        titleIt: 'Curated Sunday: 1 contenuto IG salvato + Shadowing (5 min)',
        descriptionIt:
          'Riprendi un contenuto salvato durante la settimana, poi dedica 5 minuti allo shadowing su una serie TV, Churchill_Returns, English by Jay o YouGlish.',
        tipsIt: [
          'Metti pausa dopo ogni frase breve e ripeti imitando intonazione e pause.',
          'Segna il contenuto IG come "rivisto" appena hai finito.',
        ],
        linkIds: ['youglish', 'churchill_returns', 'englishbyjay'],
        quickAction: {
          labelIt: 'Timer Shadowing 5 min',
          targetView: 'tools',
          toolTab: 'timers',
          timerId: 'shadow5',
        },
      },
      {
        key: 'evening',
        labelIt: 'Sera dopo cena',
        durationIt: '5–15 min',
        titleIt: 'Journaling esteso (5–10 min) + Mindfulness & Tandem',
        descriptionIt:
          'Scrivi una riflessione sulla settimana nel tuo quaderno, poi dedica due minuti alla mindfulness prima e dopo la chat su Tandem.',
        tipsIt: ['Rileggi le tue Victory Words settimanali nel Diario di Bordo.'],
        linkIds: ['tandem'],
        quickAction: {
          labelIt: 'Apri Diario esteso',
          targetView: 'practice',
          practiceMode: 'journal',
        },
        secondaryAction: {
          labelIt: 'Mindfulness pre-Tandem',
          targetView: 'mindfulness',
        },
      },
    ],
  },
];

export const DAY_BY_KEY: Record<DayKey, DayRoutine> = WEEKLY_ROUTINE.reduce(
  (acc, day) => {
    acc[day.key] = day;
    return acc;
  },
  {} as Record<DayKey, DayRoutine>
);

export const INITIAL_EXERCISES: ExerciseItem[] = [
  {
    id: 'ex-1',
    titleIt: 'Present Perfect vs Past Simple',
    theme: 'Hobby & Vintage',
    type: 'choice',
    promptEn: 'I ___ that old wooden mirror last Saturday, and I ___ restoring it yet.',
    hintIt: 'Nota "last Saturday" (tempo concluso) e "yet" (azione ancora non terminata).',
    options: [
      'bought / have not finished',
      'have bought / did not finish',
      'buy / do not finish',
      'was buying / finished',
    ],
    answer: 'bought / have not finished',
    explanationIt:
      'Con un momento preciso nel passato ("last Saturday") si usa il Past Simple (bought). Con "yet" per azioni ancora aperte nel presente si usa il Present Perfect (have not finished).',
  },
  {
    id: 'ex-2',
    titleIt: 'Preposizioni nella routine mattutina',
    theme: 'Routine & Casa',
    type: 'fill',
    promptEn: 'Every morning I listen ___ SEND7 while I wait ___ my coffee to brew.',
    hintIt: 'Due piccole preposizioni fisse dopo "listen" e "wait". (Scrivi: to / for)',
    options: [],
    answer: 'to / for',
    explanationIt:
      'In inglese si dice sempre "listen TO something" e "wait FOR someone/something".',
  },
  {
    id: 'ex-3',
    titleIt: 'Riformula in modo più naturale',
    theme: 'Tandem & Parlato',
    type: 'rewrite',
    promptEn: 'Rewrite naturally: "I want to do progress in English because I feel me blocked when I speak."',
    hintIt: 'Attenzione a "make progress" (non do) e al verbo "feel blocked" (senza "me").',
    options: [],
    answer: 'I want to make progress in English because I feel blocked when I speak.',
    explanationIt:
      'Si usa la collocazione "make progress" (fare progressi) e "feel" non è riflessivo in inglese ("I feel blocked", non "I feel me blocked").',
  },
  {
    id: 'ex-4',
    titleIt: 'Vocabolario d’ascolto',
    theme: 'Podcast & Ascolto',
    type: 'choice',
    promptEn: 'If a task is manageable and fits easily into your busy day, it is ___ to keep up with.',
    hintIt: 'Quale aggettivo significa "sostenibile" o "gestibile nel tempo"?',
    options: ['sustainable', 'exhausting', 'unavoidable', 'awkward'],
    answer: 'sustainable',
    explanationIt:
      '"Sustainable" indica qualcosa che puoi mantenere nel tempo senza esaurirti. Un ottimo concetto anche per la pratica quotidiana!',
  },
  {
    id: 'ex-5',
    titleIt: 'Phrasal verbs di casa e uncinetto',
    theme: 'Hobby & Vintage',
    type: 'rewrite',
    promptEn: 'Translate into natural English: "Ho buttato via le scatole vecchie e ho riordinato il tavolo prima di lavorare all’uncinetto."',
    hintIt: 'Prova a usare "throw away" e "tidy up".',
    options: [],
    answer: 'I threw away the old boxes and tidied up the table before crocheting.',
    explanationIt:
      '"Throw away" = buttare via; "tidy up" = riordinare. Dopo "before" senza soggetto si usa la forma in -ing ("before crocheting").',
  },
  {
    id: 'ex-6',
    titleIt: 'Mercatino vintage e affari',
    theme: 'Hobby & Vintage',
    type: 'choice',
    promptEn: 'That antique brass lamp at the flea market was such a great ___!',
    hintIt: 'Espressione inglese per indicare "un vero ritrovamento / affare".',
    options: ['find', 'search', 'found', 'lookup'],
    answer: 'find',
    explanationIt:
      '"A great find" (sostantivo) è l’espressione più usata nel mondo vintage e thrifting per un oggetto bello trovato a buon prezzo.',
  },
  {
    id: 'ex-7',
    titleIt: 'Uncinetto: errore nella riga',
    theme: 'Hobby & Vintage',
    type: 'fill',
    promptEn: 'I missed a stitch, so I had to ___ out the last row and start again.',
    hintIt: 'Verbo che significa "disfare / sfilare" (si usa anche "frog").',
    options: [],
    answer: 'rip',
    explanationIt:
      '"Rip out" significa disfare un lavoro a maglia o uncinetto (da cui nasce anche lo slang "to frog": rip-it, rip-it!).',
  },
  {
    id: 'ex-8',
    titleIt: 'Chiedere di ripetere su Tandem',
    theme: 'Tandem & Parlato',
    type: 'choice',
    promptEn: 'Sorry, I did not catch that last word. Could you ___ it a bit more slowly?',
    hintIt: 'Verbo neutro e gentile per chiedere di ripetere.',
    options: ['say', 'tell', 'talk', 'speak'],
    answer: 'say',
    explanationIt:
      'Si usa "say something" (senza persona obbligatoria subito dopo), mentre "tell" richiede di solito chi ascolta ("tell me").',
  },
  {
    id: 'ex-9',
    titleIt: 'Riformula un messaggio di apertura',
    theme: 'Tandem & Parlato',
    type: 'rewrite',
    promptEn: 'Rewrite politely: "I have free time tonight, we can talk if you want?"',
    hintIt: 'In inglese serve l’inversione interrogativa e un tono morbido con "would you like to".',
    options: [],
    answer: "I'm free tonight — would you like to chat for a few minutes?",
    explanationIt:
      '"I’m free tonight" suona molto più naturale di "I have free time", e "would you like to chat" è la forma cortese standard.',
  },
  {
    id: 'ex-10',
    titleIt: 'False friend: eventually',
    theme: 'Podcast & Ascolto',
    type: 'choice',
    promptEn: 'After sanding the table for three afternoons, I ___ got the smooth finish I wanted.',
    hintIt: 'Attenzione: in inglese "eventually" NON significa "eventualmente"!',
    options: ['eventually', 'possibly', 'actually', 'presently'],
    answer: 'eventually',
    explanationIt:
      '"Eventually" significa "alla fine / dopo un po’ di tempo". Per dire "eventualmente" in inglese si usa "if necessary" o "possibly".',
  },
  {
    id: 'ex-11',
    titleIt: 'Musica rock: "used to"',
    theme: 'Musica',
    type: 'choice',
    promptEn: 'My dad ___ play vinyl records every Sunday morning when I was little.',
    hintIt: 'Struttura per parlare di abitudini del passato che ora non ci sono più.',
    options: ['used to', 'use to', 'is used to', 'uses to'],
    answer: 'used to',
    explanationIt:
      '"Used to + verbo base" esprime un’abitudine passata. "Be used to + -ing" invece significa "essere abituati a".',
  },
  {
    id: 'ex-12',
    titleIt: 'Canzoni e ascolto',
    theme: 'Musica',
    type: 'fill',
    promptEn: 'I love turning ___ the volume when my favourite classic rock song comes on.',
    hintIt: 'Preposizione per "alzare" il volume.',
    options: [],
    answer: 'up',
    explanationIt:
      '"Turn up the volume" = alzare il volume; "turn down" = abbassarlo; "turn off" = spegnere.',
  },
  {
    id: 'ex-13',
    titleIt: 'For vs Since',
    theme: 'Routine & Casa',
    type: 'choice',
    promptEn: 'I have been drinking herbal tea in the evenings ___ about two months.',
    hintIt: 'Si tratta di una durata o di un punto preciso nel tempo?',
    options: ['for', 'since', 'from', 'during'],
    answer: 'for',
    explanationIt:
      '"For" introduce una durata ("for two months", "for ten minutes"); "since" indica l’inizio esatto ("since October", "since Monday").',
  },
  {
    id: 'ex-14',
    titleIt: 'Phrasal verb del mattino',
    theme: 'Routine & Casa',
    type: 'choice',
    promptEn: 'I need a strong espresso to ___ properly this morning.',
    hintIt: 'Phrasal verb comune che significa "svegliarsi davvero".',
    options: ['wake up', 'get out', 'look up', 'put on'],
    answer: 'wake up',
    explanationIt:
      '"Wake up" = svegliarsi (aprire gli occhi / attivare la mente). "Get up" = alzarsi fisicamente dal letto.',
  },
  {
    id: 'ex-15',
    titleIt: 'Connettori nel diario',
    theme: 'Podcast & Ascolto',
    type: 'fill',
    promptEn: 'I felt a bit tired today; ___, I still listened to a six-minute episode.',
    hintIt: 'Connettore elegante per dire "tuttavia / comunque" (inizia con h...).',
    options: [],
    answer: 'however',
    explanationIt:
      '"However" collega due frasi contrastanti ed è perfetto anche per rendere il journaling più fluido (seguito di solito da una virgola).',
  },
  {
    id: 'ex-16',
    titleIt: 'Descrivere un oggetto di casa',
    theme: 'Routine & Casa',
    type: 'rewrite',
    promptEn: 'Translate into natural English: "Ho appoggiato la tazza sul sottobicchiere vicino al davanzale."',
    hintIt: 'Usa "coaster" (sottobicchiere) e "windowsill" (davanzale).',
    options: [],
    answer: 'I put the mug on the coaster near the windowsill.',
    explanationIt:
      'Un ottimo esercizio per collegare il Micro-Labeling domestico a frasi intere che puoi visualizzare nella tua stanza.',
  },
  {
    id: 'ex-17',
    titleIt: 'Dare la propria opinione con calma',
    theme: 'Tandem & Parlato',
    type: 'choice',
    promptEn: 'In my opinion, listening to short stories is better ___ memorising long word lists.',
    hintIt: 'Attenzione: non confondere "then" con "than"!',
    options: ['than', 'then', 'of', 'that'],
    answer: 'than',
    explanationIt:
      'Nei paragoni si usa sempre "than" (più di / meglio di). "Then" indica il tempo ("poi / allora").',
  },
  {
    id: 'ex-18',
    titleIt: 'Chiusura di una conversazione',
    theme: 'Tandem & Parlato',
    type: 'rewrite',
    promptEn: 'Rewrite warmly: "It was good to speak with you, now I must go to sleep."',
    hintIt: 'Usa un’espressione naturale come "It was lovely chatting" e "I should get some sleep".',
    options: [],
    answer: "It was lovely chatting with you! I should get some sleep now, talk soon.",
    explanationIt:
      '"Chatting" è più leggero e amichevole di "speaking", e "I should get some sleep" suona molto più naturale di "I must go to sleep".',
  },
];

export interface GlossaryItem {
  id: string;
  term: string;
  it: string;
  example: string;
}

export const HOBBY_GLOSSARIES: Record<'crochet' | 'restoration' | 'vintage', { labelIt: string; items: GlossaryItem[] }> = {
  crochet: {
    labelIt: 'Uncinetto (Crochet)',
    items: [
      { id: 'cr-1', term: 'yarn', it: 'filato / gomitolo', example: 'This cotton yarn is very soft.' },
      { id: 'cr-2', term: 'crochet hook', it: 'uncinetto (strumento)', example: 'I need a 4 mm crochet hook.' },
      { id: 'cr-3', term: 'chain stitch', it: 'catenella', example: 'Start with twelve chain stitches.' },
      { id: 'cr-4', term: 'slip knot', it: 'nodo scorsoio', example: 'Make a slip knot to begin the pattern.' },
      { id: 'cr-5', term: 'to frog (rip out)', it: 'disfare il lavoro', example: 'I missed a stitch, so I had to frog this row.' },
      { id: 'cr-6', term: 'weave in the ends', it: 'nascondere i fili', example: 'I always weave in the ends at the finish.' },
    ],
  },
  restoration: {
    labelIt: 'Restauro Mobili',
    items: [
      { id: 're-1', term: 'sandpaper', it: 'carta vetrata', example: 'Use fine sandpaper between coats.' },
      { id: 're-2', term: 'wood grain', it: 'venatura del legno', example: 'Always sand along the wood grain.' },
      { id: 're-3', term: 'varnish / wood wax', it: 'vernice trasparente / cera', example: 'Beeswax brings back the warm shine.' },
      { id: 're-4', term: 'to strip old paint', it: 'sverniciare', example: 'It took an hour to strip the old paint.' },
      { id: 're-5', term: 'hinge / brass handle', it: 'cerniera / maniglia in ottone', example: 'I polished the vintage brass handles.' },
      { id: 're-6', term: 'scratch / dent', it: 'graffio / ammaccatura', example: 'A bit of filler will hide that deep scratch.' },
    ],
  },
  vintage: {
    labelIt: 'Vintage & Thrifting',
    items: [
      { id: 'vi-1', term: 'flea market', it: 'mercatino delle pulci', example: 'We spent Sunday morning at the flea market.' },
      { id: 'vi-2', term: 'a great find', it: 'un vero affare / ritrovamento', example: 'That brass lamp was such a great find.' },
      { id: 'vi-3', term: 'one-of-a-kind', it: 'pezzo unico', example: 'I love thrifting for one-of-a-kind pieces.' },
      { id: 'vi-4', term: 'wear and tear', it: 'segni del tempo / usura', example: 'Minor wear and tear gives it character.' },
      { id: 'vi-5', term: 'to haggle / bargain', it: 'contrattare il prezzo', example: 'Do you usually bargain at vintage stalls?' },
      { id: 'vi-6', term: 'upcycling', it: 'riuso creativo', example: 'Upcycling old jars is relaxing and sustainable.' },
    ],
  },
};

export const HOME_LABELING_ROOMS: Array<{ roomIt: string; items: Array<{ id: string; en: string; it: string }> }> = [
  {
    roomIt: 'Cucina',
    items: [
      { id: 'lab-k1', en: 'cutting board', it: 'tagliere' },
      { id: 'lab-k2', en: 'colander', it: 'scolapasta' },
      { id: 'lab-k3', en: 'kettle', it: 'bollitore' },
      { id: 'lab-k4', en: 'dish towel', it: 'strofinaccio' },
      { id: 'lab-k5', en: 'ladle', it: 'mestolo' },
      { id: 'lab-k6', en: 'drawer', it: 'cassetto' },
    ],
  },
  {
    roomIt: 'Soggiorno',
    items: [
      { id: 'lab-l1', en: 'windowsill', it: 'davanzale' },
      { id: 'lab-l2', en: 'coaster', it: 'sottobicchiere' },
      { id: 'lab-l3', en: 'throw blanket', it: 'coperta da divano / plaid' },
      { id: 'lab-l4', en: 'bookshelf', it: 'libreria' },
      { id: 'lab-l5', en: 'lampshade', it: 'paralume' },
      { id: 'lab-l6', en: 'curtains', it: 'tende' },
    ],
  },
  {
    roomIt: 'Bagno & Ingressi',
    items: [
      { id: 'lab-b1', en: 'light switch', it: 'interruttore della luce' },
      { id: 'lab-b2', en: 'coat rack', it: 'appendiabiti' },
      { id: 'lab-b3', en: 'doormat', it: 'zerbino' },
      { id: 'lab-b4', en: 'faucet / tap', it: 'rubinetto' },
      { id: 'lab-b5', en: 'laundry basket', it: 'cesta dei panni' },
      { id: 'lab-b6', en: 'sponge', it: 'spugna' },
    ],
  },
];

export const DIGITAL_ENV_CHECKLIST: Array<{ id: string; textIt: string; detailIt: string }> = [
  { id: 'de-1', textIt: 'Imposta la lingua di 1 app quotidiana in inglese', detailIt: 'Es. Instagram, Spotify, meteo o navigatore.' },
  { id: 'de-2', textIt: 'Segui 2 creator in inglese sui tuoi hobby reali', detailIt: 'Uncinetto, restauro, musica rock o ironia britannica.' },
  { id: 'de-3', textIt: 'Crea una cartella "Save & Revisit" su Instagram', detailIt: 'Salva solo 1–2 video a settimana per non disperdere attenzione.' },
  { id: 'de-4', textIt: 'Scrivi 1 ricerca su Google/YouTube direttamente in inglese', detailIt: 'Es. "easy granny square border" invece che in italiano.' },
];

export const THINKING_OUT_LOUD_PROMPTS: string[] = [
  'Describe what you can see from the window right now in 3 short sentences.',
  'What is the best coffee or meal you had this week, and why?',
  'Explain one small step of your current hobby project as if teaching a friend.',
  'What is one thing you are looking forward to this weekend?',
  'Describe your mood today using a weather metaphor and one simple reason.',
  'Talk about an old song or album you never get tired of hearing.',
];

export const TANDEM_ICEBREAKERS: Array<{ contextIt: string; textEn: string }> = [
  {
    contextIt: 'Inizio semplice',
    textEn: "Hi! I'm practising my English. What's a small thing that made your day better today?",
  },
  {
    contextIt: 'Hobby e tempo libero',
    textEn: 'Do you have a relaxing hobby? Lately I’ve been enjoying crochet and vintage furniture.',
  },
  {
    contextIt: 'Musica e podcast',
    textEn: "I'm listening to classic rock and short news podcasts to train my ear. Any recommendations?",
  },
  {
    contextIt: 'Weekend (Sabato / Domenica)',
    textEn: 'Happy weekend! Do you prefer quiet mornings at home or exploring markets and cafés?',
  },
  {
    contextIt: 'Quando serve tempo',
    textEn: "I'm still building my confidence, so feel free to correct one natural phrase if you notice it!",
  },
];

export const ROCK_VINTAGE_IDEAS: Array<{ artist: string; track: string; whyIt: string }> = [
  { artist: 'Fleetwood Mac', track: 'Dreams', whyIt: 'Ritmo lento e dizione molto chiara, ottimo su LyricsTraining.' },
  { artist: 'David Bowie', track: 'Starman', whyIt: 'Immagini semplici, pronuncia britannica iconica.' },
  { artist: 'Creedence Clearwater Revival', track: 'Have You Ever Seen the Rain', whyIt: 'Perfetta per fissare il Present Perfect.' },
  { artist: 'The Beatles', track: 'Here Comes the Sun', whyIt: 'Lessico quotidiano solare e struttura ripetitiva.' },
  { artist: 'Queen', track: 'Crazy Little Thing Called Love', whyIt: 'Tocco rockabilly vintage e frasi cortissime.' },
];

export const DEFAULT_SHOPPING_SUGGESTIONS: Array<Omit<ShoppingItem, 'id' | 'checked'>> = [
  { en: 'olive oil', it: 'olio d’oliva', category: 'Cucina' },
  { en: 'ground coffee', it: 'caffè macinato', category: 'Cucina' },
  { en: 'sourdough bread', it: 'pane a lievitazione naturale', category: 'Cucina' },
  { en: 'chickpeas', it: 'ceci', category: 'Cucina' },
  { en: 'cherry tomatoes', it: 'pomodorini', category: 'Frutta e Verdura' },
  { en: 'zucchini / courgettes', it: 'zucchine', category: 'Frutta e Verdura' },
  { en: 'lemons', it: 'limoni', category: 'Frutta e Verdura' },
  { en: 'dish soap', it: 'detersivo piatti', category: 'Casa' },
  { en: 'baking paper', it: 'carta da forno', category: 'Casa' },
  { en: 'beeswax / sandpaper', it: 'cera d’api / carta vetrata', category: 'Altro' },
];

export const CHALLENGE_TOPICS: string[] = [
  'a relaxing morning coffee or tea ritual',
  'your current crochet or craft project',
  'an old object you found or restored',
  'a rock or vintage song you love',
  'a small victory from today',
  'a corner of your home (using Micro-Labeling words)',
  'a curious fact from SEND7 or BBC 6 Minute English',
  'your ideal quiet Sunday afternoon',
];

export const CHALLENGE_STRUCTURES: string[] = [
  'Use at least one verb in the Past Simple and one in the Present Perfect.',
  'Include one comparison using "better than" or "more ... than".',
  'Use "used to" to mention a small habit from the past.',
  'Connect two ideas using "however" or "even though".',
  'Include one phrasal verb (e.g. tidy up, pick up, slow down, throw away).',
  'Use "for" or "since" to talk about how long you have enjoyed something.',
];

export const CHALLENGE_FORMATS: string[] = [
  'Write 3 short sentences in the Journaling tab.',
  'Say it out loud for 30 seconds without stopping.',
  'Turn it into a friendly message you could send on Tandem.',
  'Write 2 sentences and read them aloud using YouGlish rhythm.',
];
