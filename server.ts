import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: '1mb' }));

const MODEL = 'gemini-helium';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Chiave Gemini non configurata sul server (GEMINI_API_KEY mancante).');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function handleApiError(res: Response, error: unknown, contextLabel: string) {
  const message = error instanceof Error ? error.message : 'Errore imprevisto nella richiesta AI.';
  const lower = message.toLowerCase();
  let status = 500;
  let userMessage = `Errore durante ${contextLabel}: ${message}`;

  if (lower.includes('free tier is not available') || lower.includes('set up billing') || lower.includes('paid tier')) {
    status = 403;
    userMessage =
      'Il piano gratuito di Gemini API non è disponibile per questo progetto: è necessario attivare la fatturazione (o selezionare una chiave con fatturazione attiva in Settings > Secrets).';
  } else if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403') || lower.includes('mancante')) {
    status = 403;
    userMessage = 'Servizio AI non autorizzato o chiave non valida. Verifica la configurazione in Settings > Secrets.';
  } else if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    status = 429;
    userMessage = 'Quota AI temporaneamente esaurita. Attendi qualche istante e riprova.';
  }

  console.error(`[API Error - ${contextLabel}]`, error);
  res.status(status).json({ error: userMessage });
}

function parseJsonResponse<T>(raw: string | undefined): T {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    throw new Error('Risposta vuota ricevuta dal modello AI.');
  }
  const cleaned = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  return JSON.parse(cleaned) as T;
}

app.post('/api/feedback/journal', async (req: Request, res: Response) => {
  try {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
    if (text.length < 10) {
      res.status(400).json({ error: 'Scrivi almeno 10 caratteri in inglese prima di richiedere la revisione.' });
      return;
    }
    if (text.length > 4000) {
      res.status(400).json({ error: 'Il testo è troppo lungo (massimo 4000 caratteri).' });
      return;
    }

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: MODEL,
      store: false,
      system_instruction:
        'Sei un tutor paziente e incoraggiante per studenti italiani che scrivono un diario quotidiano in inglese a livello intermedio. ' +
        'Rispondi solo in JSON valido seguendo lo schema. ' +
        'Mantieni il tono caloroso, concreto e non giudicante. ' +
        'improvedVersion deve restare naturale, chiaro e accessibile. ' +
        'Non citare mai codici CEFR (come B1, B2) nelle risposte. ' +
        'Tutte le spiegazioni (praiseIt, explanationIt, meaningIt) devono essere in italiano chiaro e semplice.',
      input: `Prompt del giorno: ${prompt || 'Free journaling'}\n\nTesto dell'utente:\n"""${text}"""`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            improvedVersion: {
              type: 'string',
              description: 'Versione più naturale e corretta del testo in inglese, mantenendo voce e idee originali.',
            },
            praiseIt: {
              type: 'string',
              description: 'Un commento positivo in italiano su ciò che funziona bene nel testo.',
            },
            corrections: {
              type: 'array',
              description: 'Massimo 5 correzioni mirate e utili.',
              items: {
                type: 'object',
                properties: {
                  original: { type: 'string' },
                  corrected: { type: 'string' },
                  explanationIt: { type: 'string' },
                },
                required: ['original', 'corrected', 'explanationIt'],
              },
            },
            usefulExpressions: {
              type: 'array',
              description: '2 o 3 espressioni naturali in inglese collegate al testo.',
              items: {
                type: 'object',
                properties: {
                  phrase: { type: 'string' },
                  meaningIt: { type: 'string' },
                  example: { type: 'string' },
                },
                required: ['phrase', 'meaningIt', 'example'],
              },
            },
          },
          required: ['improvedVersion', 'praiseIt', 'corrections', 'usefulExpressions'],
        },
      },
    });

    const parsed = parseJsonResponse<{
      improvedVersion: string;
      praiseIt: string;
      corrections: Array<{ original: string; corrected: string; explanationIt: string }>;
      usefulExpressions: Array<{ phrase: string; meaningIt: string; example: string }>;
    }>(interaction.output_text);

    res.json(parsed);
  } catch (error) {
    handleApiError(res, error, 'la revisione del journaling');
  }
});

