// worker/index.js — Proxy sécurisé EDITH v12 (Cloudflare Worker)
const ALLOWED_ORIGIN = '*'; // À remplacer par https://ton-pseudo.github.io plus tard

const CORS = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: CORS });

    try {
      const { prompt, mode = 'text', imageBase64 = null, mimeType = 'image/jpeg' } = await req.json();
      if (!prompt || typeof prompt !== 'string' || prompt.length > 10000) {
        return json({ error: 'Prompt invalide' }, 400);
      }

      const parts = [{ text: prompt }];
      if (imageBase64) {
        parts.push({ inline_data: { mime_type: mimeType, data: imageBase64 } });
      }

      const body = {
        contents: [{ role: 'user', parts }],
        generationConfig: mode === 'json'
          ? { response_mime_type: 'application/json', temperature: 0.7 }
          : { temperature: 0.7, maxOutputTokens: 700 },
      };

      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!apiRes.ok) return json({ error: 'Erreur API IA', status: apiRes.status }, 502);

      const data = await apiRes.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (mode === 'json') {
        const clean = text.replace(/^```json\s*|\s*```$/g, '').trim();
        return json(JSON.parse(clean), 200);
      }
      return json({ text }, 200);
    } catch (e) {
      return json({ error: 'Échec du traitement IA', detail: String(e?.message || e) }, 500);
    }
  },
};

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}
