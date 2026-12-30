// src/ai/client.js — Envoie les demandes d'EDITH vers ton serveur sécurisé
export const EDITH_API_URL = 'https://edith-api.hanane-zfizef.workers.dev/'; // À remplacer à l'étape 10

async function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function callEdith(prompt, { mode = 'text', images = [], signal } = {}) {
  let imageBase64 = null;
  let mimeType = 'image/jpeg';

  if (images.length > 0 && images[0] instanceof Blob) {
    imageBase64 = await blobToBase64(images[0]);
    mimeType = images[0].type || 'image/jpeg';
  }

  const res = await fetch(EDITH_API_URL, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, mode, imageBase64, mimeType }),
  });

  if (!res.ok) {
    const err = new Error('API_ERROR_' + res.status);
    err.code = res.status === 429 ? 'rate_limited' : 'api_error';
    throw err;
  }
  return res.json();
}

export const EdithAI = Object.assign(
  async (prompt, opts = {}) => {
    const out = await callEdith(prompt, { ...opts, mode: 'text' });
    if (opts.onText && out.text) opts.onText({ text: out.text });
    return out;
  },
  {
    json: (prompt, opts = {}) => callEdith(prompt, { ...opts, mode: 'json' }),
    limits: async () => ({ images: true }),
  }
);