app.post('/api/exercises/evaluate', async (req: Request, res: Response) => {
  try {
    const promptEn = typeof req.body?.promptEn === 'string' ? req.body.promptEn.trim() : '';
    const userAnswer = typeof req.body?.userAnswer === 'string' ? req.body.userAnswer.trim() : '';
    const expectedAnswer = typeof req.body?.expectedAnswer === 'string' ? req.body.expectedAnswer.trim() : '';
    const exerciseType = typeof req.body?.type === 'string' ? req.body.type.trim() : 'rewrite';

    if (!promptEn || userAnswer.length < 1) {
      res.status(400).json({ error: 'Inserisci una risposta prima di chiedere la valutazione.' });
      return;
    }
    if (userAnswer.length > 1200) {
      res.status(400).json({ error: 'Risposta troppo lunga (massimo 1200 caratteri).' });
      return;
    }

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: MODEL,
      store: false,
      system_instruction:
        'Sei un tutor di inglese intermedio per studenti italiani. Valuta la risposta in modo preciso ma incoraggiante. ' +
        'Se la risposta ha un piccolo errore ma è comprensibile, valorizza comunque il tentativo. ' +
        'Non citare mai codici CEFR (come B1, B2). Tutti i feedback e consigli devono essere in italiano semplice. Rispondi solo in JSON valido.',
      input:
        `Tipo esercizio: ${exerciseType}\n` +
        `Consegna: ${promptEn}\n` +
        `Risposta di riferimento (opzionale): ${expectedAnswer || 'nessuna'}\n` +
        `Risposta dell'utente: ${userAnswer}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            isGood: { type: 'boolean' },
            scoreLabel: {
              type: 'string',
              description: 'Breve etichetta in italiano, es. "Ben fatto", "Quasi perfetto", "Da rifinire".',
            },
            feedbackIt: { type: 'string', description: 'Spiegazione chiara in italiano (2-3 frasi).' },
            suggestedAnswer: { type: 'string', description: 'Frase naturale consigliata in inglese.' },
            tipIt: { type: 'string', description: 'Un micro-consiglio pratico da ricordare in italiano.' },
          },
          required: ['isGood', 'scoreLabel', 'feedbackIt', 'suggestedAnswer', 'tipIt'],
        },
      },
    });

    const parsed = parseJsonResponse<{
      isGood: boolean;
      scoreLabel: string;
      feedbackIt: string;
      suggestedAnswer: string;
      tipIt: string;
    }>(interaction.output_text);

    res.json(parsed);
  } catch (error) {
    handleApiError(res, error, 'la valutazione dell’esercizio');
  }
});

app.post('/api/exercises/generate', async (req: Request, res: Response) => {
  try {
    const theme = typeof req.body?.theme === 'string' ? req.body.theme.trim() : 'vita quotidiana';
    const type = req.body?.type === 'fill' || req.body?.type === 'choice' || req.body?.type === 'rewrite'
      ? req.body.type
      : 'fill';

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: MODEL,
      store: false,
      system_instruction:
        'Crea un singolo mini-esercizio di inglese di difficoltà intermedia quotidiana per uno studente italiano. ' +
        'Temi preferiti: uncinetto, restauro, oggetti vintage, musica rock, routine mattutina, BBC 6 Minute English, conversazione su Tandem. ' +
        'Le istruzioni brevi e la spiegazione sono in italiano; la frase/esercizio è in inglese. Non citare mai codici CEFR (come B1, B2). ' +
        'Se type è "choice", fornisci esattamente 4 opzioni in options di cui una sola corretta uguale ad answer. ' +
        'Se type è "fill" o "rewrite", options può essere un array vuoto [].',
      input: `Tema: ${theme.slice(0, 120)}\nTipo richiesto: ${type}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            titleIt: { type: 'string' },
            type: { type: 'string', enum: ['fill', 'choice', 'rewrite'] },
            promptEn: { type: 'string' },
            hintIt: { type: 'string' },
            options: { type: 'array', items: { type: 'string' } },
            answer: { type: 'string' },
            explanationIt: { type: 'string' },
          },
          required: ['titleIt', 'type', 'promptEn', 'hintIt', 'options', 'answer', 'explanationIt'],
        },
      },
    });

    const parsed = parseJsonResponse<{
      titleIt: string;
      type: 'fill' | 'choice' | 'rewrite';
      promptEn: string;
      hintIt: string;
      options: string[];
      answer: string;
      explanationIt: string;
    }>(interaction.output_text);

    res.json({
      id: `ai-${Date.now()}`,
      theme: theme.slice(0, 60),
      ...parsed,
    });
  } catch (error) {
    handleApiError(res, error, 'la generazione dell’esercizio');
  }
});

app.post('/api/logbook/reframe', async (req: Request, res: Response) => {
  try {
    const oldThought = typeof req.body?.oldThought === 'string' ? req.body.oldThought.trim() : '';
    if (oldThought.length < 5) {
      res.status(400).json({ error: 'Scrivi prima il pensiero o il blocco che hai notato oggi.' });
      return;
    }
    if (oldThought.length > 1200) {
      res.status(400).json({ error: 'Testo troppo lungo (massimo 1200 caratteri).' });
      return;
    }

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: MODEL,
      store: false,
      system_instruction:
        'Sei un coach empatico e concreto di apprendimento linguistico per persone italiane adulte che imparano l’inglese. ' +
        'Aiuta a trasformare il self-talk critico o il blocco emotivo in un self-talk realistico, gentile e funzionale (no positività tossica, tono sobrio e caldo). ' +
        'Rispondi solo in italiano e in JSON valido.',
      input: `Cosa mi sono detta oggi: """${oldThought}"""`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            functionalThought: {
              type: 'string',
              description: 'Una frase in prima persona realistica e funzionale da dirsi al posto del pensiero critico.',
            },
            microAction: {
              type: 'string',
              description: 'Una micro-azione concreta di 1-2 minuti per intervenire la prossima volta.',
            },
            encouragement: {
              type: 'string',
              description: 'Una breve nota di prospettiva (1 frase) sull’apprendimento delle lingue.',
            },
          },
          required: ['functionalThought', 'microAction', 'encouragement'],
        },
      },
    });

    const parsed = parseJsonResponse<{
      functionalThought: string;
      microAction: string;
      encouragement: string;
    }>(interaction.output_text);

    res.json(parsed);
  } catch (error) {
    handleApiError(res, error, 'la riformulazione del self-talk');
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Quaderno d'Inglese server ready on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
