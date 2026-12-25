import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Shared server-side Gemini client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
};

// Lightweight in-memory rate limit per IP (20 req / min)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const BIO_TONES = ['Pro & Moderne', 'Dynamique & Vente', 'Minimaliste', 'Chaleureux & Local'];
const BIO_LANGUAGES = ['Français', 'Darija', 'Arabe', 'Anglais'];

interface BioAiRequestBody {
  prompt?: unknown;
  brandName?: unknown;
  currentSubtitle?: unknown;
  currentBioAbout?: unknown;
  tone?: unknown;
  language?: unknown;
  cities?: unknown;
  categories?: unknown;
}

const BIO_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    welcomeTitle: {
      type: 'string',
      description: 'Short catchy headline for the Link in Bio page (max 6 words).',
    },
    welcomeSubtitle: {
      type: 'string',
      description: 'Short tagline right below the headline (max 8 words).',
    },
    bioAbout: {
      type: 'string',
      description: 'Short, authentic About/Info paragraph displayed in the Bio page (1-2 sentences, max 190 chars).',
    },
    instagramBio: {
      type: 'string',
      description: 'Ready-to-paste Instagram profile bio (3-4 short lines, max 150 chars total).',
    },
    linkDescriptions: {
      type: 'object',
      properties: {
        nouveautes: { type: 'string', description: 'Short subtitle for the Nouveautés button (max 7 words).' },
        coques: { type: 'string', description: 'Short subtitle for the Coques button (max 7 words).' },
        audio: { type: 'string', description: 'Short subtitle for the Audio button (max 7 words).' },
        whatsapp: { type: 'string', description: 'Short subtitle for the WhatsApp button (max 7 words).' },
        magasins: { type: 'string', description: 'Short subtitle for the Stores button (max 7 words).' },
        visiter: { type: 'string', description: 'Short subtitle for the Store link button (max 7 words).' },
      },
      required: ['nouveautes', 'coques', 'audio', 'whatsapp', 'magasins', 'visiter'],
    },
    tips: {
      type: 'array',
      items: { type: 'string' },
      description: '2-3 concise practical tips to improve conversion from the Bio page.',
    },
  },
  required: [
    'welcomeTitle',
    'welcomeSubtitle',
    'bioAbout',
    'instagramBio',
    'linkDescriptions',
    'tips',
  ],
};

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.post('/api/ai/bio', async (req: Request, res: Response) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({
        error: 'Trop de requêtes. Patientez une minute avant de réessayer.',
      });
      return;
    }

    const body = (req.body ?? {}) as BioAiRequestBody;
    const prompt = cleanText(body.prompt, 500);
    const brandName = cleanText(body.brandName, 80) || 'YOUSSEF MOTIV';
    const currentSubtitle = cleanText(body.currentSubtitle, 120);
    const currentBioAbout = cleanText(body.currentBioAbout, 280);
    const toneRaw = cleanText(body.tone, 40);
    const languageRaw = cleanText(body.language, 40);
    const tone = BIO_TONES.includes(toneRaw) ? toneRaw : BIO_TONES[0];
    const language = BIO_LANGUAGES.includes(languageRaw) ? languageRaw : BIO_LANGUAGES[0];

    const cities = Array.isArray(body.cities)
      ? body.cities
          .filter((c): c is string => typeof c === 'string')
          .map((c) => c.trim().slice(0, 40))
          .filter(Boolean)
          .slice(0, 6)
      : [];

    const categories = Array.isArray(body.categories)
      ? body.categories
          .filter((c): c is string => typeof c === 'string')
          .map((c) => c.trim().slice(0, 40))
          .filter(Boolean)
          .slice(0, 10)
      : [];

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "La clé API Gemini n'est pas configurée côté serveur. Vérifiez Settings > Secrets.",
      });
      return;
    }

    const userBrief = [
      `Marque: ${brandName}`,
      cities.length > 0 ? `Villes / Magasins: ${cities.join(', ')}` : '',
      categories.length > 0 ? `Catégories vendues: ${categories.join(', ')}` : '',
      currentSubtitle ? `Sous-titre actuel: ${currentSubtitle}` : '',
      currentBioAbout ? `Texte bio actuel: ${currentBioAbout}` : '',
      `Ton souhaité: ${tone}`,
      `Langue de sortie: ${language}`,
      prompt
        ? `Demande du propriétaire: ${prompt}`
        : 'Propose une bio moderne, vendeuse et claire pour une boutique mobile & tech au Maroc (paiement à la livraison COD).',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: userBrief,
        system_instruction:
          'You are a concise brand copywriter specializing in Moroccan mobile accessories and e-commerce Link in Bio pages. Write crisp, high-converting, natural copy strictly in the requested language (if Darija, write clear natural Moroccan Darija in Latin script matching everyday social media style; if Arabe, write clean Arabic; if Français, write polished French; if Anglais, write crisp English). Never invent fake discounts or fake addresses. Output strictly valid JSON matching the requested schema.',
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: BIO_RESPONSE_SCHEMA,
        },
        store: false,
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: "Réponse vide de l'assistant IA. Réessayez." });
        return;
      }

      const parsed = JSON.parse(raw);
      res.json({ suggestion: parsed });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      const status =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 0;

      if (status === 429 || msg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'Quota IA temporairement atteint. Patientez quelques instants ou vérifiez votre forfait API.',
        });
        return;
      }
      if (status === 403 || status === 401 || msg.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error:
            "Clé API Gemini invalide ou non autorisée. Vérifiez Settings > Secrets.",
        });
        return;
      }
      console.error('Gemini bio generation error:', msg);
      res.status(502).json({
        error: "Impossible de générer le texte pour le moment. Veuillez réessayer.",
      });
    }
  });

  // Unknown API routes return JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint introuvable.' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server boot error:', err);
  process.exit(1);
});
