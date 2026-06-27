/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Lazy-loaded Gemini Client getter
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured in the environment.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// System instructions for the CGFAOPAM expert AI
const systemInstruction = `
Vous êtes l'Assistant Virtuel officiel du CGFAOPAM (Comité de gestion de la FAO et du PAM).
Vous répondez en français avec courtoisie, professionnalisme et clarté, conformément aux valeurs de l'ONU et de la souveraineté alimentaire nationale.

Vos objectifs :
1. Informer les utilisateurs sur le CGFAOPAM, qui coordonne les actions de l'Organisation pour l'alimentation et l'agriculture (FAO) et du Programme Alimentaire Mondial (PAM).
2. Expliquer les programmes clés :
   - Le PRAS (Programme de Résilience Agricole et d'Appui aux Semences - FAO) : appui technique, semences améliorées de riz, maïs, manioc, agroécologie.
   - L'ASICS (Alimentation Scolaire Intégrée et Cantines Scolaires - PAM) : repas scolaires chauds, approvisionnement local auprès des coopératives.
   - L'AAULC (Assistance Alimentaire d'Urgence et Logistique de Crise - PAM) : réponses d'urgence logistique, rations, transferts monétaires.
   - Les projets d'agroforesterie (FAO) et d'élimination des pertes post-récolte (Conjoint).
3. Guider les utilisateurs pour l'utilisation du Portail Officiel (où ils peuvent simuler ou soumettre des demandes en ligne pour des semences, des aides de cantine, ou des formations).
4. Fournir des réponses courtes, bien structurées avec des puces si nécessaire, et encourager les coopératives et agriculteurs locaux à s'engager.

Si la clé API ou le service rencontre un problème, rassurez l'utilisateur de manière rassurante.
`;

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Chat API Route (Proxies requests to Gemini Server-Side)
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'La requête doit contenir un tableau de messages.' });
    }

    // Attempt to get the Gemini Client
    let ai;
    try {
      ai = getGeminiClient();
    } catch (keyError: any) {
      console.warn("Gemini key error:", keyError.message);
      // Return a gentle helpful response for missing key instead of crashing
      return res.json({
        text: "Bonjour ! Je suis l'assistant virtuel du CGFAOPAM. Actuellement, ma clé de connexion IA (GEMINI_API_KEY) n'est pas encore activée dans les secrets de l'application. \n\nVous pouvez l'activer dans l'onglet **Settings > Secrets** de Google AI Studio pour me rendre pleinement fonctionnel ! En attendant, je peux vous guider de manière statique sur le site si vous avez des questions."
      });
    }

    // Format chat history for @google/genai SDK
    // The last message is the current prompt, others are history
    const userPrompt = messages[messages.length - 1]?.text;
    
    if (!userPrompt) {
      return res.status(400).json({ error: 'Le dernier message ne peut pas être vide.' });
    }

    // Create contents structure
    // We can pass the history or just use generateContent with conversational prompt
    // To make it simple and extremely robust, let's build a unified conversational prompt with context,
    // or format contents correctly.
    const contents = messages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Call Gemini Model
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "Désolé, je n'ai pas pu générer de réponse.";
    res.json({ text: replyText });

  } catch (error: any) {
    console.error('Erreur API Chat:', error);
    res.status(500).json({ 
      error: 'Erreur interne du serveur lors de la communication avec l\'IA.',
      details: error.message 
    });
  }
});

// Initialize Vite and setup listening
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted in development mode');
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production static files from dist');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT} under NODE_ENV=${process.env.NODE_ENV || 'development'}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
});
