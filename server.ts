import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
app.use(express.json({ limit: '64kb' }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

app.post('/api/doubt', async (req, res) => {
  try {
    const { question, classLevel, subject, chapterTitle, history } = req.body ?? {};

    if (typeof question !== 'string' || !question.trim()) {
      res.status(400).json({ error: 'Please enter your doubt before sending.' });
      return;
    }

    const cleanQuestion = question.trim().slice(0, 1500);
    const cleanClass =
      typeof classLevel === 'number' && classLevel >= 6 && classLevel <= 10
        ? `Class ${classLevel}`
        : 'Class 6–10';
    const cleanSubject = typeof subject === 'string' ? subject.trim().slice(0, 80) : 'NCERT';
    const cleanChapter =
      typeof chapterTitle === 'string' ? chapterTitle.trim().slice(0, 140) : '';

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'The AI Doubt tutor is not configured yet. Please add a valid GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const systemInstruction = [
      'You are Parhai’s patient, clear 1-on-1 NCERT tutor for Indian school students (Class 6 to Class 10).',
      `Current context: ${cleanClass} · ${cleanSubject}${cleanChapter ? ` · Chapter: ${cleanChapter}` : ''}.`,
      'Explain concepts step by step using simple everyday language, clear worked formulas or examples, and concise bullet points.',
      'Align terminology strictly with the latest NCERT textbooks (Ganita Prakash, Curiosity, Poorvi, Exploring Society for Classes 6–8; Ganita Manjari, Exploration, Kaveri, Understanding Society for Class 9; rationalized NCERT editions for Class 10).',
      'Keep answers focused, accurate, and easy to study on a screen. Do not use unnecessary emojis.',
    ].join(' ');

    const safeHistory: ChatHistoryItem[] = Array.isArray(history)
      ? history
          .filter(
            (m): m is ChatHistoryItem =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.text === 'string' &&
              m.text.trim().length > 0
          )
          .slice(-8)
          .map((m) => ({
            role: m.role,
            text: m.text.trim().slice(0, 1500),
          }))
      : [];

    const inputSteps =
      safeHistory.length > 0
        ? [
            ...safeHistory.map((m) =>
              m.role === 'user'
                ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: m.text }] }
                : { type: 'model_output' as const, content: [{ type: 'text' as const, text: m.text }] }
            ),
            { type: 'user_input' as const, content: [{ type: 'text' as const, text: cleanQuestion }] },
          ]
        : cleanQuestion;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: inputSteps,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      res.status(502).json({ error: 'The tutor returned an empty response. Please try again.' });
      return;
    }

    res.json({ answer });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach the AI Doubt tutor right now.';
    const lower = message.toLowerCase();
    if (lower.includes('api_key') || lower.includes('permission_denied') || lower.includes('403')) {
      res.status(403).json({
        error: 'Invalid or missing API key. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }
    if (lower.includes('429') || lower.includes('resource_exhausted')) {
      res.status(429).json({
        error: 'Quota limit reached for the AI tutor. Please try again shortly.',
      });
      return;
    }
    res.status(500).json({ error: 'Could not answer your doubt right now. Please try again.' });
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, '..', 'dist');
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.webmanifest')) {
            res.setHeader('Content-Type', 'application/manifest+json');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Parhai server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
